/**
 * Labo théorique : la page qui range les soixante manips.
 * Grande épreuve : la fin d'un parcours. Quatre parties, sans aide : questions, labo, pratique, oral.
 */
function tpHome(back = home) {
  const s = tpS(),
    n = Object.keys(TP).filter(k => (s[k] || 0) >= 0.6).length,
    lib = i => isPro() || i === 0;
  app.innerHTML = `<div class="wrap pa-b tp-l"><button class="back" id="bk">${ic('back')} Retour</button><h1>Labo théorique</h1><p>Donne ton idée, manipule, trouve la loi, puis calcule sans aide. ${Object.keys(TP).length} manips, une par niveau de parcours${n ? ` : <b>${n}</b> réussies` : ''}.</p>${PA_IDS.map(
    p =>
      `<h3>${esc(PAR[p].n)}</h3><ol style="--c:${PAR[p].c}">${PAR[p].niv
        .slice(0, 5)
        .map((N, i) => {
          const T = TP[p + (i + 1)];
          return `<li><button data-tp="${T.id}" data-i="${i}"><span class="p"></span><span><b>${esc(T.t)}</b><small>${PA_NV[i].toLowerCase()}</small></span>${lib(i) ? starsH(s[T.id] ? paEt(s[T.id]) : 0) : ic('lock')}</button></li>`;
        })
        .join('')}</ol>`
  ).join('')}</div>`;
  scrollTo(0, 0);
  $('#bk').onclick = () => go(back);
  $$('[data-tp]').forEach(
    b =>
      (b.onclick = () =>
        go(() =>
          lib(+b.dataset.i)
            ? tpJoue(b.dataset.tp, () => tpHome(back))
            : proScreen(() => tpHome(back), 'la suite du labo théorique')
        ))
  );
}

