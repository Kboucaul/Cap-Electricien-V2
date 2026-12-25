/**
 * Parcours métier : la séance guidée
 *
 * paSeance(parcours) compose trois temps : reprendre ses erreurs, consolider ce qui s'efface, découvrir la suite.
 * La séance vit dans S.par.se = { p, L: [{ ph: 0 erreurs · 1 consolider · 2 découvrir, c: code } ou { ph, ids: questions }], i, r: notes, t0, der: ce qui vient d'être fait } :
 * on peut quitter à tout moment et reprendre au même endroit.
 */
const PA_PH = [
  ['Reprendre tes erreurs', '#c2352b', 'err', 'Ce que tu as raté, une bonne fois pour toutes.'],
  ['Consolider', '#2457c5', 'shield', 'Ce que tu sais déjà, juste avant de l’oublier.'],
  ['Découvrir', '#1f7a43', 'star', 'La suite du parcours.']
];
const paMin = c => PA_K[paCode(c)[0]].m;
/** Toutes les étapes d'un parcours, sans doublon : [code, niveau]. */
const paTout = p => {
  const vu = new Set();
  return PAR[p].niv.flatMap((N, i) => N.e.filter(c => !vu.has(c) && vu.add(c)).map(c => [c, i]));
};
/** Une étape est acquise si elle est faite, ou si son niveau est validé par l'épreuve. */
const paEx = c => c.startsWith('ex:') || c.startsWith('gf:');
const paAcq = (p, c, i) => (c.startsWith('gf:') ? paFait(c) : paNvOk(p) > i || (!paEx(c) && paFait(c)));
/** Niveau en cours, à partir de 0 ; PA_NV.length quand tout est validé. */
function paNiv(p) {
  const nv = paNvOk(p);
  for (let i = nv; i < PA_NV.length; i++) if (PAR[p].niv[i].e.some(c => !paAcq(p, c, i))) return i;
  return PA_NV.length;
}
const paPct = p => {
  const L = paTout(p);
  return L.filter(([c, i]) => paAcq(p, c, i)).length / L.length;
};
const paPctNiv = (p, i) => {
  const L = PAR[p].niv[i].e;
  return L.filter(c => paAcq(p, c, i)).length / L.length;
};
/** Les prochaines étapes à découvrir. */
const paSuite = p => paTout(p).filter(([c, i]) => !paAcq(p, c, i) && !paRate(c));
/** Ce qui a été raté dans ce parcours : questions et étapes. */
function paErr(p) {
  return {
    q: paPool(p)
      .map(z => z.e)
      .filter(paErreur)
      .sort((a, b) => S.items[b.id].n - S.items[b.id].ok - (S.items[a.id].n - S.items[a.id].ok)),
    e: paTout(p)
      .map(z => z[0])
      .filter(paRate)
      .sort((a, b) => paS().e[a].d - paS().e[b].d)
  };
}
function paRev(p) {
  return {
    q: paPool(p)
      .map(z => z.e)
      .filter(e => paVieux(e) && !paErreur(e))
      .sort((a, b) => S.items[a.id].t - S.items[b.id].t),
    e: paTout(p)
      .map(z => z[0])
      .filter(c => !paEx(c) && paDue(c))
      .sort((a, b) => paS().e[a].d - paS().e[b].d)
  };
}
/** Compose une séance d'environ min minutes. */
function paCompose(p, min) {
  const L = [],
    E = paErr(p),
    V = paRev(p),
    n = min < 15 ? 5 : 8;
  let t = 0;
  const pose = (ph, x, m) => (L.push({ ph, ...x }), (t += m));
  if (E.q.length) pose(0, { ids: E.q.slice(0, n).map(e => e.id) }, Math.min(n, E.q.length) * 0.6);
  // une étape ratée à refaire, deux si l'on a du temps
  for (const c of E.e.slice(0, min >= 40 ? 2 : 1))
    if (t + paMin(c) <= min * 0.6 || !L.length) pose(0, { c }, paMin(c));
  if (V.q.length >= 3) pose(1, { ids: V.q.slice(0, n).map(e => e.id) }, Math.min(n, V.q.length) * 0.5);
  const dv = V.e.find(c => t + paMin(c) <= min * 0.75);
  if (dv) pose(1, { c: dv }, paMin(dv));
  // toujours du nouveau : au moins une étape, puis tant qu'il reste du temps.
  // Une séance courte ne s'ouvre pas sur un chantier de vingt minutes : on prend d'abord ce qui tient dedans.
  const N = paSuite(p).map(z => z[0]),
    ds = N.slice(0, 5).find(c => paMin(c) <= Math.max(5, min - t + 3) && !paEx(c)) || N[0];
  if (ds) pose(2, { c: ds }, paMin(ds));
  for (const c of N) {
    if (c === ds) continue;
    if (t + paMin(c) > min + 2 || L.length > 11) break;
    pose(2, { c }, paMin(c));
  }
  // tout est fait : on entretient
  if (!L.length) {
    const q = shuf(paPool(p).filter(z => z.nv >= 3)).slice(0, 10);
    pose(1, { ids: q.map(z => z.e.id) }, 6);
    const c = pick(paTout(p).filter(([z]) => !PA_K[paCode(z)[0]].p && !paEx(z)))[0];
    pose(1, { c }, paMin(c));
  }
  return { L, t: Math.round(t) };
}
function paSeance(p, min = paS().min || 20) {
  const s = paS(),
    { L, t } = paCompose(p, min);
  s.cur = p;
  s.min = min;
  s.se = { p, L, i: 0, r: [], t0: Date.now(), m: t, der: null, nv: paP(p).nv, pc: paPct(p) };
  paP(p).vu = Date.now();
  save();
  go(paRang);
}
const paTitre = z =>
  z.c
    ? PA_K[paCode(z.c)[0]].t(paCode(z.c)[1])
    : z.ph === 0
      ? `${z.ids.length} question${z.ids.length > 1 ? 's' : ''} que tu avais ratée${z.ids.length > 1 ? 's' : ''}`
      : `${z.ids.length} questions à ne pas oublier`;
