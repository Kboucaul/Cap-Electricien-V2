/**
 * Cas d'école : une situation, des relevés, et des questions qui s'enchaînent
 *
 * ceCas(parcours, texte) : un cas = un bloc.
 *   # niveau | titre            puis le contexte, en une ou plusieurs lignes
 *   * relevé : valeur           s'ajoute au dossier affiché
 *   ? question                  = bonne réponse, - fausses réponses, ! explication
 *   ?# question | valeur | unité | tolérance     réponse chiffrée, ! explication
 *   + ce que l'on apprend avant la question suivante
 *   § ce qu'il faut retenir
 * Code d'étape : « ce:dep/7 » (le septième cas du parcours dépannage). Meilleure note : S.ce[parcours/numéro].
 */
const CE_SRC = [];
const ceCas = (p, t) => CE_SRC.push([p, t]);
let CE = null;
function ceTout() {
  if (CE) return CE;
  CE = {};
  for (const [p, t] of CE_SRC)
    for (const b of t.split(/\n(?=# )/)) {
      const l = b.trim().split('\n');
      if (l[0].slice(0, 2) !== '# ') continue;
      const [nv, tit] = l[0].slice(2).split('|'),
        L = CE[p] || (CE[p] = []),
        c = { id: p + '/' + (L.length + 1), p, nv: +nv, t: tit.trim(), x: '', S: [], ret: '' };
      let q = null,
        plus = '',
        rel = [];
      for (const s of l.slice(1)) {
        const r = s.slice(2).trim();
        if (s.startsWith('?#')) {
          const [t, v, u, tol] = r.split('|').map(z => z.trim());
          c.S.push((q = { n: 1, t, v: +v.replace(',', '.'), u, tol: +(tol || 0.03), e: '', plus, rel }));
          plus = '';
          rel = [];
        } else if (s.startsWith('? ')) {
          c.S.push((q = { t: r, a: [], e: '', plus, rel }));
          plus = '';
          rel = [];
        } else if (s.startsWith('= ')) q.a.unshift(r);
        else if (s.startsWith('- ')) q.a.push(r);
        else if (s.startsWith('! ')) q.e = r;
        else if (s.startsWith('+ ')) plus = r;
        else if (s.startsWith('* ')) rel.push(r);
        else if (s.startsWith('§ ')) c.ret = r;
        else if (!c.S.length) c.x += (c.x ? '\n' : '') + s.trim();
      }
      L.push(c);
    }
  return CE;
}
const ceGet = r => {
  const [p, n] = r.split('/');
  return (ceTout()[p] || [])[n - 1];
};
const ceS = () => S.ce || (S.ce = {});
/** Une étape d'un cas, en exercice du lecteur. dos : le dossier est rappelé (épreuves, révisions). */
function ceItem(c, i, dos) {
  const q = c.S[i],
    o = { id: `ce:${c.id}:${i}`, m: null, niv: c.nv };
  if (dos)
    o.dos = [
      c.x,
      ...c.S.slice(0, i + 1)
        .flatMap(s => [s.plus, s.rel.length ? s.rel.join('. ') + '.' : ''])
        .filter(Boolean)
    ].join(' ');
  return q.n
    ? { ...o, k: 'num', t: q.t, r: q.v, u: q.u, tol: q.tol, x: q.e }
    : { ...o, k: 'qcm', t: q.t, a: q.a, x: q.e };
}
function ceJoue(r, back, liste) {
  const c = ceGet(r),
    P = PAR[c.p],
    N = c.S.length;
  let i = 0,
    ok = 0;
  const rep = [];
  app.innerHTML = `<div class="wrap ce" style="--c:${P.c}"><header class="ce-h"><button class="lec-r" id="ck" aria-label="Quitter">${ic('x')}</button><span class="ce-p">${c.S.map(() => '<i></i>').join('')}</span></header>
 <h1>${esc(c.t)}</h1><section class="ce-d"><div id="cx">${c.x
   .split('\n')
   .map(z => `<p>${typo(esc(z))}</p>`)
   .join('')}</div><dl id="cr"></dl></section><section id="cq"></section></div>`;
  $('#ck').onclick = () => (paOn() ? paSortie() : go(back));
  const pts = $$('.ce-p i');
  const suite = () => {
    if (i >= N) return fin();
    const q = c.S[i],
      it = ceItem(c, i);
    if (q.plus) $('#cx').insertAdjacentHTML('beforeend', `<p class="ce-n">${typo(esc(q.plus))}</p>`);
    for (const z of q.rel) {
      const k = z.indexOf(' : ');
      $('#cr').insertAdjacentHTML(
        'beforeend',
        `<div class="${i ? 'ce-n' : ''}"><dt>${esc(z.slice(0, k))}</dt><dd>${typo(esc(z.slice(k + 3)))}</dd></div>`
      );
    }
    $('#cq').innerHTML = '<div id="ex"></div><div id="cf"></div>';
    pts[i].className = 'cur';
    if (i)
      (q.plus || q.rel.length ? $('.ce-d') : $('#cq')).scrollIntoView({ block: 'start', behavior: 'smooth' });
    R[it.k](it, $('#ex'), juste => {
      if (rep[i] != null) return;
      rep[i] = juste;
      ok += juste ? 1 : 0;
      pts[i].className = juste ? 'ok' : 'ko';
      bump(juste, juste ? 6 : 1);
      fxAnswer(null, juste);
      const bonne = q.n ? `${tpFr(q.v)} ${q.u}` : q.a[0];
      $('#cf').innerHTML =
        `<div class="fb ${juste ? 'ok' : 'ko'}"><span class="fbh">${juste ? '✓ Exactement' : 'Pas cette fois'}</span>${juste ? '' : `<p><b>La bonne réponse :</b> ${typo(esc(bonne))}</p>`}<p>${typo(esc(q.e))}</p></div><button class="btn y rn-go" id="cs">${i + 1 < N ? 'Suite' : 'Terminer'}</button>`;
      i++;
      $('#cs').onclick = suite;
      $('#cs').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };
  const fin = () => {
    const n = ok / N,
      L = liste || ceTout()[c.p].map(z => z.id),
      nx = L[L.indexOf(c.id) + 1];
    ceS()[c.id] = Math.max(ceS()[c.id] || 0, n);
    save();
    app.innerHTML = `<div class="wrap ce ce-f" style="--c:${P.c}"><p class="rstars">${starsH(paEt(n))}</p><h1>${n === 1 ? 'Sans une faute' : n >= 0.6 ? 'Bien vu' : 'Un cas à refaire'}</h1><p>${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} sur ${N}</p><section class="ce-m"><h2>À retenir</h2><p>${typo(esc(c.ret))}</p></section>${paOn() ? '' : `${nx ? `<button class="btn y rn-go" id="c1">Cas suivant : ${esc(ceGet(nx).t)}</button>` : ''}<button class="btn" id="c2">Refaire ce cas</button><button class="btn" id="c3">Tous les cas</button>`}</div>`;
    scrollTo(0, 0);
    paNote(n);
    if ($('#c1')) $('#c1').onclick = () => go(() => ceJoue(nx, back, liste));
    if ($('#c2')) $('#c2').onclick = () => go(() => ceJoue(r, back, liste));
    if ($('#c3')) $('#c3').onclick = () => go(back);
  };
  suite();
}
/** Tous les cas, par compétence. */
function ceHome(back = home, p0 = null) {
  const T = ceTout(),
    s = ceS(),
    tot = Object.values(T).flat(),
    fait = tot.filter(c => s[c.id] >= 0.6).length;
  let p = p0 || S.cep || 'dep';
  const vue = () => {
    S.cep = p;
    app.innerHTML = `<div class="wrap ce-l" style="--c:${PAR[p].c}"><button class="back" id="bk">${ic('back')} Retour</button><header class="ht"><h1>Cas d’école</h1><p>${tot.length} situations de chantier à démêler, de la plus simple à la plus tordue. ${fait ? `Tu en as résolu ${fait}.` : ''}</p></header>
 <div class="dch-f" role="group" aria-label="Compétences">${PA_IDS.map(k => `<button data-p="${k}" aria-pressed="${k === p}">${esc(PAR[k].n)}</button>`).join('')}</div>
 <ol>${T[p].map(c => `<li><button data-c="${c.id}"><i>${c.nv}</i><span><b>${esc(c.t)}</b><small>${PA_NV[c.nv - 1]}</small></span>${s[c.id] != null ? starsH(paEt(s[c.id])) : ''}</button></li>`).join('')}</ol></div>`;
    $('#bk').onclick = () => go(back);
    $$('[data-p]').forEach(b => (b.onclick = () => ((p = b.dataset.p), vue())));
    $$('[data-c]').forEach(b => (b.onclick = () => go(() => ceJoue(b.dataset.c, () => ceHome(back)))));
    const on = $('.dch-f [aria-pressed="true"]');
    if (on) on.parentNode.scrollLeft = on.offsetLeft - 20;
  };
  vue();
}
/** Contrôle des cas : quatre réponses distinctes, une explication, une morale. */
function ceVerif() {
  const E = [];
  for (const c of Object.values(ceTout()).flat()) {
    if (!c.ret || !c.x || !c.nv) E.push(c.id + ' : incomplet');
    c.S.forEach((q, i) => {
      if (!q.e) E.push(`${c.id}/${i} : sans explication`);
      if (q.n ? !isFinite(q.v) || !q.u : q.a.length < 3 || new Set(q.a).size !== q.a.length)
        E.push(`${c.id}/${i} : réponses`);
      if (q.rel.some(z => !z.includes(' : '))) E.push(`${c.id}/${i} : relevé`);
    });
  }
  return E;
}
