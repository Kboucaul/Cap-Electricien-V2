/**
 * Parcours métier : les écrans
 *
 * parcoursHome : les douze compétences. parcoursPage(p) : ma séance, puis le chemin, étape par étape, le long d'un câble
 * qui s'allume à mesure qu'on avance. paAccueil() : la même chose en petit, en haut de l'accueil.
 */
/** Une image par compétence, 120 × 84. */
const PA_IM = {
  secu: () =>
    `${flR(42, 10, 36, 56, 5, '#fff', 'stroke="#7f1d1d" stroke-width="2.5"')}${flR(52, 20, 16, 30, 3, '#232b42')}${flR(53.5, 35, 13, 13, 2, '#c62828')}${flP('M50 58v-9a10 10 0 0 1 20 0v9', 'none', 'stroke="#8b93a3" stroke-width="5"')}${flR(43, 56, 34, 24, 5, '#ffcf1a', 'stroke="#14204a" stroke-width="2.5"')}${flC(60, 66, 3.4, '#14204a')}${flL('M60 67v6', '#14204a', 3)}`,
  ins: () =>
    `${flP('M18 44L60 12l42 32v36H18z', '#fff', 'stroke="#1b3a86" stroke-width="3" stroke-linejoin="round"')}${flC(60, 40, 15, '#ffd84a', 'opacity=".55"')}${flL('M60 22v10', '#1b3a86', 2.6)}${flC(60, 40, 8, '#ffcf1a', 'stroke="#14204a" stroke-width="2"')}${flR(30, 58, 14, 14, 3, '#dfe7fb', 'stroke="#1b3a86" stroke-width="2"')}${flC(34.5, 65, 1.6, '#14204a')}${flC(39.5, 65, 1.6, '#14204a')}${flR(76, 54, 14, 26, 2, '#c98a5e')}`,
  dep: () =>
    `${flR(20, 18, 46, 46, 8, '#fff', 'stroke="#7c2d0c" stroke-width="2.5"')}${flC(43, 41, 14, '#e8edf5', 'stroke="#b6c0d2" stroke-width="2"')}${flC(37, 41, 2.6, '#14204a')}${flC(49, 41, 2.6, '#14204a')}${flP('M52 14l-6 12h7l-4 11l13 -15h-7l4 -8z', '#ffcf1a', 'stroke="#7c2d0c" stroke-width="1.6"')}${flC(78, 44, 20, '#fff', 'opacity=".55"')}${flC(78, 44, 20, 'none', 'stroke="#14204a" stroke-width="5"')}${flL('M92 59l14 15', '#14204a', 7)}`,
  ren: () =>
    `${flR(14, 10, 92, 64, 4, '#e9d3a8', 'stroke="#5b3a17" stroke-width="2.5"')}${[26, 42, 58].map(x => flL(`M${x} 14V70`, '#d9bd86', 3)).join('')}${flP('M64 12h40v60H70q10 -14 2 -26q-12 -14 -8 -34z', '#c67d4e')}${flL('M66 28h38M70 44h34M76 58h28M84 14v14M94 28v16M82 44v14M96 58v14', '#9c5a31', 2)}${flL('M74 74Q70 46 84 36', '#4a3b2c', 5, 'stroke-dasharray="4 2"')}${flL('M82 74Q82 50 94 40', '#6b5a46', 5, 'stroke-dasharray="4 2"')}${flL('M84 36l3 -5M94 40l4 -5', '#d9853f', 3.4)}`,
  tab: () =>
    `${flR(20, 6, 80, 72, 7, '#fff', 'stroke="#0a4a45" stroke-width="2.5"')}${[0, 1].map(j => `${flR(26, 26 + j * 33, 68, 5, 0, '#b9c3d1')}${flR(28, 13 + j * 33, 16, 26, 2.5, '#dff2ef', 'stroke="#0f766e" stroke-width="1.5"')}${flR(33, 20 + j * 33, 7, 11, 1.5, '#0f766e')}${[0, 1, 2, 3].map(i => `${flR(47 + i * 11.4, 13 + j * 33, 9.6, 26, 2, '#eef2f8', 'stroke="#9aa6bb" stroke-width="1"')}${flR(49.6 + i * 11.4, 19 + j * 33, 4.6, 7, 1, i === 2 && j ? '#c62828' : '#1f9d55')}`).join('')}`).join('')}`,
  mes: () =>
    `${flR(34, 4, 52, 76, 9, '#ffcf1a', 'stroke="#14204a" stroke-width="2.5"')}${flR(41, 12, 38, 20, 3, '#cfe3c8', 'stroke="#14204a" stroke-width="1.6"')}${flT(60, 27.5, '231', 14)}${flC(60, 50, 12, '#14204a')}${flL('M60 50l7 -7', '#fff', 3)}${flC(50, 72, 3, '#14204a')}${flC(70, 72, 3, '#c62828')}${flL('M50 74Q30 86 16 60', '#14204a', 3.4)}${flL('M70 74Q96 86 104 54', '#c62828', 3.4)}${flL('M16 60l-2 -14', '#8b93a3', 3)}${flL('M104 54l2 -14', '#8b93a3', 3)}`,
  pla: () =>
    `${flR(16, 12, 80, 60, 3, '#2f3f9e', 'stroke="#1c1650" stroke-width="2.5"')}${[28, 40, 52, 64, 76, 88].map(x => flL(`M${x} 14V70`, '#4a5bc0', 0.8)).join('')}${[24, 36, 48, 60].map(y => flL(`M18 ${y}H94`, '#4a5bc0', 0.8)).join('')}${flL('M26 60V26H56V44H84V60H26M56 44V60', '#fff', 2.4)}${flC(41, 42, 5, 'none', 'stroke="#ffcf1a" stroke-width="2"')}${flL('M37.5 38.5l7 7M44.5 38.5l-7 7', '#ffcf1a', 1.6)}${flP('M104 14l8 8l-34 34l-11 3l3 -11z', '#ffcf1a', 'stroke="#14204a" stroke-width="2"')}${flP('M70 48l-3 11l11 -3z', '#f2dcc0', 'stroke="#14204a" stroke-width="1.6"')}`,
  con: () =>
    `${flR(18, 34, 58, 38, 5, '#fff', 'stroke="#6f2c0a" stroke-width="2.5"')}${[26, 35, 44, 53, 62].map(x => flR(x, 40, 5, 26, 2.5, '#f3d4c2')).join('')}${[30, 46, 62].map(x => flL(`M${x} 28q-5 -6 0 -11t0 -11`, '#e2622a', 3.2)).join('')}${flR(84, 12, 24, 54, 11, '#fff', 'stroke="#6f2c0a" stroke-width="2.5"')}${flL('M91 66v10', '#2457c5', 4)}${flL('M101 66v10', '#c62828', 4)}${flC(96, 38, 4, '#ffcf1a', 'stroke="#6f2c0a" stroke-width="1.6"')}`,
  vdi: () =>
    `${flR(42, 8, 38, 40, 5, '#eaf5fd', 'stroke="#0b3f63" stroke-width="2.5"')}${[0, 1, 2, 3, 4, 5, 6].map(i => flR(46.4 + i * 4.4, 11, 2.6, 13, 0.6, '#d9a72a')).join('')}${flR(53, 38, 16, 14, 2, '#cfe6f5', 'stroke="#0b3f63" stroke-width="2"')}${flP('M46 48h30l-5 14H51z', '#0b3f63')}${flL('M61 62Q61 80 30 78T6 80', '#0277bd', 7)}${[14, 24].map((r, i) => flP(`M${92 - i * 1} ${34 - i * 8}a${r} ${r} 0 0 1 0 ${r * 1.25}`, 'none', 'stroke="#ffcf1a" stroke-width="4" stroke-linecap="round"')).join('')}`,
  mot: () =>
    `${flR(30, 22, 54, 40, 7, '#5f86a8', 'stroke="#14204a" stroke-width="2.5"')}${[38, 47, 56, 65, 74].map(x => flL(`M${x} 27v30`, '#46698a', 3)).join('')}${flR(46, 10, 24, 14, 3, '#c9d6e2', 'stroke="#14204a" stroke-width="2"')}${flR(20, 28, 11, 28, 3, '#46698a', 'stroke="#14204a" stroke-width="2"')}${flR(84, 38, 18, 8, 2, '#dfe5ee', 'stroke="#14204a" stroke-width="2"')}${flL('M38 62v8h-8M76 62v8h8', '#14204a', 4)}${flP('M98 22a15 15 0 0 1 9 14', 'none', 'stroke="#ffcf1a" stroke-width="4" stroke-linecap="round"')}${flP('M110 31l-3 9l-7 -6z', '#ffcf1a')}`,
  nrj: () =>
    `${flC(98, 20, 11, '#ffcf1a', 'stroke="#7a4300" stroke-width="2"')}${flP('M12 44L26 12H70L58 44z', '#2457a8', 'stroke="#14204a" stroke-width="2.5" stroke-linejoin="round"')}${flL('M27 44L40 12M43 44L55 12M19 28H64', '#8fb4ea', 1.8)}${flP('M34 72v-9l8 -3l9 -11h28l12 11l11 3v9z', '#fff', 'stroke="#14204a" stroke-width="2.5" stroke-linejoin="round"')}${flP('M54 59l6 -7h8v7zM71 52h6l7 7H71z', '#a9d3ea')}${flC(50, 73, 7, '#14204a')}${flC(86, 73, 7, '#14204a')}${flP('M22 52l-5 9h5l-3 8l10 -11h-5l3 -6z', '#ffcf1a', 'stroke="#7a4300" stroke-width="1.4"')}`,
  cli: () =>
    `${flR(28, 10, 52, 68, 5, '#fff', 'stroke="#35206a" stroke-width="2.5"')}${flR(42, 5, 24, 11, 4, '#8b93a3', 'stroke="#35206a" stroke-width="2"')}${[26, 35, 44].map(y => flL(`M36 ${y}H${y === 44 ? 56 : 72}`, '#c9bfe6', 3.4)).join('')}${flP('M38 63q6 -10 9 -1t9 -3t8 1', 'none', 'stroke="#2457c5" stroke-width="2.6" stroke-linecap="round"')}${flC(88, 56, 16, '#ffcf1a', 'stroke="#35206a" stroke-width="2.5"')}${flT(88, 62.5, '€', 19)}`
};
const paIm = p => `<svg class="pa-im" viewBox="0 0 120 84" aria-hidden="true">${PA_IM[p]()}</svg>`;
/** L'anneau de progression. de : la part d'avant la séance, pour voir le chemin fait. */
function paAnneau(p, t = 60, de = null) {
  const pc = paPct(p),
    r = 26,
    L = 2 * Math.PI * r;
  return `<span class="pa-an" style="--c:${PAR[p].c};width:${t}px;height:${t}px"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="${r}"/><circle cx="30" cy="30" r="${r}" class="v" style="stroke-dasharray:${L};stroke-dashoffset:${L * (1 - pc)};--de:${L * (1 - (de == null ? pc : de))}"/></svg><b>${Math.round(pc * 100)}<small>%</small></b></span>`;
}
const paEtat = p => {
  const q = paS().p[p],
    n = paNiv(p);
  return !q && !paPct(p)
    ? 'pas commencé'
    : n >= PA_NV.length
      ? 'maîtrisé'
      : `niveau ${PA_NV[n].toLowerCase()}`;
};
const paTuile = p =>
  `<button data-par="${p}" class="pa-t" style="--c:${PAR[p].c}">${paIm(p)}<b>${PAR[p].n}</b><small>${paEtat(p)}</small><i><u style="width:${Math.round(paPct(p) * 100)}%"></u></i></button>`;
