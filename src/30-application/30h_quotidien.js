/**
 * Page du jour, examen blanc, fiches mémo
 *
 * Répétition espacée, examen blanc chronométré noté sur 20, cartes recto-verso.
 */

/** 11 exercices : surtout le cours du moment (nouveautés et points faibles), plus deux rappels des cours passés. */
function daily() {
  const [c, apres] = coursActuel(),
    m = c || MODS[0],
    bon = e => e.k !== 'cw',
    faible = L =>
      shuf(L.filter(e => S.items[e.id] && S.items[e.id].b < 2 && bon(e))).sort(
        (a, b) => S.items[a.id].b - S.items[b.id].b
      ),
    ici = faible(m.ex).slice(0, 4),
    autres = ALL.filter(e => e.m !== m),
    due = shuf(
      autres.filter(
        e =>
          S.items[e.id] &&
          S.items[e.id].b >= 2 &&
          S.items[e.id].b < 5 &&
          Date.now() - S.items[e.id].t > [0, 0, 2, 5, 12, 30][S.items[e.id].b] * 864e5 &&
          bon(e)
      )
    ),
    // un point faible ailleurs, un rappel : pour ne pas oublier les cours d'avant
    rappel = [...faible(autres.filter(e => coursNum(e.m) < coursNum(m))).slice(0, 1), ...due].slice(0, 2),
    N = 10 - ici.length - rappel.length,
    neuf = shuf(m.ex.filter(e => !S.items[e.id] && bon(e))).slice(0, N),
    // cours presque épuisé : le reste de ses points faibles, puis le début du cours suivant
    plus = [
      ...faible(m.ex).slice(4),
      ...shuf(apres ? apres.ex.filter(e => !S.items[e.id] && bon(e)) : []),
      ...shuf(m.ex.filter(bon))
    ].filter(e => !neuf.includes(e) && !ici.includes(e)),
    items = shuf([...ici, ...rappel, ...neuf, ...[...new Set(plus)].slice(0, N - neuf.length)]);
  items.push(...genItems(allGens(m).length ? allGens(m) : ['ohm', 'pui'], 1));
  play(items, {
    onDone: () => {
      dayS().page = 1;
      save();
    },
    title: 'Page du jour',
    c: '#f4b400',
    back: home,
    showMod: true
  });
}
function examIntro() {
  app.innerHTML = `<div class="wrap player"><button class="back" id="bk">${ic('back')} Examen</button><div class="card" style="--c:#1d2b4f"><div class="kind">${ic('exam')} Examen blanc</div><h2 style="font-size:36px;margin:8px 0">20 questions, 30 minutes</h2><p>Questions tirées de tout le programme pro (et un peu de PSE) : QCM, vrai/faux, textes à trous, calculs, erreurs à trouver. À la fin, tu obtiens une note sur 20 et le détail par module pour savoir quoi retravailler.</p>${
    S.exams.length
      ? `<p style="font-weight:800">Tes derniers examens : ${S.exams
          .slice(-5)
          .map(e => `${String(e.s).replace('.', ',')}/20`)
          .join(' · ')}</p>`
      : ''
  }<div class="acts"><button class="btn y" id="go">${ic('clock')} Lancer le chrono</button></div></div></div>`;
  $('#bk').onclick = () => go(home);
  $('#go').onclick = () => go(exam);
}
function exam() {
  const pro = MODS.filter(m => !['general', 'maths'].includes(m.id));
  const pool = shuf(pro.flatMap(m => m.ex.filter(e => ['qcm', 'vf', 'trou', 'err'].includes(e.k))));
  const used = {},
    items = [];
  for (const e of pool) {
    if (items.length >= 16) break;
    if ((used[e.m.id] || 0) >= 2) continue;
    used[e.m.id] = (used[e.m.id] || 0) + 1;
    items.push(e);
  }
  const g = genItems(
    ['ohm', 'courantP', 'energie', 'chute', 'tri', 'calibreDj', 'isolR', 'nbId', 'prisesCircuit', 'vitesse'],
    4
  );
  g.forEach(x => (x.m = { t: 'Calcul', id: 'calc' }));
  const all = shuf([...items, ...g]);
  play(all, {
    title: 'Examen blanc',
    c: '#1d2b4f',
    timer: 30 * 60,
    showMod: true,
    onEnd: res => {
      const ok = res.filter(Boolean).length,
        note = Math.round((ok / all.length) * 20 * 10) / 10;
      S.exams.push({ d: today(), s: note });
      save();
      const byM = {};
      all.forEach((e, k) => {
        const t = e.m ? e.m.t : 'Calcul';
        (byM[t] || (byM[t] = [0, 0]))[1]++;
        if (res[k]) byM[t][0]++;
      });
      app.innerHTML = `<div class="wrap player" style="--c:#1d2b4f"><div class="card res"><h2>${note >= 14 ? 'Très solide !' : note >= 10 ? 'Admis, continue !' : 'Encore un effort'}</h2><div class="big">${String(note).replace('.', ',')}/20</div><p style="font-weight:700">${ok} bonnes réponses sur ${all.length}</p></div>
  <h3 class="sec">Détail par module</h3><div class="note"><div class="scroll"><table><thead><tr><th>Module</th><th>Réussite</th></tr></thead><tbody>${Object.entries(
    byM
  )
    .sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])
    .map(
      ([t, [a, b]]) =>
        `<tr><td>${esc(t)}</td><td style="color:${a / b < 0.5 ? 'var(--ko)' : 'var(--ok)'};font-weight:800">${a}/${b}</td></tr>`
    )
    .join('')}</tbody></table></div></div>
  <div class="acts"><button class="btn" id="re">Nouvel examen</button><button class="btn y" id="fin">Accueil</button></div></div>`;
      $('#re').onclick = () => go(examIntro);
      $('#fin').onclick = () => go(home);
    }
  });
}
function flashView(m, back = home) {
  const deck = (m ? [m] : MODS).flatMap(mm =>
    (mm.gloss || []).map(([a, b]) => ({ key: mm.id + '|' + a, a, b, m: mm }))
  );
  const now = Date.now();
  const due = deck.filter(c => S.cards[c.key] && S.cards[c.key].due <= now),
    nw = deck.filter(c => !S.cards[c.key]);
  let q2 = shuf([...shuf(due), ...shuf(nw).slice(0, Math.max(5, 15 - due.length))]).slice(0, 20);
  if (!q2.length) q2 = shuf(deck).slice(0, 10);
  let i = 0,
    okc = 0;
  const show = () => {
    if (i >= q2.length) {
      app.innerHTML = `<div class="wrap player"><div class="card res" style="--c:#2457c5"><h2>Paquet terminé !</h2><div class="big">${okc}/${q2.length}</div><p style="font-weight:700">cartes sues. Les autres reviendront plus tôt.</p><div class="acts" style="justify-content:center"><button class="btn" id="again">Un autre paquet</button><button class="btn y" id="fin">Terminer</button></div></div></div>`;
      $('#again').onclick = () => go(() => flashView(m, back));
      $('#fin').onclick = () => go(back);
      return;
    }
    const c = q2[i];
    app.innerHTML = `<div class="wrap player" style="--c:${c.m.col}"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><span class="bar"><i style="width:${Math.round((i / q2.length) * 100)}%"></i></span><b>${i + 1}/${q2.length}</b></div>
  <p class="tag">${esc(c.m.t)}</p><button class="flip" id="fl" style="width:100%;display:block;padding:0"><div class="in"><div class="f">${esc(c.a)}</div><div class="b">${esc(c.b)}</div></div></button><p style="text-align:center;color:var(--ink2);font-weight:700">Touche la carte pour la retourner</p><div class="acts" id="ac" style="justify-content:center;visibility:hidden"><button class="btn" id="no">À revoir</button><button class="btn y" id="yes">Je savais</button></div></div>`;
    $('#quit').onclick = () => go(back);
    $('#fl').onclick = () => {
      $('#fl').classList.toggle('on');
      $('#ac').style.visibility = 'visible';
    };
    const ans = ok => {
      const r = S.cards[c.key] || { b: 0, due: 0 };
      r.b = ok ? Math.min(5, r.b + 1) : 0;
      r.due = Date.now() + (ok ? [1, 2, 4, 8, 16, 30][r.b] : 0.01) * 864e5;
      S.cards[c.key] = r;
      if (ok) okc++;
      bump(ok, ok ? 3 : 1);
      i++;
      show();
    };
    $('#yes').onclick = () => ans(true);
    $('#no').onclick = () => ans(false);
  };
  show();
}
