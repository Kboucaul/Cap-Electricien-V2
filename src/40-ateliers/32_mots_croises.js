/**
 * Mots croisés à 3 niveaux
 *
 * Grilles générées à partir du glossaire et des termes en gras du cours ; un module ou tout mélangé.
 */

IC.lock =
  '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.5"/>';
IC.euro = '<path d="M18 6.5A7 7 0 1 0 18 17.5"/><path d="M4 10h10M4 14h10"/>';

const CWL = [
  {
    n: 'Apprenti',
    d: '7 mots courts, la première lettre de chaque mot est donnée',
    w: 7,
    max: 8,
    give: true,
    maxH: 4,
    pref: ['cw', 'gl']
  },
  {
    n: 'Compagnon',
    d: '10 mots jusqu’à 10 lettres, aucune lettre donnée',
    w: 10,
    max: 10,
    give: false,
    maxH: 2,
    pref: 'any'
  },
  {
    n: 'Expert',
    d: '13 mots, indices tirés des phrases du cours, réussite sans aide',
    w: 13,
    max: 13,
    give: false,
    maxH: 0,
    pref: ['co', 'gl']
  }
];
function cwxPool(mods) {
  if (!cwxPool.c) cwxPool.c = {};
  const key = mods.map(m => m.id).join(',');
  if (cwxPool.c[key]) return cwxPool.c[key];
  const seen = new Set(),
    out = [];
  const words = t =>
    t
      .trim()
      .split(/[\s'’-]+/)
      .filter(Boolean).length;
  const push = (w, c, src, m) => {
    const n = norm(w);
    if (n.length < 3 || n.length > 13 || seen.has(n) || /\d/.test(w)) return;
    const nw = words(w);
    if (nw > 3) return;
    const toks = t =>
      t
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase()
        .split(/[^A-Z]+/)
        .filter(Boolean);
    const cw2 = ' ' + toks(c).join(' ') + ' ',
      aw = ' ' + toks(w).join(' ') + ' ';
    if (norm(c).length < 6 || cw2.includes(aw)) return;
    seen.add(n);
    out.push({ w: n, c: nw > 1 ? `${c} (${nw} mots)` : c, src, m });
  };
  const esc2 = t => t.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const m of mods) {
    m.ex.filter(e => e.k === 'cw').forEach(e => e.w.forEach(([w, c]) => push(w, c, 'cw', m)));
    (m.gloss || []).forEach(([t, d]) => push(t, d.replace(new RegExp(esc2(t), 'gi'), '…'), 'gl', m));
    (m.cours0 || m.cours).split('\n').forEach(ln => {
      const body = ln.trim().replace(/^(- |> |! |= |#+ )/, '');
      (body.match(/\*\*(.+?)\*\*/g) || []).forEach(x => {
        const b = x.slice(2, -2);
        if (!/^[A-Za-zÀ-ÿ'’ -]+$/.test(b)) return;
        let c = body.replace(x, '_____').replace(/\*\*/g, '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
        if (c.length > 150) {
          const k = c.indexOf('_____');
          const a = Math.max(0, k - 80);
          c = (a ? '… ' : '') + c.slice(a, a + 150).trim() + '…';
        }
        if (c.replace('_____', '').trim().length < 20) return;
        push(b, c, 'co', m);
      });
    });
  }
  return (cwxPool.c[key] = out);
}
function cwxGrid(lv, ids) {
  const L = CWL[lv],
    mods = ids ? MODS.filter(m => ids.includes(m.id)) : MODS;
  let pool = cwxPool(mods).filter(x => x.w.length <= L.max);
  {
    const p = pool.filter(x => L.pref.includes(x.src));
    if (p.length >= L.w + 3) pool = p;
  }
  const n = Math.min(L.w, pool.length);
  let best = null;
  for (let t = 0; t < 24; t++) {
    const pickd = shuf(pool).slice(0, n + 1);
    const B = buildCW(pickd.map(x => [x.w, x.c]));
    const sc = Math.min(B.placed.length, n) * 10 - Math.max(0, Math.min(B.R, B.C) - 14) * 15;
    if (!best || sc > best.sc) best = { sc, B };
    if (B.placed.length >= n && Math.min(B.R, B.C) <= 13) break;
  }
  let B = best.B;
  if (B.C > B.R && B.C > 13) {
    // grille plus haute que large : mieux sur téléphone
    const pl = B.placed.map(p => ({ ...p, r: p.c, c: p.r, dir: p.dir === 'h' ? 'v' : 'h' }));
    const stn = new Map();
    let k = 0;
    pl.sort((a, b) => a.r - b.r || a.c - b.c).forEach(p => {
      const key = p.r + ',' + p.c;
      if (!stn.has(key)) stn.set(key, ++k);
      p.n = stn.get(key);
    });
    B = { ...B, placed: pl, R: B.C, C: B.R };
  }
  const titre = ids && ids.length === 1 ? MODS.find(m => m.id === ids[0]).t : 'Tous les sujets';
  return {
    k: 'cw',
    t: `Mots croisés · ${L.n} · ${titre}`,
    w: B.placed.map(p => [p.w, p.q]),
    B,
    give: L.give,
    maxH: L.maxH
  };
}
function cwxHome(back = home, preset) {
  let lv = (S.cwx && S.cwx.lv) || 0;
  const st = S.cwx || (S.cwx = { lv: 0, ok: [0, 0, 0] });
  const draw = () => {
    const mods = MODS.map(m => [m, cwxPool([m]).length]).filter(x => x[1] >= 6);
    app.innerHTML = `<div class="wrap" style="--c:#6a1b9a;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
  <header class="mhead"><h2>Mots croisés</h2><p style="margin:6px 0 0;font-weight:700">Des grilles toujours nouvelles, construites avec le vocabulaire de tout le programme (${cwxPool(MODS).length} mots). Choisis ton niveau, puis un sujet ou le grand mélange.</p></header>
  <h3 class="sec" style="font-size:24px">1. Le niveau</h3>
  <div class="lvls">${CWL.map((L, k) => `<button class="lvl${k === lv ? ' on' : ''}" data-l="${k}"><b>${'★'.repeat(k + 1)} ${L.n}</b><small>${L.d}</small><small class="cnt">${st.ok[k]} grille${st.ok[k] > 1 ? 's' : ''} réussie${st.ok[k] > 1 ? 's' : ''}</small></button>`).join('')}</div>
  <h3 class="sec" style="font-size:24px">2. Le sujet</h3>
  <div class="games">
   <button class="game big" data-s="all"><span class="gi">${ic('cw')}</span><span><b>Tout mélangé</b><small>des mots de tous les modules</small></span></button>
   <button class="game" data-s="pro"><span class="gi">${ic('bolt')}</span><span><b>Programme pro seulement</b><small>EP1 · EP2 · EP3, sans les matières générales</small></span></button>
   ${mods.map(([m, n]) => `<button class="game${preset && preset.includes(m.id) ? ' big' : ''}" data-s="${m.id}"><span class="gi" style="background:${m.col};color:${onC(m.col)}">${ic(m.ic)}</span><span><b>${esc(m.t)}</b><small>${n} mots</small></span></button>`).join('')}
  </div></div>`;
    $('#bk').onclick = () => go(back);
    $$('.lvl').forEach(
      b =>
        (b.onclick = () => {
          lv = +b.dataset.l;
          st.lv = lv;
          save();
          draw();
        })
    );
    $$('[data-s]').forEach(
      b =>
        (b.onclick = () => {
          const s = b.dataset.s;
          const ids =
            s === 'all'
              ? null
              : s === 'pro'
                ? MODS.filter(m => !['pse', 'maths', 'general'].includes(m.id)).map(m => m.id)
                : [s];
          go(() => cwxPlay(lv, ids, () => cwxHome(back, preset)));
        })
    );
    if (preset) {
      const b = $(`[data-s="${preset[0]}"]`);
      if (b) b.scrollIntoView({ block: 'center' });
    }
  };
  draw();
}
function cwxPlay(lv, ids, back) {
  const it = cwxGrid(lv, ids),
    st = S.cwx;
  play([it], {
    title: 'Mots croisés',
    c: '#6a1b9a',
    back,
    onEnd: res => {
      if (res[0]) {
        st.ok[lv]++;
        save();
      }
      app.innerHTML = `<div class="wrap player" style="--c:#6a1b9a"><div class="card res"><h2>${res[0] ? 'Grille réussie !' : 'Grille terminée'}</h2><div class="big">${'★'.repeat(lv + 1)}</div><p style="font-weight:700">Niveau ${CWL[lv].n} · ${it.B.placed.length} mots${res[0] ? '' : ` · pour la valider, il faut finir avec ${CWL[lv].maxH ? 'au plus ' + CWL[lv].maxH + ' lettre' + (CWL[lv].maxH > 1 ? 's' : '') + ' d’aide' : 'aucune aide'}`}</p><p>${st.ok[lv]} grille${st.ok[lv] > 1 ? 's' : ''} réussie${st.ok[lv] > 1 ? 's' : ''} à ce niveau</p>
  <div class="acts" style="justify-content:center"><button class="btn" id="ch">Changer de niveau ou de sujet</button><button class="btn y" id="nw">Nouvelle grille</button></div></div></div>`;
      $('#nw').onclick = () => go(() => cwxPlay(lv, ids, back));
      $('#ch').onclick = () => go(back);
    }
  });
}
