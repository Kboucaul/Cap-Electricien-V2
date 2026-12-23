/**
 * Niveau Expert — accueil
 *
 * Domaines de la banque d'expert, études de cas et calculs d'expert, avec leur propre progression.
 */

const xpDone = L => L.filter(e => S.items[e.id] && S.items[e.id].b >= 2).length;
function expertHome(back = home) {
  const me = () => expertHome(back),
    s = xS(),
    tot = XPALL.length,
    ok = xpDone(XPALL),
    fail = XPALL.filter(e => S.items[e.id] && S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok);
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Retour</button><header class="l3-hero"><h2>Niveau Expert</h2><p>Fini le par cœur : des situations de terrain, des dossiers et des calculs de bureau d’études. Chaque réponse est expliquée.</p><div class="l3-xp"><span class="bar"><i style="width:${Math.max(2, Math.round((ok / tot) * 100))}%"></i></span><b>${ok} / ${tot} maîtrisés</b></div></header>
 <div class="l3-row" style="margin-top:14px"><button class="btn y" id="x-mix">${ic('bolt')} 15 questions mélangées</button><button class="btn" id="x-cal">${ic('calc')} Calculs d’expert à l’infini</button>${fail.length ? `<button class="btn ghost" id="x-err">Mes erreurs (${fail.length})</button>` : ''}</div>
 <h3 class="cab-h">Études de cas</h3><div class="l3-cards">${XPC.map(c => `<button class="l3-card" data-c="${c.id}" style="--c:#1d2b4f"><span class="l3-ci">${ic('search')}</span><span><b>${esc(c.n)}</b><small>${esc(c.s)}</small><em>${starsH(s.cas[c.id] || 0)}</em></span></button>`).join('')}</div>
 <h3 class="cab-h">Les 12 domaines</h3><div class="l3-cards">${XPB.map(d => `<button class="l3-card" data-d="${d.id}" style="--c:${d.c}"><span class="l3-ci" style="color:${onC(d.c)}">${ic(d.i)}</span><span><b>${esc(d.n)}</b><small>${d.ex.length} exercices</small><em>${xpDone(d.ex)} / ${d.ex.length} maîtrisés</em></span></button>`).join('')}</div>
 <p class="l3-note" style="margin-top:12px">Un exercice est maîtrisé après deux réussites. Ce niveau ne change pas les pourcentages de tes modules.</p></div>`;
  $('#bk').onclick = () => go(back);
  const run = (items, title, c) => go(() => play(items, { title, c, back: me }));
  $('#x-mix').onclick = () => {
    const w = e => (S.items[e.id] ? S.items[e.id].b : 0) + Math.random();
    run(
      shuf(
        shuf(XPB.flatMap(d => d.ex))
          .sort((a, b) => w(a) - w(b))
          .slice(0, 15)
      ),
      'Niveau Expert',
      '#1d2b4f'
    );
  };
  $('#x-cal').onclick = () => run(genItems(XPG, 10), 'Calculs d’expert', '#00838f');
  if ($('#x-err'))
    $('#x-err').onclick = () => run(shuf(fail).slice(0, 15), 'Mes erreurs d’expert', '#d32f2f');
  $$('[data-d]').forEach(
    b =>
      (b.onclick = () => {
        const d = XPB.find(x => x.id === b.dataset.d);
        run(shuf(d.ex), d.n, d.c);
      })
  );
  $$('[data-c]').forEach(b => (b.onclick = () => go(() => casView(b.dataset.c, me))));
}
function casView(id, back) {
  const C = XPC.find(c => c.id === id),
    s = xS();
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Retour</button><h2 class="l3-t">${esc(C.n)}</h2><p class="l3-sub">${esc(C.s)}</p><div class="l3-panel"><div class="xp-dos"><b>Le dossier</b><p>${esc(C.d)}</p></div><p class="l3-note">Prends un papier et la calculette. Le dossier est rappelé à chaque question.</p><button class="btn y" id="cg">${ic('bolt')} Commencer (${C.ex.length} questions)</button></div></div>`;
  $('#bk').onclick = () => go(back);
  $('#cg').onclick = () =>
    go(() =>
      play(
        C.ex.map(e => ({ ...e, dos: C.d })),
        {
          title: C.n,
          c: '#1d2b4f',
          back: () => casView(id, back),
          onEnd: r => {
            const n = r.filter(Boolean).length,
              p = n / C.ex.length,
              st = p === 1 ? 3 : p >= 0.7 ? 2 : p >= 0.4 ? 1 : 0;
            s.cas[id] = Math.max(s.cas[id] || 0, st);
            save();
            xpEnd({
              stars: st,
              t: `${n} / ${C.ex.length}`,
              m:
                st === 3
                  ? 'Dossier traité comme un pro.'
                  : 'Relis les corrections, puis refais le dossier sans aide.',
              again: () => casView(id, back),
              back
            });
          }
        }
      )
    );
}
