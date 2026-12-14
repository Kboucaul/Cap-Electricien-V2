/**
 * Lecteur d'exercices
 *
 * Enchaîne une série d'exercices, affiche la correction et met à jour la progression.
 */

const BRAVO = [
  'Bravo !',
  'Excellent !',
  'Bien branché !',
  'Le courant passe !',
  'Parfait !',
  'Nickel !',
  'Impeccable !'
];
const OUPS = [
  'Pas tout à fait…',
  'Presque !',
  'Attention au piège :',
  'On corrige ensemble :',
  'Raté, mais ça va rentrer :'
];
function play(items, o) {
  let i = 0;
  const res = [];
  let t0 = Date.now(),
    timer = null;
  const c = o.c || '#2457c5';
  const end = () => {
    clearInterval(timer);
    const ok = res.filter(Boolean).length,
      n = res.length || 1,
      pc = ok / n;
    if (o.onEnd) return o.onEnd(res, items);
    const st = nStars(pc);
    // meilleur score de ce jeu (o.key = 'module:jeu')
    let rec0 = null;
    if (o.key && res.length) {
      const B = S.best[o.key] || (S.best[o.key] = { p: -1, ok: 0, n: 0, plays: 0 });
      rec0 = pc > B.p ? (B.p >= 0 ? 'new' : 'first') : null;
      B.plays = (B.plays || 0) + 1;
      B.last = pc;
      B.t = Date.now();
      if (pc > B.p) Object.assign(B, { p: pc, ok, n: res.length });
      save();
    }
    app.innerHTML = `<div class="wrap player" style="--c:${c}"><div class="card res"><h2>${pc >= 0.8 ? 'Super séance !' : pc >= 0.5 ? 'Bien joué !' : 'Continue, ça vient !'}</h2><div class="big">${ok} / ${res.length}</div><p>${starsH(st)}</p>${
      rec0 === 'new'
        ? '<p class="newrec">Nouveau record !</p>'
        : o.key && S.best[o.key] && S.best[o.key].plays > 1
          ? `<p class="oldrec">Ton record : ${S.best[o.key].ok} / ${S.best[o.key].n}</p>`
          : ''
    }<p style="font-weight:700">Exercices réussis du premier coup. Les erreurs reviendront dans ta page du jour.</p>
  <div class="acts" style="justify-content:center">${res.some(r => !r) ? '<button class="btn" id="again-err">Refaire mes erreurs</button>' : ''}<button class="btn" id="again">Rejouer</button><button class="btn y" id="fin">Continuer</button></div>${
    o.more && o.more.n()
      ? `<div class="acts" style="justify-content:center"><button class="btn gwork" id="more">${ic('err')} Encore ${o.more.n()} exercice${o.more.n() > 1 ? 's' : ''} à rattraper</button></div>`
      : o.more
        ? '<p class="newrec">Toutes tes erreurs sont rattrapées !</p>'
        : ''
  }</div></div>`;
    $('#fin').onclick = () => go(o.back || home);
    const mo = $('#more');
    if (mo) mo.onclick = () => o.more.go();
    $('#again').onclick = () =>
      go(() =>
        play(
          items.map(x => (x.gen ? x : x)),
          o
        )
      );
    const e = $('#again-err');
    if (e)
      e.onclick = () =>
        go(() =>
          play(
            items.filter((x, k) => !res[k]),
            o
          )
        );
  };
  const step = () => {
    if (i >= items.length) return end();
    const it = items[i];
    const [kn, ki] = KINDS[it.k] || ['Exercice', 'bolt'];
    app.innerHTML = `<div class="wrap player" style="--c:${c}">
  <div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><span class="bar"><i style="width:${Math.round((i / items.length) * 100)}%"></i></span><b>${i + 1}/${items.length}</b>${o.timer ? `<b id="tm"></b>` : ''}</div>
  <div class="card"><div class="kind">${ic(ki)} ${kn}${it.m && o.showMod ? ` <span class="tag" style="font-family:Nunito">${esc(it.m.t)}</span>` : ''}</div><div id="ex"></div><div id="fb"></div></div></div>`;
    $('#quit').onclick = () => {
      clearInterval(timer);
      go(o.back || home);
    };
    if (o.timer) {
      const tick = () => {
        const left = Math.max(0, o.timer - (Date.now() - t0) / 1000);
        const tm = $('#tm');
        if (tm) tm.textContent = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
        if (left <= 0) {
          clearInterval(timer);
          while (res.length < items.length) res.push(false);
          end();
        }
      };
      clearInterval(timer);
      timer = setInterval(tick, 1000);
      tick();
    }
    let answered = false;
    R[it.k](it, $('#ex'), (ok, extra) => {
      if (answered) return;
      answered = true;
      res[i] = ok;
      rec(it, ok);
      $('#fb').innerHTML =
        `<div class="fb ${ok ? 'ok' : 'ko'}">${ok ? pick(BRAVO) : pick(OUPS)}${explainHTML(it, ok, extra)}</div><div class="acts"><button class="btn y" id="nx">${i + 1 < items.length ? 'Suivant' : 'Voir mon score'} →</button></div>`;
      $('#nx').onclick = () => {
        i++;
        step();
      };
      $('#nx').focus({ preventScroll: true });
      $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };
  step();
}
