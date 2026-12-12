// ===== Cerveau d'électricien : mini-jeux, test d'âge, programme du jour, séries =====
IC.brain = '<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 1 5 3 3 0 0 0 4 4V3z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-1 5 3 3 0 0 1-4 4V3z"/>';
IC.coffee = '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 11h2a2 2 0 0 1 0 4h-2"/><path d="M8 3c0 2 2 2 2 4M12 3c0 2 2 2 2 4"/>';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const spd = (t, fast, slow) => clamp((slow - t) / (slow - fast), 0, 1);
const modsOf = ids => ids ? MODS.filter(m => ids.includes(m.id)) : MODS;
function exPool(kinds, ids) { let p = modsOf(ids).flatMap(m => m.ex.filter(e => kinds.includes(e.k))); if (p.length < 3) p = MODS.flatMap(m => m.ex.filter(e => kinds.includes(e.k))); return p; }

// cadre commun d'une activité
function actFrame(ctx, title, right = '') {
 app.innerHTML = `<div class="wrap player" style="--c:#00897b"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(title)}</b><small>${ctx.n > 1 ? `activité ${ctx.k + 1} / ${ctx.n}` : 'entraînement'}</small></div><div class="alt" style="text-align:right;flex:none" id="rt">${right}</div></div>
 <div class="card" id="act"></div></div>`;
 $('#quit').onclick = () => { ctx.stop = true; clearInterval(ctx.tm); go(ctx.back); };
 return $('#act');
}
// enchaîne des exercices classiques (R.*) et renvoie le % de réussite
function runItems(ctx, title, items, end) {
 let i = 0, ok = 0;
 const step = () => {
  if (ctx.stop) return;
  if (i >= items.length) return end(Math.round(ok / items.length * 100), `${ok} / ${items.length} justes`);
  const it = items[i], h = actFrame(ctx, title, `<b>${i + 1}/${items.length}</b><small>exercice</small>`);
  h.innerHTML = `<div class="kind">${ic(KINDS[it.k][1])} ${KINDS[it.k][0]}</div><div id="ex"></div><div id="fb"></div>`;
  let done = false;
  R[it.k](it, $('#ex'), (good, extra) => {
   if (done) return; done = true; if (good) ok++; bump(good, good ? 5 : 1);
   const x = [extra, it.x].filter(Boolean).map(esc).join('<br>');
   $('#fb').innerHTML = `<div class="fb ${good ? 'ok' : 'ko'}">${good ? pick(BRAVO) : pick(OUPS)}${x ? `<span class="ex">${x}</span>` : ''}</div><div class="acts"><button class="btn y" id="nx">Suivant →</button></div>`;
   $('#nx').onclick = () => { i++; step(); };
   $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
 };
 step();
}

// ---------- Calcul éclair ----------
function calcQ() {
 const k = ri(0, 7);
 if (k === 0) { const R = pick([2, 4, 5, 10, 20, 50]), I = pick([2, 3, 4, 5]); return [`R = ${R} Ω et I = ${I} A. U = ?`, R * I, 'V']; }
 if (k === 1) { const U = pick([12, 24, 230]), I = pick([2, 3, 5, 10]); return [`U = ${U} V et I = ${I} A. P = ?`, U * I, 'W']; }
 if (k === 2) { const I = pick([2, 5, 10, 4, 3]), P = 230 * I; return [`P = ${P.toLocaleString('fr-FR')} W sous 230 V. I = ?`, I, 'A']; }
 if (k === 3) { const v = pick([2, 3, 5, 7, 9, 12]); return [`${v} kW = ? W`, v * 1000, 'W']; }
 if (k === 4) { const v = pick([1, 2, 3, 5, 10]); return [`${v} A = ? mA`, v * 1000, 'mA']; }
 if (k === 5) { const a = ri(1, 9) * 10, b = ri(1, 9) * 10; return [`${a} Ω + ${b} Ω en série = ?`, a + b, 'Ω']; }
 if (k === 6) { const U = pick([12, 24, 48]), R = pick([2, 3, 4, 6, 12]); return [`U = ${U} V et R = ${R} Ω. I = ?`, U / R, 'A']; }
 const P = pick([1, 2, 3, 4]), h = pick([2, 3, 5, 10]); return [`${P} kW pendant ${h} h = ? kWh`, P * h, 'kWh'];
}
function actCalc(ctx, end) {
 const N = 12, Q = Array.from({ length: N }, calcQ); let i = 0, ok = 0, tt = 0, t0 = Date.now(), v = '', busy = false;
 const h = actFrame(ctx, 'Calcul éclair');
 const draw = () => {
  busy = false; const [q, , u] = Q[i];
  h.innerHTML = `<div class="kind">${ic('calc')} Calcul éclair · ${i + 1} / ${N}</div><div class="flashq">${esc(q).replace(/ (?=(Ω|A|V|W|kW|kWh|mA|h)(\s|\.|,|$))/g, '&nbsp;')}</div><div class="kpv"><span id="v">${esc(v) || '&nbsp;'}</span> <small>${u}</small></div>
  <div class="kp">${['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫'].map(x => `<button data-x="${x}">${x}</button>`).join('')}</div><div class="acts"><button class="btn ghost" id="pass">Passer</button><button class="btn y" id="go">OK</button></div>`;
  $$('.kp button', h).forEach(b => b.onclick = () => { if (busy) return; const x = b.dataset.x; v = x === '⌫' ? v.slice(0, -1) : (v + x).slice(0, 8); $('#v', h).innerHTML = esc(v) || '&nbsp;'; if (+v.replace(',', '.') === Q[i][1]) next(true); });
  $('#go', h).onclick = () => { if (!busy) next(+v.replace(',', '.') === Q[i][1]); };
  $('#pass', h).onclick = () => { if (!busy) next(false); };
 };
 const next = good => { if (busy || ctx.stop) return; busy = true; if (good) ok++; tt += (Date.now() - t0) / 1000; flash(h, good, good ? '' : `${Q[i][1].toLocaleString('fr-FR')} ${Q[i][2]}`); i++; v = ''; t0 = Date.now(); if (i >= N) return setTimeout(() => end(Math.round(ok / N * 70 + spd(tt / N, 3, 10) * 30 * ok / N), `${ok} / ${N} justes · ${fr(tt / N, 1)} s par calcul`), 400); setTimeout(draw, good ? 150 : 700); };
 draw();
}
function flash(h, good, txt) { const d = document.createElement('div'); d.className = 'flashfb ' + (good ? 'ok' : 'ko'); d.innerHTML = good ? '✓' : '✗ ' + esc(txt); h.appendChild(d); }

// ---------- Code couleurs (façon Stroop) ----------
const FILC = [['bleu', '#1e63d6', 'Neutre'], ['vert-jaune', 'repeating-linear-gradient(90deg,#2e9d3a 0 14px,#f2d21b 14px 28px)', 'Protection (terre)'], ['marron', '#7a4a21', 'Phase'], ['noir', '#111', 'Phase'], ['gris', '#8a8a8a', 'Phase'], ['rouge', '#d32f2f', 'Phase']];
function actColor(ctx, end) {
 const N = 16; let i = 0, ok = 0, tt = 0, t0;
 const h = actFrame(ctx, 'Code couleurs');
 const intro = () => { h.innerHTML = `<div class="kind">${ic('cable')} Code couleurs</div><p class="qt">Un fil apparaît avec un mot écrit dessus. <b>Ignore le mot</b> : touche le rôle du fil selon sa <b>vraie couleur</b>. Va le plus vite possible !</p><div class="acts"><button class="btn y" id="go">Je suis prêt</button></div>`; $('#go', h).onclick = () => { t0 = Date.now(); draw(); }; };
 const draw = () => {
  const f = pick(FILC), w = pick(FILC.filter(x => x !== f));
  h.innerHTML = `<div class="kind">${ic('cable')} Code couleurs · ${i + 1} / ${N}</div><div class="cwire" style="background:${f[1]}"><span>${w[0].toUpperCase()}</span></div>
  <div class="opts c3">${['Phase', 'Neutre', 'Protection (terre)'].map(r => `<button class="opt" data-r="${r}">${r}</button>`).join('')}</div>`;
  let busy = false;
  $$('[data-r]', h).forEach(b => b.onclick = () => { if (busy || ctx.stop) return; busy = true; $$('[data-r]', h).forEach(x => x.disabled = true); const good = b.dataset.r === f[2]; if (good) ok++; tt += (Date.now() - t0) / 1000; flash(h, good, `fil ${f[0]} = ${f[2]}`); i++; if (i >= N) return setTimeout(() => end(Math.round(ok / N * 60 + spd(tt / N, 1.2, 4) * 40 * ok / N), `${ok} / ${N} justes · ${fr(tt / N, 1)} s par fil`), 400); setTimeout(() => { t0 = Date.now(); draw(); }, good ? 120 : 900); });
 };
 intro();
}

// ---------- Symbole flash ----------
function actSym(ctx, end) {
 const N = 10, L = shuf(SYM).slice(0, N); let i = 0, ok = 0, tt = 0, t0 = Date.now();
 const h = actFrame(ctx, 'Symbole flash');
 const draw = () => {
  const s = L[i], op = shuf([s, ...shuf(SYM.filter(x => x !== s && x.c === s.c)).slice(0, 3)]);
  h.innerHTML = `<div class="kind">${ic('sym')} Symbole flash · ${i + 1} / ${N}</div><div class="symbig">${symSvg(s)}</div><div class="opts">${op.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.n)}</button>`).join('')}</div>`;
  let busy = false;
  $$('[data-k]', h).forEach(b => b.onclick = () => { if (busy || ctx.stop) return; busy = true; $$('[data-k]', h).forEach(x => x.disabled = true); const good = op[+b.dataset.k] === s; if (good) ok++; tt += (Date.now() - t0) / 1000; flash(h, good, s.n); i++; if (i >= N) return setTimeout(() => end(Math.round(ok / N * 70 + spd(tt / N, 2.5, 8) * 30 * ok / N), `${ok} / ${N} justes · ${fr(tt / N, 1)} s par symbole`), 400); setTimeout(() => { t0 = Date.now(); draw(); }, good ? 150 : 900); });
 };
 draw();
}

// ---------- Mémoire de chantier ----------
function actMemo(ctx, end) {
 const PRO = MODS.filter(m => !['pse', 'maths', 'general'].includes(m.id)), ok = x => x.w.length >= 4 && x.w.length <= 10 && !/\(\d mots\)$/.test(x.c);
 const pool = shuf(cwxPool(ctx.ids ? modsOf(ctx.ids) : PRO).filter(ok));
 const all = pool.length >= 16 ? pool : shuf(cwxPool(PRO).filter(ok));
 const seen = all.slice(0, 8), other = all.slice(8, 16), T = 25;
 const h = actFrame(ctx, 'Mémoire de chantier');
 let left = T;
 h.innerHTML = `<div class="kind">${ic('book')} Mémoire de chantier</div><p class="qt">Retiens ces 8 mots. Tu devras les retrouver parmi 16.</p><div class="memw">${seen.map(x => `<span>${x.w}</span>`).join('')}</div><div class="altbar"><i id="tb" style="width:100%"></i></div><div class="acts"><button class="btn y" id="go">J'ai tout retenu</button></div>`;
 const test = () => {
  if (ctx.memoTest) return; ctx.memoTest = true; clearInterval(ctx.tm); const grid = shuf([...seen, ...other]), sel = new Set();
  h.innerHTML = `<div class="kind">${ic('book')} Mémoire de chantier</div><p class="qt">Touche les 8 mots que tu as vus.</p><div class="memw pick">${grid.map((x, k) => `<button data-k="${k}">${x.w}</button>`).join('')}</div><p id="cnt" style="font-weight:800">0 / 8</p><div class="acts"><button class="btn y" id="ok">Valider</button></div>`;
  $$('[data-k]', h).forEach(b => b.onclick = () => { const k = +b.dataset.k; sel.has(k) ? sel.delete(k) : sel.add(k); b.classList.toggle('on'); $('#cnt', h).textContent = sel.size + ' / 8'; });
  $('#ok', h).onclick = () => { if (ctx.memoDone) return; ctx.memoDone = true; let g = 0, w = 0; sel.forEach(k => seen.includes(grid[k]) ? g++ : w++); $$('[data-k]', h).forEach(b => { const x = grid[+b.dataset.k]; b.disabled = true; if (seen.includes(x)) b.classList.add(sel.has(+b.dataset.k) ? 'good' : 'miss'); else if (sel.has(+b.dataset.k)) b.classList.add('bad'); }); setTimeout(() => end(Math.round(clamp((g - w) / 8, 0, 1) * 100), `${g} mots retrouvés${w ? `, ${w} erreur${w > 1 ? 's' : ''}` : ''}`), 1600); };
 };
 ctx.tm = setInterval(() => { left -= .25; const tb = $('#tb'); if (tb) tb.style.width = (left / T * 100) + '%'; if (left <= 0) test(); }, 250);
 $('#go', h).onclick = test;
}

// ---------- Vrai / faux en rafale ----------
function actRafale(ctx, end) {
 let pool = ascData().slice(0, 4500).filter(x => x.k === 'vf' && x.t.length < 160 && (!ctx.ids || ctx.ids.includes(x.m.id)));
 if (pool.length < 30) pool = ascData().slice(0, 4500).filter(x => x.k === 'vf' && x.t.length < 160);
 const T = 45; let g = 0, b = 0, t0 = Date.now(), over = false;
 const h = actFrame(ctx, 'Vrai ou faux en rafale', `<b id="tm">${T}</b><small>secondes</small>`);
 const draw = () => {
  if (over) return; const it = pick(pool);
  h.innerHTML = `<div class="kind">${ic('vf')} Rafale · ${g} juste${g > 1 ? 's' : ''}</div><div class="qt" style="min-height:96px">${esc(it.t)}</div><div class="vfrow"><button class="opt" data-v="1">Vrai</button><button class="opt" data-v="0">Faux</button></div>`;
  let busy = false;
  $$('[data-v]', h).forEach(x => x.onclick = () => { if (over || busy) return; busy = true; $$('[data-v]', h).forEach(y => y.disabled = true); const good = (x.dataset.v === '1') === it.v; good ? g++ : b++; flash(h, good, it.v ? 'c’était VRAI' : 'c’était FAUX'); setTimeout(draw, good ? 150 : 1100); });
 };
 ctx.tm = setInterval(() => { const l = Math.max(0, T - (Date.now() - t0) / 1000), e = $('#tm'); if (e) e.textContent = Math.ceil(l); if (l <= 0 && !over) { over = true; clearInterval(ctx.tm); end(Math.round(clamp((g - b) / 15, 0, 1) * 100), `${g} justes, ${b} erreur${b > 1 ? 's' : ''} en ${T} s`); } }, 250);
 draw();
}

// ---------- Activités basées sur les jeux existants ----------
function actCw(ctx, end) {
 const it = cwxGrid(0, ctx.ids), h = actFrame(ctx, 'Mots croisés');
 h.innerHTML = `<div class="kind">${ic('cw')} Mots croisés</div><div id="ex"></div>`;
 R.cw(it, $('#ex'), (good, msg) => { const sc = good ? 100 : /révélée/.test(msg || '') ? 0 : 50; setTimeout(() => end(sc, good ? 'grille réussie' : sc ? 'réussie avec beaucoup d’aide' : 'grille révélée'), 900); });
}
function actPairs(ctx, end) {
 const ms = modsOf(ctx.ids);
 let P = shuf(ms.flatMap(m => (m.gloss || []).filter(([t, d]) => t.length <= 22 && d.length <= 48))).slice(0, 6);
 if (P.length < 6) P = P.concat(shuf(ms.flatMap(m => m.ex.filter(e => e.k === 'rel').flatMap(r => r.p)))).slice(0, 6);
 if (P.length < 6) P = shuf(MODS.flatMap(m => (m.gloss || []).filter(([t, d]) => t.length <= 22 && d.length <= 48))).slice(0, 6);
 const h = actFrame(ctx, 'Memory : mot et définition');
 h.innerHTML = `<div class="kind">${ic('mem')} Memory · retrouve chaque mot et sa définition</div><div id="ex"></div>`;
 R.mem({ k: 'mem', p: P.map(x => [x[0], x[1]]) }, $('#ex'), (good, msg) => { const mv = +((msg || '').match(/(\d+) coups/) || [0, 30])[1]; setTimeout(() => end(Math.round(clamp(100 - (mv - P.length) * 7, 0, 100)), `${mv} coups pour ${P.length} paires`), 700); });
}
function actQuiz(ctx, end) {
 let pool = ascData().slice(1500, 8000).filter(x => x.k === 'qcm' && (!ctx.ids || ctx.ids.includes(x.m.id)));
 if (pool.length < 10) pool = ascData().slice(1500, 8000).filter(x => x.k === 'qcm');
 runItems(ctx, 'Quiz express', shuf(pool).slice(0, 6), end);
}
const actKind = (k, n, title) => (ctx, end) => runItems(ctx, title, shuf(exPool([k], ctx.ids)).slice(0, n), end);

const ACT = {
 calc: { n: 'Calcul éclair', ic: 'calc', d: '12 calculs de tête à taper au clavier', speed: true, run: actCalc },
 color: { n: 'Code couleurs', ic: 'cable', d: 'le rôle du fil d’après sa couleur, sans te faire piéger par le mot', speed: true, run: actColor },
 sym: { n: 'Symbole flash', ic: 'sym', d: '10 symboles à reconnaître vite', speed: true, run: actSym },
 memo: { n: 'Mémoire de chantier', ic: 'book', d: 'retiens 8 mots, retrouve-les parmi 16', speed: true, run: actMemo },
 rafale: { n: 'Vrai ou faux en rafale', ic: 'vf', d: 'un maximum de bonnes réponses en 45 secondes', speed: true, run: actRafale },
 cw: { n: 'Mots croisés', ic: 'cw', d: 'une grille Apprenti', run: actCw },
 pairs: { n: 'Memory mot ↔ définition', ic: 'mem', d: '6 paires à retrouver', run: actPairs },
 quiz: { n: 'Quiz express', ic: 'qcm', d: '6 questions de QCM', run: actQuiz },
 trou: { n: 'Texte à trous', ic: 'trou', d: '2 textes à compléter', run: actKind('trou', 2, 'Texte à trous') },
 err: { n: 'Trouve l’erreur', ic: 'err', d: '2 phrases piégées', run: actKind('err', 2, 'Trouve l’erreur') },
 ord: { n: 'Remets dans l’ordre', ic: 'ord', d: '2 procédures à ordonner', run: actKind('ord', 2, 'Remets dans l’ordre') },
 multi: { n: 'Multimètre', ic: 'meter', d: '3 mesures à préparer', run: (ctx, end) => runItems(ctx, 'Multimètre', shuf(MULTI).slice(0, 3), end) },
};
const BRAIN = ['calc', 'color', 'sym', 'memo', 'rafale'];

// ---------- Enchaînement d'une série ----------
function runSeries(cfg, back) {
 const res = [], n = cfg.acts.length; let k = 0;
 const ctx0 = { n, back, ids: cfg.ids || null };
 const next = () => {
  if (k >= n) return final();
  const a = ACT[cfg.acts[k]];
  if (n === 1) return start();
  app.innerHTML = `<div class="wrap player" style="--c:#00897b"><div class="card res"><p class="mlab">${cfg.title} · activité ${k + 1} / ${n}</p><div class="bigic">${ic(a.ic)}</div><h2>${esc(a.n)}</h2><p style="font-weight:700">${esc(a.d)}</p>
  <div class="dots">${cfg.acts.map((x, j) => `<i class="${j < k ? 'done' : j === k ? 'cur' : ''}"></i>`).join('')}</div>
  <div class="acts" style="justify-content:center"><button class="btn ghost" id="q">Arrêter</button><button class="btn y" id="go">C'est parti !</button></div></div></div>`;
  $('#q').onclick = () => go(back); $('#go').onclick = start;
 };
 const start = () => { const ctx = { ...ctx0, k }; let ended = false; ACT[cfg.acts[k]].run(ctx, (sc, det) => { clearInterval(ctx.tm); if (ctx.stop || ended) return; ended = true; res.push({ id: cfg.acts[k], sc: clamp(sc, 0, 100), det }); k++; next(); }); };
 const final = () => {
  const avg = res.reduce((a, r) => a + r.sc, 0) / res.length, note = Math.round(avg / 5 * 2) / 2;
  let head = '';
  const B = S.brainS || (S.brainS = { hist: [], days: {}, best: {} });
  res.forEach(r => B.best[r.id] = Math.max(B.best[r.id] || 0, r.sc));
  if (cfg.mode === 'brain') {
   const age = clamp(Math.round(20 + (100 - avg) * .6), 20, 80);
   B.hist = B.hist.filter(x => x.d !== today()).concat([{ d: today(), age }]).slice(-30);
   head = `<p class="mlab">Âge de ton cerveau d'électricien</p><div class="age">${age}<small> ans</small></div><p style="font-weight:800">${age <= 22 ? 'Cerveau de maître électricien ! Rien ne t’échappe.' : age <= 30 ? 'Très vif : les réflexes du métier sont là.' : age <= 42 ? 'Bon niveau. Encore un peu d’entraînement et tu rajeunis.' : age <= 60 ? 'Le courant passe, mais avec de la résistance. Entraîne-toi chaque jour !' : 'Ton cerveau a besoin d’un bon coup de jus : refais le test demain.'}</p>`;
  } else head = `<p class="mlab">Note globale</p><div class="age">${fr(note)}<small> / 20</small></div><p style="font-weight:800">${note >= 16 ? 'Excellent travail !' : note >= 12 ? 'Bien joué, c’est solide.' : note >= 8 ? 'Pas mal, continue comme ça.' : 'On recommence demain, ça va venir.'}</p>`;
  if (cfg.mode === 'day') { B.days[today()] = Math.max(B.days[today()] || 0, note); }
  save(); bump(avg >= 50, Math.round(avg / 5));
  app.innerHTML = `<div class="wrap player" style="--c:#00897b"><div class="card res">${head}
  <div class="scores">${res.map(r => `<div><span>${ic(ACT[r.id].ic)} ${esc(ACT[r.id].n)}<small>${esc(r.det || '')}</small></span><b>${r.sc}</b><i style="width:${r.sc}%"></i></div>`).join('')}</div>
  ${cfg.mode === 'brain' && B.hist.length > 1 ? `<p class="mlab">Tes derniers tests</p><div class="hist">${B.hist.slice(-10).map(x => `<div title="${x.d}"><i style="height:${(80 - x.age) / 60 * 100}%"></i><small>${x.age}</small></div>`).join('')}</div>` : ''}
  <div class="acts" style="justify-content:center"><button class="btn" id="fin">Terminer</button><button class="btn y" id="re">${cfg.mode === 'day' ? 'Refaire le programme' : 'Recommencer'}</button></div></div></div>`;
  $('#fin').onclick = () => go(back); $('#re').onclick = () => go(() => runSeries(cfg, back));
 };
 next();
}

// ---------- Programme du jour ----------
function dayPlan(d = today()) {
 const seed = +d.replace(/-/g, '');
 return withSeed(seed, () => { const sp = shuf(BRAIN).slice(0, 2), ct = shuf(Object.keys(ACT).filter(x => !BRAIN.includes(x))).slice(0, 3); return shuf([...sp, ...ct]); });
}

// ---------- L'accueil du cerveau ----------
function brainHome(back = home) {
 const B = S.brainS || (S.brainS = { hist: [], days: {}, best: {} });
 const plan = dayPlan(), last = B.hist[B.hist.length - 1], dn = B.days[today()];
 const cfg = S.serie || (S.serie = { acts: ['cw', 'pairs'], ids: null });
 const ids0 = cfg.ids && cfg.ids.length === 1 ? cfg.ids[0] : cfg.ids ? 'pro' : 'all';
 app.innerHTML = `<div class="wrap" style="--c:#00897b;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Cerveau d'électricien</h2><p style="margin:6px 0 0;font-weight:700">Quelques minutes par jour pour garder les réflexes du métier. Teste l'âge de ton cerveau, fais le programme du jour ou compose ta propre série.</p>
 <div class="ascstats"><div><b>${last ? last.age : '–'}</b><small>âge au dernier test</small></div><div><b>${dn != null ? fr(dn) + '/20' : '–'}</b><small>programme du jour</small></div><div><b>${Object.keys(B.days).length}</b><small>jours entraînés</small></div></div></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" id="g-test"><span class="gi">${ic('brain')}</span><span><b>Test : l'âge de ton cerveau</b><small>5 mini-jeux de vitesse : ${BRAIN.map(x => ACT[x].n).join(', ')}</small></span></button>
  <button class="game big day" id="g-day"><span class="gi">${ic('sun')}</span><span><b>Le programme du jour${dn != null ? ' · fait ✓' : ''}</b><small>Au menu aujourd'hui : ${plan.map(x => ACT[x].n).join(' · ')}</small></span></button>
 </div>
 <h3 class="sec" style="font-size:24px">Ma série à la carte</h3>
 <div class="note"><p style="margin:0 0 8px;font-weight:700">Touche les activités dans l'ordre où tu veux les faire.</p>
  <div class="pickact">${Object.entries(ACT).map(([id, a]) => { const p = cfg.acts.indexOf(id); return `<button data-a="${id}" class="${p >= 0 ? 'on' : ''}">${p >= 0 ? `<em>${p + 1}</em>` : ''}${ic(a.ic)}<span>${esc(a.n)}</span></button>`; }).join('')}</div>
  <label style="font-weight:800;display:block;margin-top:10px">Sujet <select id="subj"><option value="all">Tous les sujets mélangés</option><option value="pro">Programme pro (EP1 · EP2 · EP3)</option>${MODS.map(m => `<option value="${m.id}">${esc(m.t)}</option>`).join('')}</select></label>
  <p style="font-size:13px;color:var(--ink2);font-weight:700;margin:6px 0 0">Le sujet s'applique aux mots croisés, memory, quiz, textes à trous, rafale… Les jeux de vitesse (calcul, couleurs, symboles, multimètre) restent généraux.</p>
  <div class="acts"><button class="btn ghost" id="clr">Vider</button><button class="btn y" id="g-free" ${cfg.acts.length ? '' : 'disabled'}>Lancer ma série (${cfg.acts.length})</button></div></div>
 <h3 class="sec" style="font-size:24px">S'entraîner à un mini-jeu</h3>
 <div class="games">${Object.entries(ACT).map(([id, a]) => `<button class="game" data-solo="${id}"><span class="gi">${ic(a.ic)}</span><span><b>${esc(a.n)}</b><small>${esc(a.d)}${B.best[id] != null ? ` · record ${B.best[id]}` : ''}</small></span></button>`).join('')}</div>
 <h3 class="sec" style="font-size:24px">Pause</h3>
 <div class="games"><button class="game" id="g-zen"><span class="gi">${ic('coffee')}</span><span><b>Espace détente</b><small>${ANEC.length} anecdotes sur l'électricité</small></span></button><button class="game" id="g-yt"><span class="gi">${ic('play')}</span><span><b>Espace lecteur</b><small>vidéos de chantier</small></span></button></div></div>`;
 $('#subj').value = ids0;
 const me = () => brainHome(back);
 $('#bk').onclick = () => go(back);
 $('#g-test').onclick = () => go(() => runSeries({ acts: BRAIN, mode: 'brain', title: 'Test d’âge' }, me));
 $('#g-day').onclick = () => go(() => runSeries({ acts: plan, mode: 'day', title: 'Programme du jour' }, me));
 $$('[data-a]').forEach(b => b.onclick = () => { const id = b.dataset.a, p = cfg.acts.indexOf(id); p >= 0 ? cfg.acts.splice(p, 1) : cfg.acts.push(id); save(); const y = scrollY; me(); scrollTo(0, y); });
 $('#subj').onchange = e => { const v = e.target.value; cfg.ids = v === 'all' ? null : v === 'pro' ? MODS.filter(m => !['pse', 'maths', 'general'].includes(m.id)).map(m => m.id) : [v]; save(); };
 $('#clr').onclick = () => { cfg.acts = []; save(); const y = scrollY; me(); scrollTo(0, y); };
 $('#g-free').onclick = () => go(() => runSeries({ acts: cfg.acts.slice(), ids: cfg.ids, mode: 'free', title: 'Ma série' }, me));
 $$('[data-solo]').forEach(b => b.onclick = () => go(() => runSeries({ acts: [b.dataset.solo], mode: 'solo', title: ACT[b.dataset.solo].n }, me)));
 $('#g-zen').onclick = () => go(() => zen(me));
 $('#g-yt').onclick = () => go(() => lecteur(me));
}

// ---------- Espace détente ----------
const ANEC = [
 ['Histoire', 'Le mot vient de l’ambre', 'Le mot « électricité » vient du grec ēlektron, qui désigne l’ambre. Dès l’Antiquité, on avait remarqué qu’un morceau d’ambre frotté attire les brins de paille : c’est de l’électricité statique.'],
 ['Histoire', 'La pile de Volta', 'En 1800, l’Italien Alessandro Volta empile des disques de zinc et de cuivre séparés par du carton imbibé d’eau salée : c’est la première pile électrique. Le volt porte son nom.'],
 ['Histoire', 'Les cuisses de grenouille de Galvani', 'Dans les années 1780, Luigi Galvani voit des cuisses de grenouille se contracter au contact de métaux. Il croit à une « électricité animale ». Volta lui répond avec sa pile… et le verbe « galvaniser » est resté.'],
 ['Histoire', 'Le cerf-volant de Franklin', 'En 1752, Benjamin Franklin aurait fait voler un cerf-volant sous l’orage pour prouver que la foudre est électrique. On ne sait pas s’il l’a vraiment fait comme on le raconte, mais il a bien inventé le paratonnerre.'],
 ['Histoire', 'Ohm, mal accueilli', 'Quand Georg Simon Ohm publie sa loi en 1827, elle est d’abord mal reçue par les savants allemands. Aujourd’hui, U = R × I est la première formule qu’apprend tout électricien.'],
 ['Histoire', 'Faraday et l’induction', 'En 1831, Michael Faraday découvre qu’un aimant qui bouge près d’une bobine crée un courant. C’est le principe de tous les alternateurs et transformateurs. Faraday avait quitté l’école très jeune et commencé comme apprenti relieur.'],
 ['Histoire', 'La guerre des courants', 'À la fin du XIXe siècle, Edison défend le courant continu, Westinghouse et Tesla l’alternatif. L’alternatif gagne : grâce au transformateur, on peut élever la tension pour transporter l’énergie loin avec peu de pertes.'],
 ['Histoire', 'La première centrale d’Edison', 'En 1882, Thomas Edison met en service la centrale de Pearl Street à New York, l’une des premières à vendre de l’électricité à des clients. Elle produisait… du courant continu.'],
 ['Histoire', 'L’avenue de l’Opéra illuminée', 'En 1878, l’avenue de l’Opéra à Paris est éclairée par des « bougies Jablochkoff », des lampes à arc électrique. Les Parisiens viennent en foule admirer cette lumière nouvelle.'],
 ['Histoire', 'La houille blanche', 'L’ingénieur Aristide Bergès équipe une chute d’eau près de Grenoble dans les années 1860 et popularise l’expression « houille blanche » pour parler de l’énergie hydraulique. Les Alpes deviennent un berceau de l’hydroélectricité.'],
 ['Histoire', 'La Fée Électricité', 'Pour l’Exposition internationale de Paris en 1937, Raoul Dufy peint « La Fée Électricité », une fresque d’environ 600 m² qui raconte l’histoire de l’électricité. On peut la voir au musée d’Art moderne de Paris.'],
 ['Histoire', 'La Jamais Contente', 'En 1899, la première voiture à dépasser 100 km/h était… électrique ! Elle s’appelait « La Jamais Contente » et était pilotée par le Belge Camille Jenatzy.'],
 ['Histoire', 'Le cartel Phœbus', 'En 1924, de grands fabricants d’ampoules s’entendent pour limiter la durée de vie des lampes à incandescence à environ 1 000 heures. C’est l’un des exemples les plus cités d’obsolescence programmée.'],
 ['Histoire', 'L’ampoule centenaire', 'Dans une caserne de pompiers de Livermore, en Californie, une ampoule à incandescence brille presque sans interruption depuis 1901. Elle a même sa webcam !'],
 ['Histoire', 'La supraconductivité', 'En 1911, le physicien néerlandais Heike Kamerlingh Onnes découvre qu’à très basse température, le mercure n’a plus aucune résistance électrique : c’est la supraconductivité.'],
 ['Histoire', 'Un ampère tout neuf', 'Depuis le 20 mai 2019, l’ampère est défini à partir de la charge de l’électron, une constante de la nature. Avant, on le définissait avec la force entre deux fils infiniment longs… difficile à réaliser en atelier !'],
 ['Histoire', 'Du mho au siemens', 'L’unité de conductance, l’inverse de la résistance, s’est longtemps appelée le « mho » : ohm écrit à l’envers. Aujourd’hui, on dit le siemens (S).'],
 ['Histoire', 'Hertz et les ondes', 'Vers 1887, Heinrich Hertz prouve l’existence des ondes électromagnétiques. Le hertz, unité de fréquence, porte son nom. Nos 50 Hz, c’est 50 allers-retours du courant par seconde.'],
 ['Nature', 'La foudre, plus chaude que le Soleil', 'Un éclair peut chauffer l’air à environ 30 000 °C, plusieurs fois la température de la surface du Soleil. C’est cette dilatation brutale de l’air qui produit le tonnerre.'],
 ['Nature', 'Des éclairs partout', 'La foudre frappe la Terre environ 40 à 50 fois par seconde. Le courant d’un éclair atteint en moyenne plusieurs dizaines de milliers d’ampères, pendant quelques microsecondes.'],
 ['Nature', 'L’anguille électrique', 'L’anguille électrique n’est pas une anguille mais un poisson-couteau. En 2019, des chercheurs ont décrit une espèce capable de produire des décharges jusqu’à 860 V, un record dans le monde animal.'],
 ['Nature', 'L’oiseau sur le fil', 'Un oiseau peut se poser sur une ligne sous tension sans risque : ses deux pattes sont au même potentiel, aucune tension ne le traverse. S’il touchait en même temps deux fils, ou un fil et un poteau, ce serait une autre histoire.'],
 ['Nature', 'Le choc de la poignée de porte', 'La petite décharge qu’on reçoit en touchant une poignée après avoir marché sur une moquette peut dépasser plusieurs milliers de volts. Elle ne fait pas de mal parce que l’énergie est minuscule.'],
 ['Physique', 'Les électrons avancent… lentement', 'Dans un fil, les électrons avancent très lentement : souvent moins d’un millimètre par seconde. Mais le « signal » se propage presque à la vitesse de la lumière, c’est pour ça que la lampe s’allume tout de suite.'],
 ['Physique', 'Le joule, un brasseur', 'James Prescott Joule, qui a montré le lien entre travail et chaleur, était aussi le fils d’un riche brasseur. Il faisait ses expériences de précision… comme on soigne une bonne bière.'],
 ['Physique', 'Kirchhoff, étudiant', 'Gustav Kirchhoff a énoncé ses célèbres lois des nœuds et des mailles en 1845, alors qu’il était encore étudiant.'],
 ['Au quotidien', '50 Hz ici, 60 Hz là-bas', 'L’Europe vit en 50 Hz, l’Amérique du Nord en 60 Hz. Le Japon a les deux : l’est du pays est en 50 Hz et l’ouest en 60 Hz, un héritage de matériels achetés en Allemagne et aux États-Unis.'],
 ['Au quotidien', 'La prise française', 'La prise française (type E) a la particularité d’avoir la broche de terre sur la prise murale et non sur la fiche. La prise allemande « Schuko » (type F) utilise des lames de terre sur les côtés.'],
 ['Au quotidien', 'La tour Eiffel scintille', 'Depuis le passage à l’an 2000, la tour Eiffel scintille chaque heure à la tombée de la nuit grâce à 20 000 ampoules qui clignotent pendant cinq minutes.'],
 ['Au quotidien', 'Pourquoi 30 mA ?', 'Le différentiel des logements déclenche à 30 mA car au-delà, un courant qui traverse le corps peut provoquer une paralysie respiratoire puis une fibrillation du cœur. Ce petit appareil sauve des vies tous les jours.'],
 ['Au quotidien', 'Des millions de Linky', 'Plus de 35 millions de compteurs communicants Linky ont été installés en France. Ils transmettent les index à distance par la technologie CPL : les données circulent dans les câbles électriques eux-mêmes.'],
 ['Au quotidien', 'Le réseau de transport', 'En France, le réseau de transport d’électricité géré par RTE compte plus de 100 000 km de lignes à haute et très haute tension, jusqu’à 400 000 V.'],
 ['Au quotidien', 'L’électricité nucléaire', 'La première centrale nucléaire à fournir de l’électricité à un réseau a démarré en 1954 à Obninsk, en URSS. En France, le nucléaire produit aujourd’hui environ les deux tiers de l’électricité.'],
 ['Au quotidien', 'Une ampoule LED économe', 'Une lampe LED de 9 W éclaire à peu près autant qu’une ancienne ampoule à incandescence de 60 W. L’ancienne ampoule transformait plus de 90 % de son énergie en chaleur.'],
 ['Le métier', 'Pourquoi un éclair ?', 'Le symbole des électriciens, l’éclair, vient de la foudre, longtemps vue comme la manifestation d’un dieu : Zeus chez les Grecs, Jupiter chez les Romains.'],
 ['Le métier', 'L’habilitation', 'L’habilitation électrique est encadrée en France par la norme NF C 18-510. Les lettres et chiffres (B1V, BR, BC…) disent ce que tu as le droit de faire : le « B » pour la basse tension, le « H » pour la haute.'],
 ['Le métier', 'Le vert-jaune intouchable', 'Le conducteur vert-jaune est réservé à la protection (la terre). Il est interdit de l’utiliser pour autre chose, même s’il manque un fil : c’est l’une des règles les plus sacrées du métier.'],
 ['Le métier', 'Exposition de 1881', 'En 1881, Paris accueille la première Exposition internationale d’électricité. On y présente des lampes, des dynamos et même un tramway électrique. C’est aussi là que les premières unités électriques internationales sont discutées.'],
];
function zen(back = home) {
 const st = S.zen || (S.zen = { i: withSeed(+today().replace(/-/g, ''), () => ri(0, ANEC.length - 1)), read: [] });
 const draw = () => {
  const [cat, t, txt] = ANEC[st.i];
  if (!st.read.includes(st.i)) { st.read.push(st.i); save(); }
  app.innerHTML = `<div class="wrap" style="--c:#8d6e63;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
  <header class="mhead"><h2>Espace détente</h2><p style="margin:6px 0 0;font-weight:700">Pas de note, pas de chrono. Juste des histoires d'électricité. ${st.read.length} / ${ANEC.length} lues.</p></header>
  <article class="anec"><span class="tag">${esc(cat)}</span><h3>${esc(t)}</h3><p>${esc(txt)}</p><small>${st.i + 1} / ${ANEC.length}</small></article>
  <div class="acts" style="justify-content:center"><button class="btn" id="pv">◀ Précédente</button><button class="btn" id="rd">Au hasard</button><button class="btn y" id="nx">Suivante ▶</button></div>
  <div class="games" style="margin-top:14px"><button class="game" id="yt"><span class="gi">${ic('play')}</span><span><b>Envie de vidéos ?</b><small>l'espace lecteur : Les Disjonctés et tes chaînes</small></span></button></div></div>`;
  $('#bk').onclick = () => go(back);
  $('#yt').onclick = () => go(() => lecteur(() => zen(back)));
  $('#pv').onclick = () => { st.i = (st.i + ANEC.length - 1) % ANEC.length; draw(); };
  $('#nx').onclick = () => { st.i = (st.i + 1) % ANEC.length; draw(); };
  $('#rd').onclick = () => { const unread = ANEC.map((_, k) => k).filter(k => !st.read.includes(k) && k !== st.i); st.i = unread.length ? pick(unread) : ri(0, ANEC.length - 1); draw(); };
 };
 draw();
}