const paBind = root =>
  $$('[data-par]', root).forEach(b => (b.onclick = () => go(() => parcoursPage(b.dataset.par))));
/** En vente, la découverte ouvre le premier niveau de chaque parcours, trois étapes. */
const paLibre = (p, i, k) => isPro() || (i === 0 && k < 3);

// ---------- l'accueil ----------
/** Résumé d'une séance à venir : « 6 erreurs à reprendre, 1 rappel, 2 nouveautés ». */
function paAnnonce(p, min) {
  const { L, t } = paCompose(p, min),
    n = ph => L.filter(z => z.ph === ph).reduce((a, z) => a + (z.ids ? z.ids.length : 1), 0),
    e = n(0),
    c = n(1),
    d = n(2);
  return {
    L,
    t,
    x: [
      e ? `${e} erreur${e > 1 ? 's' : ''} à reprendre` : '',
      c ? `${c} rappel${c > 1 ? 's' : ''}` : '',
      d ? `${d} nouveauté${d > 1 ? 's' : ''}` : ''
    ]
      .filter(Boolean)
      .join(', ')
  };
}
function paAccueil() {
  const s = paS(),
    se = s.se,
    cur = se ? se.p : s.cur;
  let h = '';
  if (cur) {
    const P = PAR[cur],
      A = se ? null : paAnnonce(cur, s.min);
    h = `<section class="now-c pa-now" style="--c:${P.c}"><div>${paIm(cur)}</div><small>${se ? 'Ta séance t’attend' : 'Ma séance du jour'}</small><h2>${esc(P.n)}</h2><p>${se ? `Étape ${se.i + 1} sur ${se.L.length} : ${esc(paTitre(se.L[Math.min(se.i, se.L.length - 1)]))}` : `${A.x}. Environ ${A.t} min.`}</p><button class="btn main" id="pago">${ic('play')} ${se ? 'Reprendre' : 'Commencer'}</button><button class="now-r" id="pavo">voir tout le parcours</button></section>`;
  }
  return `${h}<section class="pa-ac"><h2 class="sec">${cur ? 'Ou développer autre chose' : 'Aujourd’hui, je veux développer…'}</h2><div class="pa-gr">${PA_IDS.map(paTuile).join('')}</div></section>`;
}
function paAccueilBind() {
  paBind(app);
  const s = paS();
  if ($('#pago')) $('#pago').onclick = () => (s.se ? go(paRang) : paSeance(s.cur));
  if ($('#pavo')) $('#pavo').onclick = () => go(() => parcoursPage(s.se ? s.se.p : s.cur));
}

