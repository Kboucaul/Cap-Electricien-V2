/**
 * Recherche, bilan et sauvegarde
 *
 * Chercher dans le cours, page Mon bilan, sauvegarde et restauration par fichier.
 */

IC.search = '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>';
IC.chart = '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>';
IC.file = '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>';

// ---------- Recherche dans le cours ----------
function searchIndex(qs) {
  const { L, idf } = cIdx(),
    qt = tokz(qs);
  if (!qt.length) return [];
  const hit = (tk, w) => tk.has(w) || (w.length >= 4 && [...tk].some(t => t.startsWith(w)));
  const out = [];
  for (const e of L) {
    let s = 0,
      n = 0;
    for (const w of qt)
      if (hit(e.tk, w)) {
        s += idf(w) + 1;
        n++;
      }
    if (!n) continue;
    if (n === qt.length) s *= 1.6;
    if (tokz(e.h).some(w => qt.includes(w))) s *= 1.25;
    out.push({ kind: 'c', m: e.m, mt: e.mt, h: e.h, txt: e.txt, s });
  }
  for (const m of MODS)
    for (const [a, b] of m.gloss || []) {
      const ta = new Set(tokz(a)),
        tb = new Set(tokz(b));
      let s = 0,
        n = 0;
      for (const w of qt) {
        if (hit(ta, w)) {
          s += idf(w) * 2 + 3;
          n++;
        } else if (hit(tb, w)) {
          s += idf(w);
          n++;
        }
      }
      if (n)
        out.push({
          kind: 'g',
          m: m.id,
          mt: m.t,
          h: 'Vocabulaire',
          txt: a + ' : ' + b,
          term: a,
          s: s * (n === qt.length ? 1.6 : 1)
        });
    }
  return out.sort((a, b) => b.s - a.s).slice(0, 40);
}
function hiQ(txt, qs) {
  const qt = tokz(qs);
  let h = esc(txt);
  for (const w of qt)
    h = h.replace(
      new RegExp(
        '(^|[^\\p{L}\\d,])(' +
          [...w]
            .map(c => {
              const v = { a: '[aàâä]', e: '[eéèêë]', i: '[iîï]', o: '[oôö]', u: '[uùûü]', c: '[cç]' }[c];
              return v || c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            })
            .join('') +
          (/\d/.test(w) ? ')(?![\\p{L}\\d]|,\\d)' : '[\\p{L}]*)'),
        'giu'
      ),
      '$1<mark>$2</mark>'
    );
  return h;
}
function focusCourse(h, txt) {
  const art = $('.cours');
  if (!art) return;
  const nh = nrm(h),
    probe = nrm(txt).slice(0, 40);
  let el = [...art.querySelectorAll('p,li,tr,.key,.warn,.fx,.chant')].find(x =>
    nrm(x.textContent).replace(/\s+/g, ' ').includes(probe.replace(/ : .*/, '').slice(0, 30))
  );
  if (!el) el = [...art.querySelectorAll('h3,h4')].find(x => nrm(x.textContent).includes(nh));
  if (!el) return;
  el.classList.add('found');
  setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 60);
}
function searchView(back = home, q0 = '') {
  app.innerHTML = `<div class="wrap"><button class="back" id="bk">${ic('back')} Retour</button>
 <div class="card srch"><div class="kind">${ic('search')} Que cherches-tu ?</div>
 <input id="sq" type="search" enterkeyhint="search" autocomplete="off" placeholder="un mot, une valeur, un atelier…" value="${esc(q0)}">
 <div class="chips sugg">${['différentiel 30 mA', 'volume 1', 'chute de tension', 'pouvoir de coupure', 'IRVE', 'onduleur', 'consignation', 'étoile triangle'].map(s => `<button class="chip" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>
 <div id="sr"></div></div>`;
  $('#bk').onclick = () => go(back);
  const inp = $('#sq');
  const run = () => {
    const qs = inp.value.trim();
    S.lastSearch = qs;
    const R = qs.length < 2 ? [] : searchIndex(qs),
      T = qs.length < 2 ? [] : toolSearch(qs),
      D = qs.length < 2 ? [] : dicoCherche(qs);
    $('#sr').innerHTML =
      qs.length < 2
        ? `<p class="muted">Tape au moins 2 lettres. La recherche porte sur les ateliers, les jeux, le cours et le vocabulaire des ${MODS.length} chapitres.</p>`
        : !R.length && !T.length && !D.length
          ? `<p class="muted">Rien trouvé pour « ${esc(qs)} ». Essaie un autre mot ou une orthographe plus simple.</p>`
          : `${D.length ? `<div class="sr-d">${D.map(e => `<button class="dch-m" data-dico="${e.id}" style="--c:${DICO_F[e.f][2]}"><b>${esc(e.t)}</b><small>${esc(e.d)}</small></button>`).join('')}</div>` : ''}${T.length ? `<div class="tools two">${T.map(toolBtn).join('')}</div>` : ''}<p class="muted">${R.length} passage${R.length > 1 ? 's' : ''} du cours</p><div class="sres">${R.map(
              (r, i) => {
                const m = MODS.find(x => x.id === r.m);
                return `<button class="sr" data-i="${i}" style="--c:${m.col}"><small>${esc(r.mt)} › ${esc(r.h)}</small><span>${hiQ(r.txt.length > 260 ? r.txt.slice(0, 257) + '…' : r.txt, qs)}</span></button>`;
              }
            ).join('')}</div>`;
    toolBind($('#sr'));
    $$('#sr [data-dico]').forEach(b => (b.onclick = () => dicoFiche(b.dataset.dico)));
    if (!isPro()) T.forEach(id => PRO_TOOLS[id] && lockBtn($('#' + id), PRO_TOOLS[id]));
    $$('[data-i]').forEach(
      b =>
        (b.onclick = () => {
          const r = R[+b.dataset.i];
          go(() => {
            modView(r.m, r.kind === 'g' ? 'mots' : 'cours', r.kind === 'g' ? null : r.h);
            if (r.kind === 'c') focusCourse(r.h, r.txt);
            else {
              const p = [...$$('.cours p')].find(x => x.textContent.startsWith(r.term));
              if (p) {
                p.classList.add('found');
                setTimeout(() => p.scrollIntoView({ block: 'center' }), 60);
              }
            }
            const bk = $('#bk');
            if (bk) {
              bk.innerHTML = `${ic('back')} Ma recherche`;
              bk.onclick = () => go(() => searchView(back, inp.value));
            }
          });
        })
    );
  };
  let tm;
  inp.oninput = () => {
    clearTimeout(tm);
    tm = setTimeout(run, 160);
  };
  $$('[data-s]').forEach(
    b =>
      (b.onclick = () => {
        inp.value = b.dataset.s;
        run();
      })
  );
  run();
  if (!q0) setTimeout(() => inp.focus(), 50);
}

// ---------- Mon bilan ----------
function modRate(m) {
  let n = 0,
    ok = 0;
  for (const e of m.ex) {
    const r = S.items[e.id];
    if (r) {
      n += r.n || 0;
      ok += r.ok || 0;
    }
  }
  return { n, ok, r: n ? ok / n : null };
}
function bilan(back = home) {
  const dk = Object.keys(S.days || {}),
    tot = dk.reduce((a, d) => a + S.days[d], 0);
  let n = 0,
    ok = 0;
  for (const k in S.items) {
    n += S.items[k].n || 0;
    ok += S.items[k].ok || 0;
  }
  // calendrier : 16 semaines
  const W = 16,
    t0 = new Date();
  t0.setHours(12);
  const dow = (t0.getDay() + 6) % 7;
  const start = new Date(t0);
  start.setDate(t0.getDate() - dow - (W - 1) * 7);
  let cells = '',
    mx = 1;
  for (const d of dk) mx = Math.max(mx, S.days[d]);
  for (let w = 0; w < W; w++)
    for (let j = 0; j < 7; j++) {
      const d = new Date(start);
      d.setDate(start.getDate() + w * 7 + j);
      if (d > t0) continue;
      const v = S.days[today(d)] || 0;
      const lv = v ? Math.min(4, 1 + Math.floor((v / mx) * 3.999)) : 0;
      cells += `<rect x="${w * 15}" y="${j * 15}" width="12" height="12" rx="3" class="hm${lv}"><title>${d.toLocaleDateString('fr-FR')} : ${v} réponse${v > 1 ? 's' : ''}</title></rect>`;
    }
  const days7 = [...Array(7)].reduce((a, _, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return a + (S.days[today(d)] ? 1 : 0);
  }, 0);
  const mods = MODS.map(m => ({ m, p: modPct(m), ...modRate(m) }));
  const pro = mods.filter(x => !['pse', 'maths', 'general'].includes(x.m.id));
  const sc = x => x.r * 0.4 + x.p * 0.6,
    started = pro.filter(x => x.r != null && x.p < 0.95).sort((a, b) => sc(a) - sc(b));
  const prio = started.slice(0, 3).concat(
    pro
      .filter(x => x.r == null)
      .slice(0, Math.max(0, 3 - started.length))
      .map(x => ({ ...x, next: true }))
  );
  const ex = (S.exams || []).slice(-12),
    B = S.brainS || {},
    lastA = (B.hist || []).slice(-1)[0];
  const exSvg =
    ex.length < 2
      ? ''
      : (() => {
          const w = 300,
            h = 100,
            lo = Math.max(0, Math.floor(Math.min(...ex.map(e => e.s), 10) / 2) * 2 - 2),
            X = i => 40 + (i * (w - 60)) / (ex.length - 1),
            Y = v => h - 12 - ((v - lo) / (20 - lo)) * (h - 26);
          return `<svg viewBox="0 0 ${w} ${h}" class="exsvg" role="img" aria-label="Notes des examens blancs"><line x1="36" x2="${w - 10}" y1="${Y(10)}" y2="${Y(10)}" class="ten"/><text x="4" y="${Y(10) + 4}" class="tl">10/20</text><text x="4" y="${Y(20) + 4}" class="tl">20</text><polyline points="${ex.map((e, i) => X(i) + ',' + Y(e.s)).join(' ')}"/>${ex.map((e, i) => `<circle cx="${X(i)}" cy="${Y(e.s)}" r="3.5"/>`).join('')}<text x="${X(ex.length - 1)}" y="${Y(ex[ex.length - 1].s) + (ex[ex.length - 1].s > 17 ? 18 : -8)}" text-anchor="middle" class="tv">${fr(ex[ex.length - 1].s)}</text></svg>`;
        })();
  app.innerHTML = `<div class="wrap"><button class="back" id="bk">${ic('back')} Retour</button>
 <section class="card bil"><div class="kind">${ic('chart')} Mon bilan</div>
  <div class="bstats"><div><b>${Math.round(totPct() * 100)} %</b><span>du programme maîtrisé</span></div><div><b>${n ? Math.round((ok / n) * 100) + ' %' : '–'}</b><span>de bonnes réponses</span></div><div><b>${dk.length}</b><span>jours d'entraînement</span></div><div><b>${tot.toLocaleString('fr-FR')}</b><span>réponses données</span></div></div>
  <h3 class="bh">Ma régularité <small>${days7} jour${days7 > 1 ? 's' : ''} sur les 7 derniers</small></h3>
  <div class="scroll"><svg viewBox="0 0 ${W * 15} 105" class="heat" role="img" aria-label="Calendrier d'activité">${cells}</svg></div>
  <p class="muted" style="margin:4px 0 0">Objectif conseillé : 5 jours sur 7. Chaque case est un jour, plus elle est foncée, plus tu as répondu.</p>
 </section>
 <h2 class="sec">À travailler en priorité <small>tes modules pro les plus fragiles</small></h2>
 <div class="tools">${prio.map(x => `<button class="tool" data-go="${x.m.id}">${ic(x.m.ic)}<span>${esc(x.m.t)}<small>${Math.round(x.p * 100)} % maîtrisé${x.next ? ' · prochain module du plan' : ` · ${Math.round(x.r * 100)} % de réussite`}</small></span></button>`).join('')}</div>
 <h2 class="sec">Tous les modules</h2>
 <div class="note mlist">${mods.map(x => `<button class="mrow" data-go="${x.m.id}" style="--c:${x.m.col}"><span class="mt">${esc(x.m.t)}</span><span class="bar"><i style="width:${Math.max(2, Math.round(x.p * 100))}%"></i></span><span class="mp">${Math.round(x.p * 100)} %</span></button>`).join('')}</div>
 <h2 class="sec">Examens blancs et records</h2>
 <div class="note">${ex.length ? `${exSvg}<p style="margin:6px 0 0">Dernier examen blanc : <b>${fr(ex[ex.length - 1].s)}/20</b> · moyenne des ${ex.length} derniers : <b>${fr(ex.reduce((a, e) => a + e.s, 0) / ex.length, 1)}/20</b></p>` : '<p style="margin:0">Pas encore d\'examen blanc : lance-le depuis l\'accueil quand tu as fini 2 ou 3 modules.</p>'}
  <ul class="recs"><li>L'Ascension : record <b>${((S.asc || {}).best || 0).toLocaleString('fr-FR')}</b> questions</li><li>Ton calibre : <b>${lastA ? calibreDe(calSc(lastA)).a + ' A' : 'pas encore testé'}</b></li><li>Montages câblés : <b>${Object.keys(S.wiring || {}).filter(k => CIRCUITS[k]).length} / ${Object.keys(CIRCUITS).length}</b></li><li>Série de jours actuelle : <b>${S.streak || 0}</b></li></ul></div>
 </div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-go]').forEach(b => (b.onclick = () => go(() => modView(b.dataset.go, 'jeux'))));
}

