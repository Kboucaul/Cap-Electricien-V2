/**
 * Révision express
 *
 * 5 minutes chrono : d'abord ce que tu as raté récemment, puis ce que tu risques
 * d'oublier, et on complète avec des questions rapides des chapitres déjà commencés.
 */

const EXP_FAST = ['qcm', 'vf', 'trou', 'err', 'num', 'symq', 'symf'];
const EXP_TIME = 5 * 60;

function expressList() {
  const now = Date.now(),
    open = e => isPro() || ORDER.slice(0, FREE.modules).includes(e.m.id),
    fast = ALL.filter(e => EXP_FAST.includes(e.k) && open(e)),
    seen = fast.filter(e => S.items[e.id]),
    miss = seen
      .filter(e => S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok)
      .sort((a, b) => S.items[b.id].t - S.items[a.id].t),
    due = seen.filter(e => {
      const r = S.items[e.id];
      return r.b >= 2 && r.b < 5 && now - r.t > [0, 0, 2, 5, 12, 30][r.b] * 864e5;
    });
  // d'abord les erreurs récentes, puis ce qui risque d'être oublié, puis du neuf
  let L = [...shuf(miss.slice(0, 10)), ...shuf(due).slice(0, 5)];
  if (L.length < 15) {
    const mods = new Set(seen.map(e => e.m.id)),
      first = ORDER.filter(id => isPro() || ORDER.slice(0, FREE.modules).includes(id)).slice(0, 2),
      pool = shuf(
        fast.filter(e => !S.items[e.id] && (mods.size ? mods.has(e.m.id) : first.includes(e.m.id)))
      );
    L = L.concat(pool.slice(0, 15 - L.length));
  }
  if (L.length < 15) L = L.concat(shuf(fast.filter(e => !L.includes(e))).slice(0, 15 - L.length));
  return { L, nMiss: Math.min(10, miss.length), nDue: Math.min(5, due.length) };
}

function express(back = home) {
  const { L, nMiss, nDue } = expressList();
  if (!L.length) return toast('Rien à réviser pour le moment.');
  // on retient l'état avant la séance pour savoir ce qui a été répondu et rattrapé
  const before = Object.fromEntries(L.map(e => [e.id, S.items[e.id] ? { ...S.items[e.id] } : null]));
  const xp0 = S.xp;
  go(() =>
    play(L, {
      title: 'Révision express',
      c: '#ef6c00',
      back,
      timer: EXP_TIME,
      showMod: true,
      onEnd: () => expressEnd(L, before, xp0, back, nMiss + nDue)
    })
  );
}

function expressEnd(L, before, xp0, back, nPlanned) {
  const done = L.filter(e => S.items[e.id] && S.items[e.id].n > ((before[e.id] || {}).n || 0)),
    ok = done.filter(e => S.items[e.id].ok > ((before[e.id] || {}).ok || 0)),
    caught = ok.filter(e => before[e.id] && before[e.id].b < 2 && before[e.id].n > before[e.id].ok),
    wrong = done.filter(e => !ok.includes(e)),
    pc = done.length ? ok.length / done.length : 0,
    xp = Math.max(0, S.xp - xp0);
  const st = S.express || (S.express = { n: 0, best: 0, days: {} });
  st.n++;
  st.best = Math.max(st.best, ok.length);
  st.days[today()] = (st.days[today()] || 0) + 1;
  save();
  const emo = !done.length ? '⏱️' : pc >= 0.9 ? '🏆' : pc >= 0.6 ? '💪' : '📚';
  window.scrollTo(0, 0);
  app.innerHTML = `<div class="wrap player" style="--c:#ef6c00"><div class="card res xpr">
  <div class="dx-emo">${emo}</div><h2>${!done.length ? 'Temps écoulé' : pc >= 0.9 ? 'Révision au top !' : pc >= 0.6 ? 'Bonne révision !' : 'On y retourne bientôt'}</h2>
  <div class="xpr-stats"><div><b>${done.length}</b><small>question${done.length > 1 ? 's' : ''}</small></div><div><b>${ok.length}</b><small>juste${ok.length > 1 ? 's' : ''}</small></div><div class="hl"><b>${caught.length}</b><small>erreur${caught.length > 1 ? 's' : ''} rattrapée${caught.length > 1 ? 's' : ''}</small></div><div><b>+${xp}</b><small>XP</small></div></div>
  <p class="xpr-sub">${nPlanned ? `${nPlanned} question${nPlanned > 1 ? 's' : ''} venai${nPlanned > 1 ? 'ent' : 't'} de tes erreurs et de ce que tu risquais d'oublier.` : "Tu n'avais pas d'erreur en attente : on a pris des questions des chapitres commencés."} Record : ${st.best} bonne${st.best > 1 ? 's' : ''} réponse${st.best > 1 ? 's' : ''} en 5 min.</p>
  ${
    wrong.length
      ? `<div class="xpr-list"><b>À revoir</b>${wrong
          .map(e => `<span>${esc(e.m.t)}</span>`)
          .filter((x, k, a) => a.indexOf(x) === k)
          .join('')}</div>`
      : ''
  }
  <div class="acts"><button class="btn" id="xh">Accueil</button><button class="btn y" id="xa">⚡ Encore 5 minutes</button></div></div></div>`;
  $('#xh').onclick = () => go(back);
  $('#xa').onclick = () => express(back);
  if (done.length && pc >= 0.6) {
    fxConfetti(app, pc >= 0.9 ? 70 : 35);
    fxSound('win');
  }
}