// ---------- tous les parcours ----------
function parcoursHome(back = home) {
  paFerme();
  const s = paS(),
    tot = PA_IDS.reduce((a, p) => a + paTout(p).length, 0),
    fait = PA_IDS.reduce((a, p) => a + paTout(p).filter(([c, i]) => paAcq(p, c, i)).length, 0);
  app.innerHTML = `<div class="wrap pa-h"><button class="back" id="bk">${ic('back')} Retour</button><header class="ht"><h1>Mes parcours</h1><p>Douze compétences, huit niveaux chacune, et des cas de plus en plus tordus. Choisis ce que tu veux développer : la séance s’occupe du reste.</p></header>
 ${s.se ? `<button class="btn y rn-go" id="rep">${ic('play')} Reprendre : ${esc(PAR[s.se.p].n)}</button>` : ''}
 <div class="pa-gg">${PA_IDS.map(p => `<button data-par="${p}" class="pa-tt" style="--c:${PAR[p].c}"><span>${paIm(p)}</span><b>${PAR[p].n}</b><small>${esc(PAR[p].d)}</small><em>${paBarres(p)}${paEtat(p)}</em></button>`).join('')}</div>
 <p class="pa-tot"><b>${fait}</b> étapes franchies sur ${tot}</p><div class="acts"><button class="btn" id="hvr">${ic('gest')} Mon carnet d’atelier</button><button class="btn" id="htp">${ic('sand')} Labo théorique</button></div></div>`;
  $('#bk').onclick = () => go(back);
  $('#hvr').onclick = () => go(() => vrHome(() => parcoursHome(back)));
  $('#htp').onclick = () => go(() => tpHome(() => parcoursHome(back)));
  if ($('#rep')) $('#rep').onclick = () => go(paRang);
  paBind(app);
}
/** De petits segments : un par niveau. */
const paBarres = p =>
  `<span class="pa-5">${PA_NV.map((_, i) => `<i><u style="width:${Math.round(paPctNiv(p, i) * 100)}%"></u></i>`).join('')}</span>`;