const paGenre = z =>
  z.c ? PA_K[paCode(z.c)[0]] : { n: 'Exercices', i: 'bolt', m: Math.ceil(z.ids.length * 0.6) };
const paItem = id => {
  if (id.startsWith('ce:')) {
    const [, r, i] = id.split(':');
    return ceItem(ceGet(r), +i, true);
  }
  const L = [...ALL, ...XPALL, ...Object.values(PQI).flat()];
  const e = L.find(x => x.id === id);
  if (e) return e;
  for (const f of Object.keys((paBo('mur'), PA_BO))) {
    const q = PA_BO[f].find(x => x.id === id);
    if (q) return q;
  }
  return null;
};

/** L'écran entre deux activités : ce qu'on vient de faire, ce qui vient. */
function paRang() {
  const s = paS().se;
  if (!s) return parcoursHome();
  if (s.i >= s.L.length) return paFinSeance();
  const P = PAR[s.p],
    z = s.L[s.i],
    K = paGenre(z),
    F = PA_PH[z.ph],
    neuf = !s.i || s.L[s.i - 1].ph !== z.ph,
    d = s.der,
    [k, r] = z.c ? paCode(z.c) : ['', ''],
    reste = s.L.slice(s.i).reduce((a, x) => a + (x.c ? paMin(x.c) : x.ids.length * 0.6), 0),
    q = z.c ? paS().e[z.c] : null;
  app.innerHTML = `<div class="pa-se" style="--c:${P.c};--f:${F[1]}"><header><button class="dx-x" id="bx" aria-label="Quitter la séance">${ic('x')}</button><ol aria-label="Étape ${s.i + 1} sur ${s.L.length}">${s.L.map((x, i) => `<li class="${i < s.i ? 'ok' : i === s.i ? 'on' : ''}" style="--f:${PA_PH[x.ph][1]}"></li>`).join('')}</ol><small>${Math.max(1, Math.round(reste))} min</small></header>
 ${d ? `<p class="pa-der ${d.n == null ? '' : d.n >= 0.6 ? 'ok' : 'ko'}">${d.n == null ? `Passé : ${esc(d.t)}` : `${starsH(paEt(d.n))}<span>${esc(d.t)}</span>${d.n < 0.6 ? '<em>ça reviendra</em>' : ''}`}</p>` : ''}
 <section class="pa-ph${neuf ? ' neuf' : ''}">${ic(F[2])}<div><b>${F[0]}</b><small>${F[3]}</small></div></section>
 <article class="pa-ca"><span class="pa-g">${ic(K.i)} ${K.n}<i>${K.m} min</i></span><h1>${esc(paTitre(z))}</h1><p>${
   z.c
     ? esc(PA_K[k].s ? PA_K[k].s(r) : '')
     : z.ph === 0
       ? 'Prends ton temps. L’explication revient après chaque réponse.'
       : 'Des questions que tu as déjà réussies. Vérifions qu’elles tiennent.'
 }</p>${z.ph === 0 && q ? `<p class="pa-av">La dernière fois : ${starsH(paEt(q.l))}</p>` : ''}<button class="btn y rn-go" id="go">${ic('play')} ${s.i ? 'C’est parti' : 'Commencer'}</button></article>
 <div class="pa-sk"><button id="sk">${z.c && PA_K[k].p ? 'Je connais déjà' : 'Passer cette étape'}</button>${d && d.n != null && d.n < 0.6 && d.c ? '<button id="re">Refaire la précédente</button>' : ''}</div></div>`;
  scrollTo(0, 0);
  $('#bx').onclick = () => go(() => parcoursPage(s.p));
  $('#go').onclick = () => paLance(z);
  $('#sk').onclick = () => {
    if (z.c && PA_K[k].p) paRange(z.c, 1); // « je connais » : on ne le reproposera pas
    paAvance(z, null);
  };
  if ($('#re'))
    $('#re').onclick = () => {
      s.i--;
      s.r.pop();
      s.der = null;
      save();
      paLance(s.L[s.i]);
    };
}
function paLance(z) {
  const s = paS().se;
  if (z.c) return paOuvre(z.c, n => (n == null ? paPasFini(z) : paAvance(z, n)));
  // une série de questions déjà rencontrées
  const L = z.ids.map(paItem).filter(Boolean);
  if (!L.length) return paAvance(z, null);
  paFerme();
  let fait = false;
  const back = () => {
    if (fait) return;
    fait = true;
    const n = PA ? PA.n : null;
    paFerme();
    go(() => (n == null ? paPasFini(z) : paAvance(z, n)));
  };
  PA = { code: '', n: null, back, verrou: false };
  document.body.classList.add('pa-on');
  go(() => paSerie(shuf(L), z.ph ? 'Consolider' : 'Reprendre mes erreurs', back, { p: s.p }));
}
/** Sorti avant la fin : on y retourne, on passe, ou on s'arrête. */
function paPasFini(z) {
  const p = z.c && PA_K[paCode(z.c)[0]].p;
  app.innerHTML = `<div class="wrap pa-b"><h2>Pas encore fini</h2><p>${esc(paTitre(z))}</p><button class="btn y rn-go" id="a1">Y retourner</button><button class="btn" id="a2">${p ? 'J’ai compris, continuer' : 'Passer à la suite'}</button><button class="btn ghost" id="a3">M’arrêter là</button><p class="muted">Ta séance reste en place : tu la reprendras où tu veux.</p></div>`;
  $('#a1').onclick = () => paLance(z);
  $('#a2').onclick = () => {
    if (p) paRange(z.c, 1);
    paAvance(z, p ? 1 : null);
  };
  $('#a3').onclick = () => go(() => parcoursPage(paS().se ? paS().se.p : paS().cur));
}
function paAvance(z, n) {
  const s = paS().se;
  if (!s) return go(parcoursHome);
  s.r[s.i] = n;
  s.der = { t: paTitre(z), n, c: z.c || '' };
  s.i++;
  save();
  go(paRang);
}
function paFinSeance() {
  const S1 = paS(),
    s = S1.se,
    P = PAR[s.p],
    fait = s.r.filter(n => n != null).length,
    bons = s.L.map((z, i) => [z, s.r[i]]),
    neufs = bons.filter(([z, n]) => z.ph === 2 && n != null && n >= 0.5),
    rat = bons.filter(([, n]) => n != null && n < 0.6),
    err = s.L.filter(z => z.ph === 0 && z.ids).flatMap(z => z.ids),
    ratt = err.filter(id => S.items[id] && S.items[id].b >= 1).length,
    av = paPct(s.p),
    nv = paNiv(s.p),
    min = Math.max(1, Math.round((Date.now() - s.t0) / 60000));
  if (fait) {
    S1.hi.unshift({ d: today(), p: s.p, n: fait, m: Math.min(min, 180) });
    S1.hi.length = Math.min(S1.hi.length, 60);
  }
  const p = s.p,
    pc = s.pc;
  S1.se = null;
  save();
  const suite = paSuite(p)[0];
  app.innerHTML = `<div class="wrap pa-b pa-fs" style="--c:${P.c}"><h2>${!fait ? 'Séance passée' : rat.length === 0 ? 'Séance pleine' : 'Bonne séance'}</h2>${paAnneau(p, 118, pc)}<p>${esc(P.n)}${nv < 5 ? `, niveau ${PA_NV[nv].toLowerCase()}` : ', parcours terminé'}</p>
 <ul class="pa-re">${neufs.length ? `<li><b>${neufs.length}</b>nouvelle${neufs.length > 1 ? 's' : ''} étape${neufs.length > 1 ? 's' : ''}</li>` : ''}${err.length ? `<li><b>${ratt}</b>erreur${ratt > 1 ? 's' : ''} rattrapée${ratt > 1 ? 's' : ''} sur ${err.length}</li>` : ''}${av > pc ? `<li><b>+${Math.max(1, Math.round((av - pc) * 100))} %</b>du parcours</li>` : ''}</ul>
 ${paP(p).nv > s.nv ? `<p class="pa-nvo">Niveau ${PA_NV[paP(p).nv - 1].toLowerCase()} validé</p>` : ''}${rat.length ? `<h3>Ça reviendra</h3><ul class="pa-li">${rat.map(([z]) => `<li>${esc(paTitre(z))}</li>`).join('')}</ul>` : ''}${suite ? `<h3>La prochaine fois</h3><ul class="pa-li"><li>${esc(PA_K[paCode(suite[0])[0]].t(paCode(suite[0])[1]))}</li></ul>` : ''}
 <button class="btn y rn-go" id="a1">Terminé</button><button class="btn" id="a2">Encore une séance</button></div>`;
  scrollTo(0, 0);
  if (fait) {
    fxConfetti($('.pa-an'), 60);
    fxSound('win');
  }
  $('#a1').onclick = () => go(() => parcoursPage(p));
  $('#a2').onclick = () => paSeance(p);
}

