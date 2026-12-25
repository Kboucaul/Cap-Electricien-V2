/**
 * Vue d'un module
 *
 * Onglets Le cours / Les jeux / Le vocabulaire et lancement des jeux d'un module.
 */

function gameList(m) {
  const by = k => m.ex.filter(e => e.k === k);
  const L = [];
  L.push(['mix', 'Tout mélangé', '10 exercices variés', 'bolt', true]);
  for (const k of ['qcm', 'vf', 'trou', 'rel', 'cw', 'err', 'ord', 'tri', 'multi']) {
    const n = by(k).length;
    if (n) L.push([k, KINDS[k][0], `${n} exercice${n > 1 ? 's' : ''}`, KINDS[k][1]]);
  }
  if ((m.gens && m.gens.length) || by('num').length)
    L.push([
      'num',
      'Calculs',
      m.gens && m.gens.length ? 'infinis, toujours nouveaux' : by('num').length + ' calculs',
      'num'
    ]);
  if (cwWords(m).length >= 5) {
    L.push(['ws', 'Mots mêlés', 'retrouve les mots cachés', 'ws']);
    L.push(['hang', 'Mot mystère', 'devine le mot, 7 fusibles', 'hang']);
  }
  if (by('rel').length) L.push(['mem', 'Memory', 'retourne les paires', 'mem']);
  if (m.sym) L.push(['symb', 'Symboles', 'reconnaître et dessiner', 'sym']);
  if (m.sim)
    L.splice(1, 0, ['sim', 'Simulateur de dépannage', simCount() + ' scénarios de panne', 'wrench', true]);
  if (m.atelier)
    L.splice(1, 0, ['tabw', 'Atelier tableau', 'compose un tableau, trouve les erreurs', 'tab', true]);
  if (m.dm)
    L.splice(1, 0, ['dm', 'Atelier départ moteur', 'plaque signalétique → protections', 'motor', true]);
  if (m.cons) L.splice(1, 0, ['cons', 'Atelier consignation', 'les étapes dans le bon ordre', 'lock', true]);
  if (m.devis) L.splice(1, 0, ['devis', 'Atelier devis', 'métré, matériel, TVA', 'euro', true]);
  if (cwxPool([m]).length >= 6)
    L.push(['cwx', 'Mots croisés · 3 niveaux', cwxPool([m]).length + ' mots du module', 'cw']);
  if (m.wiring) L.push(['wire', 'Atelier de câblage', m.wiring.length + ' montages à câbler', 'plug']);
  if (m.gloss) L.push(['flash', 'Fiches mémo', m.gloss.length + ' définitions', 'cards']);
  return L;
}
function cwWords(m) {
  return m.ex.filter(e => e.k === 'cw').flatMap(e => e.w);
}
function modView(id, tab = 'cours', sec = null) {
  const m = MODS.find(x => x.id === id),
    pc = modPct(m);
  app.innerHTML = `<div class="wrap" style="--c:${m.col};--on:${onC(m.col)}"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><span class="tag" style="background:#fff3;color:inherit">${esc(m.ep)}</span><h2 style="margin-top:6px">${esc(m.t)}</h2><div class="prog" style="margin-top:8px"><span>${starsH(nStars(pc))}</span><span class="bar"><i style="width:${Math.max(2, Math.round(pc * 100))}%"></i></span><span>${Math.round(pc * 100)} %</span></div></header>
 <div class="tabs" role="tablist"><button role="tab" data-t="cours">Le cours</button><button role="tab" data-t="jeux">Les exercices</button>${m.gloss ? '<button role="tab" data-t="mots">Le vocabulaire</button>' : ''}</div>
 <div id="tb"></div></div>`;
  $('#bk').onclick = () => go(home);
  const show = t => {
    $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
    const tb = $('#tb');
    if (t === 'cours') {
      coursTab(m, tb, sec, () => {
        show('jeux');
        window.scrollTo(0, 0);
      });
      sec = null;
    }
    if (t === 'jeux') {
      const GL = gameList(m),
        stats = Object.fromEntries(GL.map(([k]) => [k, gameStat(m, k)])),
        nOk = m.ex.filter(e => exState(e) === 'ok').length,
        nNew = m.ex.filter(e => exState(e) === 'new').length,
        nWork = m.ex.length - nOk - nNew,
        nErr = workList(m.ex).length,
        next =
          GL.find(([k]) => k !== 'mix' && stats[k].status === 'todo' && stats[k].tot) ||
          GL.filter(([k]) => k !== 'mix' && stats[k].tot && stats[k].status !== 'done').sort(
            ([a], [b]) => stats[a].ok / stats[a].tot - stats[b].ok / stats[b].tot
          )[0];
      tb.innerHTML = `<div class="gsum"><div class="gsum-n"><span class="ok"><b>${nOk}</b>maîtrisés</span><span class="work"><b>${nWork}</b>à retravailler</span><span class="new"><b>${nNew}</b>jamais faits</span></div>${nErr ? `<button class="btn gwork" id="gwork">${ic('err')} Retravailler mes erreurs <b>${nErr}</b></button>` : ''}<small>Sur les ${m.ex.length} exercices du module. Un exercice est maîtrisé après 2 réussites d'affilée. Les jeux marqués <span class="gpct in">%</span> font avancer la jauge du chapitre.</small>${
        next
          ? `<button class="btn y" id="gnext">${ic('bolt')} Conseillé : ${esc(next[1])}</button>`
          : nOk === m.ex.length
            ? '<p class="gall">Tout est maîtrisé : repasse par « Tout mélangé » pour entretenir.</p>'
            : ''
      }</div><div class="games">${GL.map(
        ([k, n, s, i, big]) =>
          `<button class="game${big ? ' big' : ''} st-${stats[k].status}" data-g="${k}">${countsPct(k, stats[k]) ? '<span class="gpct" title="Compte dans la jauge du chapitre" aria-label="Compte dans la jauge du chapitre">%</span>' : ''}<span class="gi">${ic(i)}</span><span><b>${esc(n)}</b><small>${esc(s)}</small>${gameBadge(stats[k])}</span></button>`
      ).join('')}</div>`;
      const joue = k => {
        const g = GL.find(q => q[0] === k),
          f = () => go(() => startGame(m, k));
        // présenté une seule fois : ensuite, l'exercice s'ouvre directement
        if (PRES_G[k]) return presente(PRES_G[k], f, () => modView(m.id, 'jeux'));
        presente('g-' + k, f, () => modView(m.id, 'jeux'), { n: g[1], une: 1 });
      };
      $$('[data-g]').forEach(b => (b.onclick = () => joue(b.dataset.g)));
      const gw = $('#gwork');
      if (gw)
        gw.onclick = () =>
          playWork(m.ex, { title: m.t + ' · mes erreurs', c: m.col, back: () => modView(m.id, 'jeux') });
      const gn = $('#gnext');
      if (gn) gn.onclick = () => joue(next[0]);
    }
    if (t === 'mots')
      tb.innerHTML = `<div class="cours">${m.gloss.map(([a, b]) => `<p><b>${esc(a)}</b> : ${esc(b)}</p>`).join('')}</div>`;
  };
  $$('.tabs button').forEach(b => (b.onclick = () => show(b.dataset.t)));
  show(tab);
}
// calculs générés : on fait tourner tous les types de calcul (sans retirage du même tant que tous
// ne sont pas passés) et on évite de reposer un énoncé vu récemment (S.genSeen, 150 derniers)
const allGens = m => [...new Set([...(m.gens || []), ...(m.gens2 || [])])];
function genItems(ids, n) {
  const out = [];
  ids = ids.filter(i => GENS[i]);
  if (!ids.length) return out;
  const seen = S.genSeen || (S.genSeen = []);
  let bag = [];
  for (let i = 0; i < n; i++) {
    if (!bag.length) bag = shuf(ids);
    const g = bag.pop();
    let it,
      k = 0;
    do it = GENS[g]();
    while (++k < 10 && (seen.includes(it.t) || out.some(o => o.t === it.t)));
    if (!it.g) it.g = g;
    out.push(it);
    seen.push(it.t);
    if (seen.length > 150) seen.splice(0, seen.length - 150);
  }
  return out;
}
// ---------- suivi des jeux : ce qui est fait, ce qui reste ----------
// maîtrisé = réussi au moins 2 fois (comme la jauge du module)
const exState = e => (!S.items[e.id] ? 'new' : S.items[e.id].b >= 2 ? 'ok' : 'work');
function gameStat(m, g) {
  const best = S.best[m.id + ':' + g],
    by = k => m.ex.filter(e => e.k === k);
  let list = null;
  if (g === 'mix') list = m.ex;
  else if (KINDS[g] && g !== 'num') list = by(g);
  else if (g === 'num') list = by('num');
  const st = { best, opened: best && best.plays },
    count = arr => ({
      tot: arr.length,
      ok: arr.filter(e => exState(e) === 'ok').length,
      seen: arr.filter(e => exState(e) !== 'new').length
    });
  if (list && list.length) Object.assign(st, count(list));
  if (g === 'wire' && m.wiring)
    Object.assign(st, {
      tot: m.wiring.length,
      ok: m.wiring.filter(c => S.wiring[c]).length,
      seen: m.wiring.filter(c => S.wiring[c]).length
    });
  st.status = st.tot
    ? st.ok >= st.tot
      ? 'done'
      : st.seen || st.opened
        ? 'doing'
        : 'todo'
    : st.opened
      ? 'doing'
      : 'todo';
  return st;
}
// jeux dont les exercices fixes comptent dans la jauge du chapitre (modPct)
const countsPct = (k, st) => k !== 'wire' && !!st.tot;
function gameBadge(st) {
  const chip = { todo: ['À faire', 'todo'], doing: ['En cours', 'doing'], done: ['Maîtrisé', 'done'] }[
    st.status
  ];
  const bar = st.tot
    ? `<span class="gbar"><i style="width:${Math.round((st.ok / st.tot) * 100)}%"></i></span><em>${st.ok}/${st.tot} maîtrisé${st.ok > 1 ? 's' : ''}</em>`
    : '';
  const rec =
    st.best && st.best.n
      ? `<em class="grec">record ${st.best.ok}/${st.best.n}</em>`
      : st.opened
        ? `<em class="grec">joué ${st.opened} fois</em>`
        : '';
  return `<span class="gst"><span class="gchip ${chip[1]}">${chip[0]}</span>${bar}${rec}</span>`;
}
// exercices qui posent problème : déjà ratés au moins une fois et pas encore maîtrisés, les plus ratés d'abord
function workList(exs) {
  return exs
    .filter(e => S.items[e.id] && S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok)
    .sort((a, b) => {
      const A = S.items[a.id],
        B = S.items[b.id];
      return B.n - B.ok - (A.n - A.ok) || A.b - B.b;
    });
}
// enchaîne les exercices à retravailler (tous types mélangés), 12 par série
function playWork(exs, o) {
  const L = workList(exs);
  if (!L.length) return toast('Rien à retravailler : tout ce que tu as raté est rattrapé !');
  const more = { n: () => workList(exs).length, go: () => playWork(exs, o) };
  go(() => play(shuf(L.slice(0, 12)), { ...o, more }));
}
function startGame(m, g) {
  const back = () => modView(m.id, 'jeux'),
    o = { title: m.t, c: m.col, back, key: m.id + ':' + g };
  // jeux hors lecteur d'exercices : on note seulement qu'ils ont été ouverts
  if (
    ![
      'mix',
      'qcm',
      'vf',
      'trou',
      'rel',
      'cw',
      'err',
      'ord',
      'tri',
      'multi',
      'num',
      'ws',
      'hang',
      'mem'
    ].includes(g)
  ) {
    const B = S.best[o.key] || (S.best[o.key] = { p: -1, ok: 0, n: 0, plays: 0 });
    B.plays = (B.plays || 0) + 1;
    B.t = Date.now();
    save();
  }
  const by = k => m.ex.filter(e => e.k === k);
  if (g === 'mix') {
    const pool = shuf(m.ex.filter(e => e.k !== 'cw'));
    const weak = pool.filter(e => !S.items[e.id] || S.items[e.id].b < 2);
    const items = [...weak, ...pool.filter(e => !weak.includes(e))].slice(0, 9);
    items.push(...genItems(allGens(m), 1));
    if (by('cw').length && Math.random() < 0.3) items.push(pick(by('cw')));
    return play(shuf(items), o);
  }
  if (['qcm', 'vf', 'trou', 'rel', 'cw', 'err', 'ord', 'tri', 'multi'].includes(g)) {
    const list = by(g);
    const weak = shuf(list.filter(e => !S.items[e.id] || S.items[e.id].b < 2));
    const rest = shuf(list.filter(e => !weak.includes(e)));
    return play([...weak, ...rest].slice(0, g === 'cw' ? 1 : 12), o);
  }
  if (g === 'num') {
    const fixed = by('num');
    const items = [...shuf(fixed).slice(0, 3), ...genItems(allGens(m), 10 - Math.min(3, fixed.length))];
    return play(shuf(items), o);
  }
  if (g === 'ws') return play([{ k: 'ws', w: shuf(cwWords(m)).slice(0, 8), m }], o);
  if (g === 'hang')
    return play(
      shuf(cwWords(m))
        .slice(0, 4)
        .map(w => ({ k: 'hang', w, m })),
      o
    );
  if (g === 'mem') {
    const pairs = shuf(by('rel').flatMap(r => r.p)).slice(0, 6);
    return play([{ k: 'mem', p: pairs, m }], o);
  }
  if (g === 'symb') return symView(back);
  if (g === 'wire') return wireList(back, m.wiring);
  if (g === 'sim') return simHome(back);
  if (g === 'dm') return departMoteur(back);
  if (g === 'cons') return consHome(back);
  if (g === 'devis') return devis(back);
  if (g === 'cwx') return cwxHome(back, [m.id]);
  if (g === 'tabw') return tabHome(back);
  if (g === 'flash') return flashView(m, back);
}