// ---------- un parcours ----------
const PA_OND = [0, 26, 40, 26, 0, -14, 0]; // le câble ondule
/** Les labos d'un niveau, en une ligne. */
const PA_LAB = new Set([
  'mm',
  'bx',
  'bd',
  'cb',
  'l3',
  'ap',
  'cs',
  'ta',
  'nx',
  'rf',
  'rn',
  'xe',
  'rj',
  'dv',
  'so',
  'ge'
]);
const paLabos = (p, i) => {
  const E = PAR[p].niv[i].e,
    t = E.find(c => c.startsWith('tp:')),
    L = E.filter(c => PA_LAB.has(paCode(c)[0])),
    n = L.filter(paFait).length;
  const C = E.filter(c => c.startsWith('ce:')),
    k = C.filter(paFait).length,
    b = (ok, i, x) => `<span class="${ok ? 'ok' : ''}">${ic(ok ? 'check' : i)} ${x}</span>`;
  return `<p class="pa-lb">${t ? b(paFait(t), 'sand', 'Labo théorique') : ''}${L.length ? b(n === L.length, 'gest', `Labos pratiques ${n}/${L.length}`) : ''}${C.length ? b(k === C.length, 'exam', `Cas d’école ${k}/${C.length}`) : ''}</p>`;
};
function parcoursPage(p, back = null) {
  paFerme();
  const P = PAR[p],
    s = paS(),
    q = s.p[p],
    nv = paNiv(p),
    E = paErr(p),
    ouvert = Math.min(nv, PA_NV.length - 1),
    neuf = !q || (!q.vu && !paPct(p)),
    nx = (paSuite(p)[0] || [])[0],
    se = s.se && s.se.p === p ? s.se : null;
  const seance = () => {
    if (se)
      return `<section class="pa-ms"><h2>Ta séance t’attend</h2><p>Étape ${se.i + 1} sur ${se.L.length} : ${esc(paTitre(se.L[Math.min(se.i, se.L.length - 1)]))}</p><button class="btn y rn-go" id="go">${ic('play')} Reprendre</button><button class="pa-lk" id="nou">En composer une autre</button></section>`;
    if (neuf)
      return `<section class="pa-ms"><h2>Par où commencer ?</h2><p>Dix questions suffisent pour savoir ce que tu sais déjà. Ou pars de zéro, c’est très bien aussi.</p><button class="btn y rn-go" id="tst">Faire le point, 3 minutes</button><button class="btn" id="zer">Partir de zéro</button></section>`;
    const A = paAnnonce(p, s.min),
      T = [0, 1, 2].map(ph => A.L.filter(z => z.ph === ph));
    return `<section class="pa-ms"><header><h2>Ma séance</h2><div class="pa-du" role="group" aria-label="Durée">${[10, 20, 40].map(m => `<button data-min="${m}" aria-pressed="${s.min === m}">${m} min</button>`).join('')}</div></header><ol>${T.map(
      (L, ph) =>
        `<li class="${L.length ? '' : 'v'}" style="--f:${PA_PH[ph][1]}">${ic(PA_PH[ph][2])}<div><b>${PA_PH[ph][0]}</b><small>${L.length ? L.map(z => esc(paTitre(z))).join(' · ') : ph === 0 ? 'aucune erreur en attente' : ph === 1 ? 'rien à revoir aujourd’hui' : 'tout est découvert'}</small></div></li>`
    ).join(
      ''
    )}</ol><button class="btn y rn-go" id="go">${ic('play')} Commencer, ${A.t} min</button></section>`;
  };
  const chemin = (N, i) => {
    let deja = true;
    return `<ol class="pa-ch">${N.e
      .map((c, k) => {
        const [g, r] = paCode(c),
          K = PA_K[g],
          acq = paAcq(p, c, i),
          rate = paRate(c),
          sc = paScore(c),
          ici = c === nx,
          x0 = PA_OND[k % PA_OND.length],
          x1 = PA_OND[(k + 1) % PA_OND.length],
          lib = paLibre(p, i, k);
        deja = deja && acq;
        return `<li class="${acq ? 'ok' : ''}${rate ? ' ko' : ''}${ici ? ' ici' : ''}${g === 'ex' || g === 'gf' ? ' ex' : ''}" style="--x:${x0}px">${k < N.e.length - 1 ? `<svg class="w" viewBox="0 0 140 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${50 + x0} 0C${50 + x0} 50 ${50 + x1} 50 ${50 + x1} 100" class="g"/><path d="M${50 + x0} 0C${50 + x0} 50 ${50 + x1} 50 ${50 + x1} 100" class="f"/></svg>` : ''}<button data-c="${esc(c)}" data-n="${i}" data-k="${k}"><span class="n">${lib ? ic(K.i) : ic('lock')}${acq && !rate ? '<u>✓</u>' : rate ? '<u>!</u>' : ''}</span><span class="t"><small>${g === 'ex' ? 'passage de niveau' : `${K.n.toLowerCase()}, ${K.m} min`}</small><b>${esc(K.t(r))}</b>${sc && !K.p && g !== 'ex' && g !== 'gf' ? starsH(paEt(sc)) : ''}</span></button></li>`;
      })
      .join('')}</ol>`;
  };
  app.innerHTML = `<div class="wrap pa-p" style="--c:${P.c}"><button class="back" id="bk">${ic('back')} Mes parcours</button>
 <header class="pa-he"><div><h1>${esc(P.n)}</h1><p>${esc(P.d)}</p>${paBarres(p)}<small>${paEtat(p)}${E.q.length + E.e.length ? `, ${E.q.length + E.e.length} à reprendre` : ''}</small></div>${paIm(p)}</header>
 ${seance()}
 <div class="pa-nv">${P.niv
   .map(
     (N, i) =>
       `<details${i === ouvert ? ' open' : ''} class="${q && q.nv > i ? 'fait' : ''}"><summary><span class="pa-num">${q && q.nv > i ? '✓' : i + 1}</span><span><small>${PA_NV[i]}</small><b>${esc(N.t)}</b></span><em>${Math.round(paPctNiv(p, i) * 100)} %</em></summary><p class="pa-sa">${esc(N.s)}</p>${paLabos(p, i)}${chemin(N, i)}${i < 5 ? vrCarte(p, i) : ''}</details>`
   )
   .join('')}</div></div>`;
  scrollTo(0, 0);
  $('#bk').onclick = () => go(back || (() => parcoursHome()));
  const part = f => (isPro() ? f() : go(() => proScreen(() => parcoursPage(p), 'les parcours guidés')));
  if ($('#go'))
    $('#go').onclick = () => {
      s.cur = p;
      part(() => (se ? go(paRang) : paSeance(p)));
    };
  if ($('#nou'))
    $('#nou').onclick = () => {
      s.se = null;
      save();
      parcoursPage(p, back);
    };
  if ($('#tst')) $('#tst').onclick = () => part(() => go(() => paTest(p)));
  if ($('#zer'))
    $('#zer').onclick = () =>
      part(() => {
        paP(p).vu = Date.now();
        paSeance(p);
      });
  $$('[data-min]').forEach(
    b =>
      (b.onclick = () => {
        s.min = +b.dataset.min;
        save();
        const y = scrollY;
        parcoursPage(p, back);
        scrollTo(0, y);
      })
  );
  vrBind();
  $$('.pa-ch [data-c]').forEach(
    b =>
      (b.onclick = () =>
        paLibre(p, +b.dataset.n, +b.dataset.k)
          ? paFiche(p, b.dataset.c, back)
          : go(() => proScreen(() => parcoursPage(p, back), 'les parcours guidés')))
  );
}
/** La fiche d'une étape, qui monte du bas. */
function paFiche(p, c, back) {
  const [g, r] = paCode(c),
    K = PA_K[g],
    q = paS().e[c],
    sc = paScore(c),
    d = document.createElement('div');
  d.className = 'pa-fi';
  d.innerHTML = `<div role="dialog" aria-modal="true" style="--c:${PAR[p].c}"><span class="pa-g">${ic(K.i)} ${K.n}<i>${K.m} min</i></span><h2>${esc(K.t(r))}</h2><p>${esc(K.s ? K.s(r) : '')}</p>${sc && !K.p && g !== 'ex' && g !== 'gf' ? `<p class="pa-av">Ta meilleure note : ${starsH(paEt(sc))}${q && q.l < sc ? ` La dernière : ${starsH(paEt(q.l))}` : ''}</p>` : ''}<button class="btn y rn-go" id="fgo">${ic('play')} ${paFait(c) ? 'Refaire' : 'Commencer'}</button><button class="btn" id="fno">Fermer</button></div>`;
  document.body.append(d);
  const ferme = () => d.remove();
  d.onclick = e => e.target === d && ferme();
  $('#fno', d).onclick = ferme;
  $('#fgo', d).onclick = () => {
    ferme();
    const n0 = paP(p).nv;
    paS().cur = p;
    paP(p).vu = Date.now();
    save();
    paOuvre(c, n => {
      parcoursPage(p, back);
      const b = $$('.pa-ch [data-c]').find(x => x.dataset.c === c);
      if (b) {
        b.closest('details').open = true;
        b.scrollIntoView({ block: 'center' });
        if (n != null) b.parentNode.classList.add('flash');
      }
      if (paP(p).nv > n0) toast(`Niveau ${PA_NV[paP(p).nv - 1].toLowerCase()} validé`);
    });
  };
  $('#fgo', d).focus({ preventScroll: true });
}