// ---------- Sauvegarde en fichier ----------

/** Les fichiers ne marchent que sur le site lui-même, pas dans un cadre intégré (aperçu, artifact). */
function canSaveFiles() {
  try {
    return window.top === window.self;
  } catch (e) {
    return false;
  }
}

function backupCode() {
  return btoa(unescape(encodeURIComponent(JSON.stringify(S))));
}
function restoreCode(txt) {
  const v = JSON.parse(decodeURIComponent(escape(atob(String(txt).trim()))));
  if (!v || typeof v !== 'object' || !('xp' in v)) throw new Error('bad');
  S = Object.assign(fresh(), v);
  save();
  topbar();
}
async function backupFile() {
  S.lastBackup = today();
  save();
  const name = `cahier-sauvegarde-${today()}.txt`,
    blob = new Blob([backupCode()], { type: 'text/plain' });
  try {
    const f = new File([blob], name, { type: 'text/plain' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) {
      await navigator.share({ files: [f], title: 'Sauvegarde du cahier' });
      toast('Sauvegarde prête');
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  toast('Fichier de sauvegarde téléchargé');
}
function restoreFile() {
  const i = document.createElement('input');
  i.type = 'file';
  i.accept = '.txt,text/plain';
  i.onchange = () => {
    const f = i.files[0];
    if (!f) return;
    f.text().then(t => {
      try {
        restoreCode(t);
        toast('Progression restaurée !');
        home();
      } catch (e) {
        toast('Fichier invalide');
      }
    });
  };
  i.click();
}
const backupAge = () =>
  S.lastBackup ? Math.round((new Date(today()) - new Date(S.lastBackup)) / 864e5) : null;