/** La partie pratique et l'oral de chaque parcours. */
const GF = {
  secu: ['cs:6', 'sec'],
  ins: ['ch:cuisine', 'nor'],
  dep: ['so:alea/seul', 'dep'],
  ren: ['rf:pavillon/tout', 'nor'],
  tab: ['rf:ferme/tout', 'pro'],
  mes: ['xe:alea', 'mes'],
  pla: ['ca:bur', 'pro'],
  con: ['so:cethermo/seul', 'dep'],
  vdi: ['rj:', 'dem'],
  mot: ['bd:d13', 'mot'],
  nrj: ['xe:voiture', 'env'],
  cli: ['dv:', 'cli']
};
const gfS = () => S.gf || (S.gf = {});
/** S.gfe : épreuve en cours { p, n: [notes], tp: [deux manips] } */
function gfEpreuve(p, back) {
  if (PA) PA.verrou = true;
  const e = S.gfe && S.gfe.p === p ? S.gfe : (S.gfe = { p, n: [], tp: shuf([1, 2, 3, 4, 5]).slice(0, 2) }),
    [pra, th] = GF[p],
    L = [
      ['Questions', 'douze questions de niveau expert', 'bolt'],
      ['Labo théorique', 'deux manips, une seule validation par mission', 'sand'],
      ['Pratique', PA_K[paCode(pra)[0]].t(paCode(pra)[1]), PA_K[paCode(pra)[0]].i],
      ['Oral', 'cinq questions à voix haute, tu te corriges honnêtement', 'phone']
    ],
    note = n => {
      e.n.push(rd(Math.max(0, Math.min(1, n)), 2));
      S.gfe = e;
      save();
      go(ecran);
    };
  const parties = [
    () => {
      const Q = shuf(
        [
          ...shuf(paPool(p).filter(z => z.nv > 5)).slice(0, 6),
          ...shuf(paPool(p).filter(z => z.nv === 5))
        ].slice(0, 12)
      ).map(z => z.e);
      play(Q, {
        title: `${PAR[p].n}, grande épreuve`,
        c: PAR[p].c,
        back: ecran,
        showMod: false,
        onEnd: r => note(r.filter(Boolean).length / Q.length)
      });
    },
    () =>
      tpJoue(p + e.tp[0], ecran, {
        auto: 1,
        fin: a => tpJoue(p + e.tp[1], ecran, { auto: 1, fin: b => note((a + b) / 2) })
      }),
    () => {
      // l'atelier s'ouvre comme une étape normale ; sa note revient ici
      const moi = PA;
      paOuvre(pra, n => {
        PA = moi;
        if (moi) document.body.classList.add('pa-on');
        if (n == null) return ecran();
        note(n);
      });
    },
    () => juryOral(shuf(JQ.filter(x => x.th === th)).slice(0, 5), ecran, n => note(n))
  ];
  const ecran = () => {
    const i = e.n.length;
    if (PA) PA.verrou = true;
    if (i >= 4) return bilan();
    app.innerHTML = `<div class="wrap pa-b"><button class="back" id="bk">${ic('back')} Arrêter</button><h2>Grande épreuve</h2><p>${esc(PAR[p].n)}. Quatre parties, aucune aide. Tu peux t’arrêter entre deux parties : ta place est gardée.</p><ol class="gf-l">${L.map(([t, x], k) => `<li class="${k < i ? (e.n[k] >= 0.6 ? 'ok' : 'ko') : k === i ? 'on' : ''}"><i>${k < i ? (e.n[k] >= 0.6 ? '✓' : '✗') : k + 1}</i><span><b>${t}</b><small>${esc(x)}</small></span>${k < i ? `<em>${Math.round(e.n[k] * 20)}/20</em>` : ''}</li>`).join('')}</ol><button class="btn y" id="go">${i ? 'Partie suivante' : 'Commencer'}</button></div>`;
    scrollTo(0, 0);
    $('#bk').onclick = back;
    $('#go').onclick = () => go(parties[i]);
  };
  const bilan = () => {
    const m = e.n.reduce((a, b) => a + b, 0) / 4,
      bas = e.n.indexOf(Math.min(...e.n)),
      ok = m >= 0.75 && e.n[bas] >= 0.6,
      s = gfS(),
      v = vrNb(p);
    if (!s[p] || m > s[p].m || (ok && !s[p].ok))
      s[p] = { m: rd(m, 2), ok: ok ? 1 : (s[p] || {}).ok || 0, d: Date.now(), n: e.n };
    S.gfe = null;
    save();
    app.innerHTML = `<div class="wrap pa-b"><h2>${ok ? 'Parcours terminé' : 'Pas encore, et tu sais exactement où travailler'}</h2><p class="pa-b-n"><b>${tpFr(m * 20, 1)}</b> sur 20</p><ol class="gf-l">${L.map(([t], k) => `<li class="${e.n[k] >= 0.6 ? 'ok' : 'ko'}"><i>${e.n[k] >= 0.6 ? '✓' : '✗'}</i><span><b>${t}</b></span><em>${Math.round(e.n[k] * 20)}/20</em></li>`).join('')}</ol><p>${ok ? `<b>${esc(PAR[p].n)}</b> : tu raisonnes comme un expert. Tu sais quoi faire, dans quel ordre, et pourquoi.` : `Il faut 15 sur 20 en moyenne, et 12 au moins partout. Le point à reprendre : <b>${L[bas][0].toLowerCase()}</b>.`}</p><p class="vr-s"><b>Et la main ?</b> ${v} geste${v > 1 ? 's' : ''} sur 15 dans ton carnet d’atelier pour cette compétence. ${v >= 12 ? 'Là, tu peux le dire en regardant les gens dans les yeux.' : 'C’est ce qui te manque pour être vraiment expert, et aucune application ne peut le faire à ta place.'}</p><button class="btn" id="vr">Ouvrir mon carnet d’atelier</button></div>`;
    scrollTo(0, 0);
    if (ok) fxConfetti($('.pa-b-n'), 90);
    fxSound(ok ? 'win' : 'tick');
    $('#vr').onclick = () => go(() => vrHome(back));
    paNote(ok ? 1 : Math.min(0.45, m), true);
  };
  ecran();
}