// ---------- faire le point ----------
/** Dix questions, deux par niveau : on commence là où ça se corse. */
function paTest(p) {
  const L = [1, 2, 3, 4, 5].flatMap(n => paQNiv(p, n, 2).map(e => ({ e, n })));
  paFerme();
  const back = () => go(() => parcoursPage(p));
  PA = { code: '', n: null, back: () => (paFerme(), back()), verrou: true };
  document.body.classList.add('pa-on');
  play(
    L.map(z => z.e),
    {
      title: 'Faire le point',
      c: PAR[p].c,
      back: PA.back,
      onEnd: res => {
        const N = [1, 2, 3, 4, 5].map(n => L.reduce((a, z, i) => a + (z.n === n && res[i] ? 1 : 0), 0));
        let nv = 0;
        while (nv < 4 && N[nv] === 2) nv++;
        paFerme();
        const q = paP(p);
        q.dep = Math.max(q.nv, nv);
        q.test = today();
        save();
        app.innerHTML = `<div class="wrap pa-b" style="--c:${PAR[p].c}"><h2>${nv ? `Tu peux partir du niveau ${PA_NV[nv].toLowerCase()}` : 'On part du début, et c’est très bien'}</h2><div class="pa-tr">${N.map((x, i) => `<i class="${x === 2 ? 'ok' : x ? 'on' : 'ko'}">${i + 1}</i>`).join('')}</div><p>${res.filter(Boolean).length} bonnes réponses sur ${L.length}. ${nv ? `Les niveaux d’avant restent ouverts : tu peux y revenir quand tu veux.` : 'Les bases solides font les bons électriciens.'}</p><button class="btn y rn-go" id="a1">Commencer ma séance</button>${nv ? '<button class="btn" id="a2">Reprendre quand même au début</button>' : ''}</div>`;
        scrollTo(0, 0);
        const part = n => {
          if (n > q.nv) q.nv = n;
          save();
          paSeance(p);
        };
        $('#a1').onclick = () => part(nv);
        if ($('#a2')) $('#a2').onclick = () => part(0);
      }
    }
  );
}
