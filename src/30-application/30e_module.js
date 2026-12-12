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
function modView(id, tab = 'cours') {
  const m = MODS.find(x => x.id === id),
    pc = modPct(m);
  app.innerHTML = `<div class="wrap" style="--c:${m.col};--on:${onC(m.col)}"><button class="back" id="bk">${ic('back')} Accueil</button>
 <header class="mhead"><span class="tag" style="background:#fff3;color:inherit">${esc(m.ep)}</span><h2 style="margin-top:6px">${esc(m.t)}</h2><div class="prog" style="margin-top:8px"><span>${starsH(nStars(pc))}</span><span class="bar"><i style="width:${Math.max(2, Math.round(pc * 100))}%"></i></span><span>${Math.round(pc * 100)} %</span></div></header>
 <div class="tabs" role="tablist"><button role="tab" data-t="cours">Le cours</button><button role="tab" data-t="jeux">Les jeux</button>${m.gloss ? '<button role="tab" data-t="mots">Le vocabulaire</button>' : ''}</div>
 <div id="tb"></div></div>`;
  $('#bk').onclick = () => go(home);
  const show = t => {
    $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
    const tb = $('#tb');
    if (t === 'cours') {
      tb.innerHTML = `<article class="cours">${md(m.cours)}</article><div class="acts"><button class="btn y" id="tojeux">${ic('bolt')} Je m'entraîne</button></div>`;
      $('#tojeux').onclick = () => {
        show('jeux');
        window.scrollTo(0, 0);
      };
    }
    if (t === 'jeux') {
      tb.innerHTML = `<div class="games">${gameList(m)
        .map(
          ([k, n, s, i, big]) =>
            `<button class="game${big ? ' big' : ''}" data-g="${k}"><span class="gi">${ic(i)}</span><span><b>${esc(n)}</b><small>${esc(s)}</small></span></button>`
        )
        .join('')}</div>`;
      $$('[data-g]').forEach(b => (b.onclick = () => go(() => startGame(m, b.dataset.g))));
    }
    if (t === 'mots')
      tb.innerHTML = `<div class="cours">${m.gloss.map(([a, b]) => `<p><b>${esc(a)}</b> : ${esc(b)}</p>`).join('')}</div>`;
  };
  $$('.tabs button').forEach(b => (b.onclick = () => show(b.dataset.t)));
  show(tab);
}
function genItems(ids, n) {
  const out = [];
  ids = ids.filter(i => GENS[i]);
  if (!ids.length) return out;
  for (let i = 0; i < n; i++) out.push(GENS[pick(ids)]());
  return out;
}
function startGame(m, g) {
  const back = () => modView(m.id, 'jeux'),
    o = { title: m.t, c: m.col, back };
  const by = k => m.ex.filter(e => e.k === k);
  if (g === 'mix') {
    const pool = shuf(m.ex.filter(e => e.k !== 'cw'));
    const weak = pool.filter(e => !S.items[e.id] || S.items[e.id].b < 2);
    const items = [...weak, ...pool.filter(e => !weak.includes(e))].slice(0, 9);
    items.push(...genItems(m.gens || [], 1));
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
    const items = [...shuf(fixed).slice(0, 3), ...genItems(m.gens || [], 10 - Math.min(3, fixed.length))];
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
