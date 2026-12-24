/**
 * Lecture d'un cours, partie par partie
 *
 * Sommaire (L'essentiel / Pour aller plus loin), une partie à la fois avec sa question de vérification,
 * « J'ai compris » (S.lu[module] = titres des parties comprises), puis les ateliers liés (PRAT).
 */

const LMIN = s => Math.max(1, Math.ceil(s.md.replace(/[|*#>~=!-]/g, ' ').split(/\s+/).length / 140));
/** Partie (index) qui contient le titre h, de n'importe quel niveau. */
function secIdx(m, h) {
  const S1 = carnetSecs(m);
  const i = S1.findIndex(s => s.h === h);
  return i >= 0 ? i : S1.findIndex(s => s.md.split('\n').some(l => /^\s*#/.test(l) && crH(l.trim()) === h));
}
// questions de vérification : celles du chapitre dont la correction renvoie à cette partie
const LQ = {};
function secQs(m) {
  if (LQ[m.id]) return LQ[m.id];
  const by = {};
  for (const e of m.ex) {
    if (!['qcm', 'vf'].includes(e.k)) continue;
    const c = courseFor(e);
    if (!c || c.m !== m.id) continue;
    const i = secIdx(m, c.h);
    if (i >= 0) (by[i] || (by[i] = [])).push(e);
  }
  const extra = typeof LQX !== 'undefined' ? LQX[m.id] || {} : {};
  carnetSecs(m).forEach((s, i) => {
    const n = (s.md.match(/^\s*# (\d+)/) || [])[1];
    if (extra[n]) by[i] = [{ ...extra[n], _m: m.id }];
  });
  return (LQ[m.id] = by);
}

function coursTab(m, tb, sec, toGames) {
  const secs = carnetSecs(m),
    ess = carnetSecs({ cours: m.cours0 || m.cours }).length,
    lu = s => luS(m.id).includes(s.h);
  if (!secs.length) {
    tb.innerHTML = `<article class="cours">${md(m.cours, FIGS[m.id])}</article>`;
    return;
  }
  const read = on => $('.wrap', app).classList.toggle('reading', on);
  const som = () => {
    read(false);
    const n = luN(m),
      nx = secs.findIndex(s => !lu(s)),
      row = (s, i) =>
        `<button class="cr-s${lu(s) ? ' ok' : ''}${i === nx ? ' nx' : ''}" data-i="${i}"><i>${lu(s) ? '✓' : i + 1}</i><span>${esc(s.h)}</span><small>${LMIN(s)} min</small></button>`;
    tb.innerHTML = `<section class="cr-top"><p><b>${n ? `${n} partie${n > 1 ? 's' : ''} comprise${n > 1 ? 's' : ''} sur ${secs.length}` : `${secs.length} parties`}</b> · environ ${secs.reduce((a, s) => a + LMIN(s), 0)} min en tout</p><span class="bar"><i style="width:${Math.round((n / secs.length) * 100)}%"></i></span><div class="acts"><button class="btn y" id="crgo">${ic('play')} ${nx < 0 ? 'Relire depuis le début' : nx ? `Continuer : partie ${nx + 1}` : 'Commencer'}</button><button class="btn" id="crjeux">${ic('bolt')} Je m'entraîne</button></div></section>
 ${anMod(m.id).length ? `<h3 class="cr-h">En animation <small>une minute pour comprendre</small></h3>${anRow(anMod(m.id))}` : ''}${FILM_COURS[m.id] && isPro() ? `<h3 class="cr-h">En situation <small>filmé sur le chantier</small></h3>${flRow(FILM_COURS[m.id])}` : ''}
 <h3 class="cr-h">L'essentiel</h3><div class="cr-l">${secs.slice(0, ess).map(row).join('')}</div>
 ${
   ess < secs.length
     ? `<h3 class="cr-h">Pour aller plus loin <small>exemples résolus, cas de chantier, pièges</small></h3><div class="cr-l">${secs
         .slice(ess)
         .map((s, i) => row(s, i + ess))
         .join('')}</div>`
     : ''
 }
 ${PRAT[m.id] ? `<h3 class="cr-h">Le voir en pratique</h3><div class="tools two">${PRAT[m.id].map(id => (TOOLS[id] ? toolBtn(id) : `<button class="tool" id="${id}">${ic('phone')}<span>Questions du jury<small>l'oral, avec les réponses</small></span></button>`)).join('')}</div>` : ''}
 <button class="cr-all" id="crall">${ic('book')} Afficher tout le chapitre d'un seul bloc</button>`;
    $$('[data-i]', tb).forEach(b => (b.onclick = () => part(+b.dataset.i)));
    $('#crgo').onclick = () => part(Math.max(0, nx));
    $('#crjeux').onclick = toGames;
    $('#crall').onclick = () => all();
    toolBind(tb);
    const j = $('#t-jury', tb);
    if (j) j.onclick = () => go(() => juryHome(() => modView(m.id)));
    if (!isPro()) for (const id in PRO_TOOLS) if ($('#' + id, tb)) lockBtn($('#' + id, tb), PRO_TOOLS[id]);
  };
  const all = () => {
    read(true);
    tb.innerHTML = `<button class="cr-back" id="crs">${ic('back')} Sommaire du chapitre</button><article class="cours">${md(m.cours, FIGS[m.id])}</article><div class="acts"><button class="btn y" id="crjeux">${ic('bolt')} Je m'entraîne</button></div>`;
    $('#crs').onclick = () => (som(), scrollTo(0, 0));
    $('#crjeux').onclick = toGames;
    scrollTo(0, 0);
  };
  const part = (i, keep) => {
    read(true);
    const s = secs[i],
      Q = secQs(m)[i],
      last = i + 1 >= secs.length;
    tb.innerHTML = `<div class="cr-nav"><button class="cr-back" id="crs">${ic('back')} Sommaire</button><span>Partie ${i + 1} sur ${secs.length}</span></div><span class="bar cr-bar"><i style="width:${Math.round(((i + 1) / secs.length) * 100)}%"></i></span>
 <article class="cours one">${md(s.md, FIGS[m.id])}</article>
 ${anRow(anPour(m.id, s.h))}
 ${Q ? `<section class="cr-q"><h4>${ic('qcm')} As-tu bien compris ?</h4><div id="crex"></div><div id="crfb"></div></section>` : ''}
 <div class="cr-f">${i ? '<button class="btn" id="crp">Précédent</button>' : ''}<button class="btn y" id="crn">${lu(s) ? '' : 'J’ai compris, '}${last ? 'fin du chapitre' : 'partie suivante'} →</button></div>`;
    $('#crs').onclick = () => (som(), scrollTo(0, 0));
    if (Q) {
      const it = pick(Q);
      R[it.k](it, $('#crex'), ok => {
        if (it.id) rec(it, ok);
        else bump(ok, ok ? 5 : 1);
        fxSound(ok ? 'ok' : 'ko');
        $('#crfb').innerHTML =
          `<div class="fb ${ok ? 'ok' : 'ko'}"><span class="fbh">${ok ? '✓ Exactement' : 'Pas tout à fait'}</span>${explainHTML(it, ok, '')}</div>`;
      });
    }
    if (i) $('#crp').onclick = () => part(i - 1);
    $('#crn').onclick = () => {
      if (!lu(s)) {
        const L = luS(m.id);
        S.lu[m.id] = [...L, s.h];
        dayS().lu++;
        bump(true, 5);
      }
      if (!last) return part(i + 1);
      som();
      scrollTo(0, 0);
      if (luN(m) === secs.length) {
        fxConfetti($('.cr-top'), 50);
        fxSound('win');
        toast('Chapitre entièrement lu, bravo !');
      }
    };
    if (!keep) scrollTo(0, 0);
  };
  if (sec === 'next') sec = (secs.find(s => !lu(s)) || secs[0]).h;
  const i = sec ? secIdx(m, sec) : -1;
  if (i >= 0) part(i, true);
  else som();
}