/** Contrôle : chaque code d'étape existe et sait dire son titre. */
function paVerif() {
  const E = [];
  for (const p of PA_IDS)
    for (const [i, N] of PAR[p].niv.entries())
      for (const c of N.e) {
        const [g, r] = paCode(c);
        try {
          const t = PA_K[g].t(r);
          if (!t || /undefined/.test(t + (PA_K[g].s ? PA_K[g].s(r) : '')))
            E.push(`${p}/${i} ${c} : titre vide`);
          paScore(c);
          if (g === 'rf' && !RF_PN[r.split('/')[1]]) E.push(c);
          if (g === 'so' && !['alea'].includes(r.split('/')[0]) && !FAULTS.some(f => f.k === r.split('/')[0]))
            E.push(c);
        } catch (e) {
          E.push(`${p}/${i} ${c} : ${e.message}`);
        }
      }
  for (const p of PA_IDS)
    if (!VR[p] || VR[p].length !== 5 || VR[p].some(L => L.length !== 3))
      E.push(`${p} : carnet d'atelier incomplet`);
  E.push(...tpVerif(), ...ceVerif());
  for (const p of PA_IDS)
    for (let n = 1; n <= PA_NV.length; n++)
      if (paQNiv(p, n, 10).length < 10) E.push(`${p} : épreuve du niveau ${n} incomplète`);
  // toutes les images se dessinent, sans valeur manquante
  bacDefsOn();
  const A = [
    ...Object.values(JO).flatMap(d => [d.art, ...d.L.map(l => l[2])]),
    ...RF.flatMap(d => d.rel.map(r => r[2])),
    ...RN_D.map(d => d[1]),
    ...RN_P.map(d => d.art).filter(Boolean),
    ...Object.values(PQI)
      .flat()
      .map(q => q.art)
      .filter(Boolean)
  ];
  for (const a of A)
    try {
      if (/NaN|undefined/.test(boArt(a, { lieu: 'maison', dec: 'jour' })))
        E.push('image ' + JSON.stringify(a));
    } catch (e) {
      E.push(`image ${JSON.stringify(a)} : ${e.message}`);
    }
  return E;
}
