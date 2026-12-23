/**
 * Carnet : tout le cours et mes notes, à portée de main partout
 *
 * S'ouvre depuis la barre du haut (comme la calculatrice) dans un volet latéral, sans quitter la page.
 *  - Onglet Cours : tous les chapitres, partie par partie, avec une recherche.
 *    Pendant un exercice, le carnet s'ouvre sur le chapitre de l'exercice, parties repliées :
 *    il guide vers le bon endroit sans montrer la réponse.
 *  - Onglet Mes notes : des notes libres, enregistrées au fil de la frappe (S.notes),
 *    rattachées au chapitre en cours ; une partie du cours peut être épinglée dans une note.
 */

// exercice affiché : { m: chapitre, h: partie du cours liée, el: zone de l'exercice }
// (posé à chaque exercice ; ignoré dès que l'exercice n'est plus à l'écran)
let CARNET_CTX = null;
function carnetSetCtx(it, el) {
  const mid = (it && ((it.m && it.m.id) || it._m)) || null;
  let cf = null;
  try {
    cf = it ? courseFor(it, 3) : null;
  } catch (e) {}
  const m = cf && carnetMod(cf.m) ? cf.m : mid && carnetMod(mid) ? mid : null;
  CARNET_CTX = m ? { m, h: cf ? cf.h : null, el: el || null } : null;
}
// cours ouvert pendant un exercice pas encore répondu : la réponse ne comptera ni en XP ni en progression
const carnetPeeked = () => !!(CARNET_CTX && CARNET_CTX.peek && !CARNET_CTX.scr);
const carnetDone = () => {
  if (CARNET_CTX && CARNET_CTX.el) CARNET_CTX.done = true;
};
// contexte d'un atelier : le carnet s'ouvrira sur ce chapitre (et cette partie), tant qu'on reste dans l'écran
function carnetAtelier(m, h = null) {
  if (!carnetMod(m)) return;
  CARNET_CTX = { m, h: h && carnetSecOf(carnetMod(m), h) ? h : null, scr: GO_N };
}
// partie d'un chapitre dont le titre contient un des mots donnés
function carnetGuess(m, txt) {
  const mod = carnetMod(m);
  if (!mod || !txt) return null;
  const words = carnetN(txt)
    .split(/[^a-z0-9]+/)
    .filter(w => w.length > 3);
  const sec = carnetSecs(mod).find(s => words.some(w => carnetN(s.h).includes(w)));
  return sec ? sec.h : null;
}
const carnetCtx = () => {
  const c = CARNET_CTX;
  if (!c) return null;
  if (typeof c === 'string') return { m: c, h: null };
  if (c.el && !c.el.isConnected) return (CARNET_CTX = null);
  if (c.scr != null && c.scr !== GO_N) return (CARNET_CTX = null);
  return c;
};
// partie de premier niveau qui contient le titre h (titre de partie ou de sous-partie)
function carnetSecOf(m, h) {
  if (!h) return null;
  return carnetSecs(m).find(s => s.md.split('\n').some(l => /^\s*#/.test(l) && crH(l.trim()) === h)) || null;
}
const carnetMod = id => MODS.find(m => m.id === id);
const carnetMods = () => [
  ...ORDER.map(carnetMod).filter(Boolean),
  ...MODS.filter(m => !ORDER.includes(m.id))
];
// parties de premier niveau d'un chapitre (# Titre … jusqu'au titre suivant)
function carnetSecs(m) {
  const out = [];
  let cur = null;
  for (const ln of m.cours.split('\n')) {
    const t = ln.trim();
    if (/^# /.test(t)) out.push((cur = { h: crH(t), md: [ln] }));
    else if (cur) cur.md.push(ln);
  }
  return out.map(s => ({ h: s.h, md: s.md.join('\n') }));
}
const carnetN = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
let carnetSaveT = 0;
const carnetSave = () => {
  clearTimeout(carnetSaveT);
  carnetSaveT = setTimeout(save, 400);
};

function carnetOpen(opt = {}) {
  if (!Array.isArray(S.notes)) S.notes = [];
  let el = document.getElementById('carnet');
  if (!el) {
    el = document.createElement('div');
    el.id = 'carnet';
    el.className = 'carnet';
    el.hidden = true;
    el.innerHTML = `<div class="cn-bg"></div><aside class="cn-in" role="dialog" aria-label="Carnet : cours et notes"><div class="cn-h"><b>${ic('book')} Carnet</b><div class="cn-tabs" role="tablist"><button data-tab="cours" role="tab">Le cours</button><button data-tab="notes" role="tab">Mes notes</button></div><button class="cn-x" aria-label="Fermer le carnet">${ic('x')}</button></div><div class="cn-body"></div></aside>`;
    document.body.append(el);
    el.querySelector('.cn-bg').onclick = carnetClose;
    el.querySelector('.cn-x').onclick = carnetClose;
    el.querySelectorAll('[data-tab]').forEach(
      b =>
        (b.onclick = () => {
          el._st.tab = b.dataset.tab;
          carnetRender();
        })
    );
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !el.hidden) carnetClose();
    });
    el._st = { tab: 'cours', q: '', open: null, ctx: null, focus: null };
  }
  const st = el._st;
  const cx = opt.m !== undefined ? (typeof opt.m === 'string' ? { m: opt.m, h: null } : opt.m) : carnetCtx();
  // un exercice est à l'écran et pas encore répondu : le cours ouvert compte comme une aide
  st.peek = false;
  if (cx && cx.el && !cx.done) {
    cx.peek = true;
    st.peek = true;
  }
  st.ctx = cx ? cx.m : null;
  st.ctxH = cx ? cx.h : null;
  st.whole = false;
  if (st.ctx) {
    st.open = st.ctx;
    st.q = '';
  }
  if (opt.tab) st.tab = opt.tab;
  else if (st.ctx) st.tab = 'cours';
  st.scrollTo = null;
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add('on'));
  carnetRender();
}
function carnetClose() {
  const el = document.getElementById('carnet');
  if (!el) return;
  el.classList.remove('on');
  setTimeout(() => {
    if (!el.classList.contains('on')) el.hidden = true;
  }, 260);
}
function carnetRender() {
  const el = document.getElementById('carnet'),
    st = el._st,
    body = el.querySelector('.cn-body');
  el.querySelectorAll('[data-tab]').forEach(b => {
    b.setAttribute('aria-selected', b.dataset.tab === st.tab);
    if (b.dataset.tab === 'notes')
      b.innerHTML = `Mes notes${S.notes.length ? ` <i>${S.notes.length}</i>` : ''}`;
  });
  if (st.tab === 'notes') return carnetNotes(body, st);
  const cm = st.ctx && carnetMod(st.ctx);
  const tsec = cm && !st.whole ? carnetSecOf(cm, st.ctxH) : null;
  body.innerHTML = `${
    st.peek
      ? `<div class="cn-peek">📖 Tu consultes le cours pendant l’exercice : c’est permis, mais ta réponse ne te rapportera <b>pas d’XP</b> et ne fera <b>pas avancer le chapitre</b>. Réussis-la plus tard sans le cours pour la valider.</div>`
      : ''
  }${
    cm
      ? `<div class="cn-ctx" style="--k:${cm.col}">${ic('target')}<span>${
          tsec
            ? `La partie du cours liée à ton exercice est ouverte ci-dessous : <b>${esc(tsec.h)}</b> (chapitre ${esc(cm.t)}). Relis-la, la réponse est à toi de la trouver 😉`
            : `Ton exercice porte sur le chapitre <b>${esc(cm.t)}</b>. Ouvre la partie qui te semble utile 😉`
        }${tsec ? `<button class="cn-whole">Voir tout le chapitre</button>` : ''}</span></div>`
      : ''
  }<div class="cn-search">${ic('search')}<input type="search" placeholder="Chercher dans tout le cours : disjoncteur, 2,5 mm², IP44…" value="${esc(st.q)}" aria-label="Chercher dans le cours"></div><div class="cn-mods"></div>`;
  const list = body.querySelector('.cn-mods');
  const inp = body.querySelector('input');
  const draw = () => {
    const q = carnetN(st.q.trim());
    // le chapitre de l'exercice passe en tête de liste
    const mods = carnetMods().sort((a, b) => (!q && st.ctx ? (b.id === st.ctx) - (a.id === st.ctx) : 0));
    let html = '',
      hits = 0;
    for (const m of mods) {
      const secs = carnetSecs(m);
      const match = q ? secs.filter(s => carnetN(s.md).includes(q)) : secs;
      if (q && !match.length) continue;
      hits += q ? match.length : 0;
      const open = q ? true : st.open === m.id;
      html += `<details class="cn-mod${st.ctx === m.id ? ' ctx' : ''}" data-m="${m.id}" style="--k:${m.col}"${open ? ' open' : ''}><summary><i>${ic(m.ic || 'book')}</i><span><b>${esc(m.t)}</b><small>${q ? `${match.length} partie${match.length > 1 ? 's' : ''} trouvée${match.length > 1 ? 's' : ''}` : `${secs.length} partie${secs.length > 1 ? 's' : ''}${m.ep ? ' · ' + esc(m.ep) : ''}`}</small></span></summary><div class="cn-secs">${match
        .map(
          s =>
            `<details class="cn-sec${tsec && m.id === st.ctx && s.h === tsec.h ? ' tgt' : ''}" data-h="${esc(s.h)}"><summary>${esc(s.h)}${tsec && m.id === st.ctx && s.h === tsec.h ? ' <em>🎯 ton exercice</em>' : ''}</summary><div class="cn-sb"></div></details>`
        )
        .join('')}</div></details>`;
    }
    list.innerHTML =
      (q
        ? `<p class="cn-hits">${hits ? `${hits} partie${hits > 1 ? 's' : ''} du cours contien${hits > 1 ? 'nent' : 't'} « ${esc(st.q.trim())} ».` : `Rien trouvé pour « ${esc(st.q.trim())} ».`}</p>`
        : '') + html;
    // ouverture d'un chapitre : un seul à la fois
    list.querySelectorAll('.cn-mod').forEach(d =>
      d.addEventListener('toggle', () => {
        if (d.open && !q) {
          st.open = d.dataset.m;
          list.querySelectorAll('.cn-mod[open]').forEach(o => o !== d && (o.open = false));
        }
      })
    );
    // une partie n'est mise en page qu'à son ouverture (le cours complet est long)
    list.querySelectorAll('.cn-sec').forEach(d =>
      d.addEventListener('toggle', () => {
        if (!d.open) return;
        const sb = d.querySelector('.cn-sb');
        if (sb.dataset.done) return;
        sb.dataset.done = 1;
        const m = carnetMod(d.closest('.cn-mod').dataset.m);
        const s = carnetSecs(m).find(x => x.h === d.dataset.h);
        sb.innerHTML = `<article class="cours" style="--c:${m.col}">${FIGS[m.id] && FIGS[m.id][s.h] ? FIG[FIGS[m.id][s.h]]() : ''}${md(s.md.replace(/^\s*# .*$/m, ''))}</article><button class="cn-pin" data-m="${m.id}" data-h="${esc(s.h)}">📌 Prendre une note sur cette partie</button>`;
        if (q) {
          const words = st.q.trim();
          sb.querySelectorAll('p,li,td,.key,.warn,.fx').forEach(x => {
            if (carnetN(x.textContent).includes(q)) x.classList.add('found');
          });
          const f = sb.querySelector('.found');
          if (f && words) setTimeout(() => f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60);
        }
        sb.querySelector('.cn-pin').onclick = () => {
          carnetNewNote({ t: s.h, m: m.id });
        };
      })
    );
  };
  draw();
  const wb = body.querySelector('.cn-whole');
  if (wb)
    wb.onclick = () => {
      st.whole = true;
      carnetRender();
    };
  // ouvre directement la partie liée à l'exercice (sans surligner la réponse)
  if (tsec && !st.q) {
    const d = list.querySelector('.cn-sec.tgt');
    if (d) {
      d.open = true;
      setTimeout(() => {
        const sub =
          st.ctxH !== tsec.h &&
          [...d.querySelectorAll('h4')].find(x =>
            carnetN(x.textContent).includes(carnetN(st.ctxH).slice(0, 40))
          );
        (sub || d).scrollIntoView({ block: 'start', behavior: 'smooth' });
      }, 120);
    }
  }
  let tq = 0;
  inp.oninput = () => {
    st.q = inp.value;
    clearTimeout(tq);
    tq = setTimeout(draw, 160);
  };
  if (st.scrollTo) {
    const d = list.querySelector(`.cn-mod[data-m="${st.scrollTo}"]`);
    st.scrollTo = null;
    if (d) setTimeout(() => d.scrollIntoView({ block: 'start', behavior: 'smooth' }), 120);
  }
}
function carnetNewNote(o = {}) {
  const el = document.getElementById('carnet'),
    st = el._st;
  const n = { id: Date.now().toString(36), t: o.t || '', x: '', m: o.m || st.ctx || null, d: Date.now() };
  S.notes.unshift(n);
  save();
  st.tab = 'notes';
  st.focus = n.id;
  carnetRender();
}
function carnetNotes(body, st) {
  const cm = st.ctx && carnetMod(st.ctx);
  const notes = [...S.notes].sort((a, b) => (b.m === st.ctx) - (a.m === st.ctx) || b.d - a.d);
  const when = t => {
    const d = new Date(t);
    return today(d) === today()
      ? 'aujourd’hui ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };
  body.innerHTML = `<button class="btn y cn-new">＋ Nouvelle note${cm ? ` sur « ${esc(cm.t)} »` : ''}</button>
  ${
    notes.length
      ? `<div class="cn-notes">${notes
          .map(n => {
            const m = n.m && carnetMod(n.m);
            return `<div class="cn-note" data-id="${n.id}" style="--k:${m ? m.col : 'var(--line2)'}"><input class="cn-nt" value="${esc(n.t)}" placeholder="Titre de la note" aria-label="Titre"><textarea class="cn-nx" rows="${Math.min(12, Math.max(3, (n.x.match(/\n/g) || []).length + 2))}" placeholder="Écris ici : une formule, un piège, une astuce de ton formateur…" aria-label="Texte de la note">${esc(n.x)}</textarea><div class="cn-nf"><small>${m ? `${esc(m.t)} · ` : ''}${when(n.d)}</small>${m ? `<button class="cn-go" data-m="${m.id}">${ic('book')} Le cours</button>` : ''}<button class="cn-del">Supprimer</button></div></div>`;
          })
          .join('')}</div>`
      : `<div class="cn-empty">${ic('book')}<b>Ton carnet est vide.</b><p>Note ici ce que tu veux retenir : les formules, les pièges, les astuces de ton formateur. Dans le cours, le bouton 📌 crée une note sur la partie que tu lis.</p></div>`
  }`;
  body.querySelector('.cn-new').onclick = () => carnetNewNote({});
  body.querySelectorAll('.cn-note').forEach(c => {
    const n = S.notes.find(x => x.id === c.dataset.id);
    const t = c.querySelector('.cn-nt'),
      x = c.querySelector('.cn-nx');
    t.oninput = () => {
      n.t = t.value;
      n.d = Date.now();
      carnetSave();
    };
    x.oninput = () => {
      n.x = x.value;
      n.d = Date.now();
      x.rows = Math.min(12, Math.max(3, (x.value.match(/\n/g) || []).length + 2));
      carnetSave();
    };
    const del = c.querySelector('.cn-del');
    del.onclick = () => {
      if (!del.classList.contains('sure')) {
        del.classList.add('sure');
        del.textContent = 'Sûr ? Touche encore';
        setTimeout(() => {
          if (del.isConnected) {
            del.classList.remove('sure');
            del.textContent = 'Supprimer';
          }
        }, 3000);
        return;
      }
      S.notes = S.notes.filter(z => z !== n);
      save();
      carnetRender();
    };
    const gm = c.querySelector('.cn-go');
    if (gm)
      gm.onclick = () => {
        st.tab = 'cours';
        st.open = gm.dataset.m;
        st.scrollTo = gm.dataset.m;
        carnetRender();
      };
  });
  if (st.focus) {
    const c = body.querySelector(`.cn-note[data-id="${st.focus}"]`);
    st.focus = null;
    if (c) {
      c.classList.add('fresh');
      const f = c.querySelector(c.querySelector('.cn-nt').value ? '.cn-nx' : '.cn-nt');
      setTimeout(() => {
        c.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        f.focus({ preventScroll: true });
      }, 60);
    }
  }
}
