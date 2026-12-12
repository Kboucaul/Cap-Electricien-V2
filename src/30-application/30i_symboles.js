/**
 * Atelier symboles
 *
 * Reconnaître, retrouver et dessiner les symboles normalisés.
 */

function symView(back = home) {
  app.innerHTML = `<div class="wrap" style="--c:#283593"><button class="back" id="bk">${ic('back')} Retour</button><header class="mhead"><h2>Les symboles</h2><p style="margin:6px 0 0;font-weight:700">${SYM.length} symboles de schéma et de plan à connaître par cœur.</p></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" data-g="mix"><span class="gi">${ic('bolt')}</span><span><b>Mélange de symboles</b><small>10 questions : reconnaître et retrouver</small></span></button>
  <button class="game" data-g="symq"><span class="gi">${ic('sym')}</span><span><b>Quel est ce symbole ?</b><small>je vois, je nomme</small></span></button>
  <button class="game" data-g="symf"><span class="gi">${ic('qcm')}</span><span><b>Trouve le bon symbole</b><small>je lis, je reconnais</small></span></button>
  <button class="game" data-g="symd"><span class="gi">${ic('trou')}</span><span><b>Dessine-le</b><small>au doigt, puis compare</small></span></button>
  <button class="game" data-g="mem"><span class="gi">${ic('mem')}</span><span><b>Memory des symboles</b><small>6 paires à retrouver</small></span></button>
 </div>
 <h2 class="sec">La planche des symboles</h2><div class="gal">${SYM.map(s => `<figure>${symSvg(s)}<figcaption>${esc(s.n)}</figcaption></figure>`).join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  const o = { title: 'Symboles', c: '#283593', back: () => symView(back) };
  $$('[data-g]').forEach(
    b =>
      (b.onclick = () =>
        go(() => {
          const g = b.dataset.g;
          const S2 = shuf(SYM);
          if (g === 'mix')
            play(
              S2.slice(0, 10).map((s, k) => ({
                k: k % 2 ? 'symf' : 'symq',
                s,
                id: 'sym:' + s.id + (k % 2 ? 'f' : 'q')
              })),
              o
            );
          if (g === 'symq' || g === 'symf')
            play(
              S2.slice(0, 10).map(s => ({ k: g, s, id: 'sym:' + s.id + g.slice(-1) })),
              o
            );
          if (g === 'symd')
            play(
              S2.slice(0, 6).map(s => ({ k: 'symd', s })),
              o
            );
          if (g === 'mem')
            play([{ k: 'mem', p: S2.slice(0, 6).map(s => Object.assign([s.n, s.n], { s0: s })) }], o);
        }))
  );
}
