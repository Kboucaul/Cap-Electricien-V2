/**
 * Bulles de mots
 *
 * Jeu de vocabulaire inspiré de « Bubble Word Go » : des bulles de mots tombent,
 * on touche deux bulles qui vont ensemble pour les fusionner, et un groupe complet
 * éclate en révélant son thème. Deux modes : avec les bulles des thèmes (débutant)
 * ou thèmes cachés (expert). Niveaux de plus en plus durs + partie libre.
 */

// Thèmes trop proches pour être dans la même partie
const BUL_CONFLICTS = [
  ["Commandes d'éclairage", "Montages d'éclairage"],
  ['Démarrages de moteur', 'Couplages']
];

/** Taille d'un niveau : nombre de thèmes et de mots par thème. */
function bulCfg(lvl, themes) {
  const g = lvl <= 2 ? 3 : lvl <= 6 ? 4 : lvl <= 12 ? 4 : lvl <= 20 ? 5 : 6;
  const w = lvl <= 6 ? 3 : 4;
  return { g: themes ? Math.min(g, 5) : g, w };
}

/** Tire les thèmes et les mots d'un niveau (toujours les mêmes pour un même niveau). */
function bulLevel(lvl, themes, seed) {
  const { g, w } = bulCfg(lvl, themes);
  return withSeed(seed, () => {
    const pool = BUL_THEMES.filter(t => t.w.length >= w);
    const clash = (a, b) =>
      BUL_CONFLICTS.some(([x, y]) => (a.n === x && b.n === y) || (a.n === y && b.n === x));
    const pickd = [];
    const tryAdd = t => {
      if (pickd.includes(t) || pickd.some(p => clash(p, t))) return false;
      pickd.push(t);
      return true;
    };
    // à partir du niveau 7 : deux thèmes de la même famille, pour piéger
    if (lvl >= 7) {
      const fams = [...new Set(pool.map(t => t.f))].filter(f => pool.filter(t => t.f === f).length >= 2);
      const f = pick(fams);
      shuf(pool.filter(t => t.f === f))
        .slice(0, lvl >= 16 ? 3 : 2)
        .forEach(tryAdd);
    }
    for (const t of shuf(pool.slice())) {
      if (pickd.length >= g) break;
      tryAdd(t);
    }
    return pickd.map(t => ({ t, words: shuf(t.w.slice()).slice(0, w) }));
  });
}

function bulState() {
  S.bul = S.bul || { lvT: 1, lvH: 1, stars: {} };
  return S.bul;
}

// ---------- Accueil du jeu ----------
function bulHome(back = home) {
  const B = bulState(),
    nW = BUL_THEMES.reduce((a, t) => a + t.w.length, 0);
  const starsOf = key => {
    const v = Object.entries(B.stars).filter(([k]) => k.startsWith(key));
    return v.reduce((a, [, s]) => a + s, 0);
  };
  app.innerHTML = `<div class="wrap" style="--c:#1565c0;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead bul-h"><h2>Bulles de mots</h2><p style="margin:6px 0 0;font-weight:700">Des bulles tombent : touche deux mots qui vont ensemble pour les fusionner. Un groupe complet éclate et révèle son thème. ${BUL_THEMES.length} thèmes, ${nW} mots de tout le CAP.</p></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" id="gT"><span class="gi">${ic('bubbles')}</span><span><b>Avec les thèmes · niveau ${B.lvT}</b><small>les bulles des thèmes tombent aussi : relie chaque mot à son thème · ${starsOf('T')} ★</small></span></button>
  <button class="game" id="gH"><span class="gi">${ic('bubbles')}</span><span><b>Thèmes cachés · niveau ${B.lvH}</b><small>pour les experts : trouve seul les mots qui vont ensemble · ${starsOf('H')} ★</small></span></button>
  <button class="game" id="gF"><span class="gi">${ic('shuffle')}</span><span><b>Partie libre</b><small>4 thèmes au hasard, sans niveau, autant de fois que tu veux</small></span></button>
 </div>
 <div class="note" style="margin-top:12px"><b>Comment jouer</b><ul style="margin:6px 0 0;padding-left:20px;line-height:1.6"><li>Touche une bulle, puis une autre du même thème : elles fusionnent.</li><li>Une erreur coûte un cœur ; à 0 cœur, le niveau est perdu.</li><li>« Indice » fait clignoter deux bulles qui vont ensemble ; « Secouer » relance les bulles.</li><li>À la fin, chaque thème est expliqué.</li></ul></div></div>`;
  $('#bk').onclick = () => go(back);
  $('#gT').onclick = () => go(() => bulPlay({ themes: true, lvl: B.lvT }, () => bulHome(back)));
  $('#gH').onclick = () => go(() => bulPlay({ themes: false, lvl: B.lvH }, () => bulHome(back)));
  $('#gF').onclick = () => go(() => bulPlay({ themes: true, lvl: 7, free: true }, () => bulHome(back)));
}

// ---------- Une partie ----------
function bulPlay(opt, back) {
  const B = bulState(),
    seed = opt.free ? Date.now() % 1e9 : (opt.themes ? 5000 : 9000) + opt.lvl,
    groups = bulLevel(opt.lvl, opt.themes, seed),
    W = groups[0].words.length;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hearts = 4,
    errors = 0,
    hints = 0,
    found = [],
    sel = null,
    nid = 0,
    raf = 0,
    calm = 0,
    over = false;

  app.innerHTML = `<div class="wrap player bulp" style="--c:#1565c0">
  <div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button>
   <div class="alt"><b>${opt.free ? 'Partie libre' : 'Niveau ' + opt.lvl}</b><small>${opt.themes ? 'avec les thèmes' : 'thèmes cachés'} · ${groups.length} groupes de ${W}</small></div>
   <div class="hearts" id="hearts"></div></div>
  <div class="bub-box" id="box" aria-label="Bulles de mots"></div>
  <div class="acts bub-acts"><button class="btn ghost" id="shake">${ic('shuffle')} Secouer</button><button class="btn ghost" id="hint">Indice</button></div>
  <div id="found" class="bub-found"></div></div>`;
  const box = $('#box');
  const BW = box.clientWidth,
    BH = box.clientHeight;

  // --- les bulles ---
  const nodes = [];
  const total = groups.length * (W + (opt.themes ? 1 : 0));
  const r0 = Math.max(32, Math.min(58, Math.sqrt((0.5 * BW * BH) / (total * Math.PI))));
  const radius = n => {
    const k = n.ws.length + (n.th ? 1 : 0);
    if (k === 1) return n.th ? r0 * 1.18 : r0;
    return Math.min(r0 * (1 + 0.2 * (k - 1)), BW / 2.6);
  };
  const label = n => {
    const g = groups[n.g];
    if (n.ws.length + (n.th ? 1 : 0) === 1)
      return n.th ? `<b class="th">${esc(g.t.n)}</b>` : `<span>${esc(n.ws[0])}</span>`;
    const need = W + (opt.themes ? 1 : 0),
      have = n.ws.length + (n.th ? 1 : 0);
    return `${n.th ? `<b class="th">${esc(g.t.n)}</b>` : ''}<span class="ws">${n.ws.map(esc).join('<br>')}</span><small>${have}/${need}</small>`;
  };
  const draw = n => {
    n.r = radius(n);
    n.el.style.width = n.el.style.height = 2 * n.r + 'px';
    // taille du texte : assez grande, mais le mot le plus long doit tenir sur une ligne
    const multi = n.ws.length + (n.th ? 1 : 0) > 1,
      txt = (n.th ? groups[n.g].t.n + ' ' : '') + n.ws.join(' '),
      longest = Math.max(...txt.split(/\s+/).map(w => w.length)),
      fit = (n.r * 2 * 0.8) / (longest * 0.6);
    n.el.style.fontSize = Math.max(8.5, Math.min(multi ? 13 : 16, n.r * (multi ? 0.22 : 0.31), fit)) + 'px';
    n.el.innerHTML = label(n);
    const grp = n.ws.length + (n.th ? 1 : 0) > 1;
    n.el.classList.toggle('grp', grp);
    // une bulle seule est toujours bleue : la couleur ne doit pas trahir le thème
    n.el.style.setProperty('--h', grp ? groups[n.g].hue : 205);
    n.el.classList.toggle('thb', !!n.th && n.ws.length === 0);
  };
  const place = n =>
    (n.el.style.transform = `translate(${Math.round(n.x - n.r)}px, ${Math.round(n.y - n.r)}px)`);
  const make = (g, ws, th) => {
    const el = document.createElement('button');
    el.className = 'bub';
    const n = { id: nid++, g, ws, th, el, x: 0, y: 0, vx: 0, vy: 0, r: r0 };
    el.onclick = () => tap(n);
    el.onanimationend = e => e.animationName === 'bubHint' && el.classList.remove('hint');
    box.append(el);
    draw(n);
    nodes.push(n);
    return n;
  };
  groups.forEach((g, i) => (g.hue = Math.round((i * 360) / groups.length + 200) % 360));
  const start = shuf(
    groups.flatMap((g, i) => [...g.words.map(w => [i, [w], false]), ...(opt.themes ? [[i, [], true]] : [])])
  );
  start.forEach(([g, ws, th], k) => {
    const n = make(g, ws, th);
    n.x = n.r + Math.random() * (BW - 2 * n.r);
    n.y = -n.r - k * (BH / start.length) * 0.9 - Math.random() * 30;
    place(n);
  });

  // --- physique : gravité, rebonds, pas de chevauchement ---
  const stepPhys = () => {
    // intégration de Verlet : la vitesse est recalculée après les collisions,
    // une bulle posée a donc une vitesse nulle et l'animation peut s'arrêter
    for (const n of nodes) {
      n.px = n.x;
      n.py = n.y;
      n.vy += 0.45;
      n.x += n.vx;
      n.y += n.vy;
    }
    for (let it = 0; it < 4; it++)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j],
            dx = b.x - a.x,
            dy = b.y - a.y,
            d = Math.hypot(dx, dy) || 0.01,
            o = a.r + b.r + 3 - d;
          if (o > 0) {
            const ux = dx / d,
              uy = dy / d;
            a.x -= (ux * o) / 2;
            a.y -= (uy * o) / 2;
            b.x += (ux * o) / 2;
            b.y += (uy * o) / 2;
          }
        }
        a.x = Math.min(BW - a.r, Math.max(a.r, a.x));
        if (a.y > BH - a.r) a.y = BH - a.r;
      }
    let mv = 0;
    for (const n of nodes) {
      n.vx = (n.x - n.px) * 0.94;
      n.vy = (n.y - n.py) * 0.94;
      mv = Math.max(mv, Math.abs(n.vx) + Math.abs(n.vy));
    }
    return mv;
  };
  const loop = () => {
    raf = 0;
    if (!box.isConnected) return;
    const mv = stepPhys();
    nodes.forEach(place);
    calm = mv < 0.6 ? calm + 1 : 0;
    if (calm < 30) raf = requestAnimationFrame(loop);
    else nodes.forEach(n => (n.vx = n.vy = 0));
  };
  const wake = () => {
    calm = 0;
    if (reduce) {
      for (let i = 0; i < 400; i++) stepPhys();
      nodes.forEach(place);
    } else if (!raf) raf = requestAnimationFrame(loop);
  };

  // --- interactions ---
  const heartsUI = () =>
    ($('#hearts').innerHTML = [0, 1, 2, 3]
      .map(
        k =>
          `<svg viewBox="0 0 24 24" class="${k < hearts ? 'on' : ''}"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.6 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21z"/></svg>`
      )
      .join(''));
  const remove = n => {
    nodes.splice(nodes.indexOf(n), 1);
    n.el.remove();
  };
  const complete = n => n.ws.length === W && (!opt.themes || n.th);
  const tap = n => {
    if (over) return;
    if (!sel) {
      sel = n;
      n.el.classList.add('sel');
      return;
    }
    if (sel === n) {
      n.el.classList.remove('sel');
      sel = null;
      return;
    }
    const a = sel;
    sel = null;
    a.el.classList.remove('sel');
    if (a.g === n.g) {
      // fusion : la bulle touchée en dernier absorbe la première
      n.ws = [...n.ws, ...a.ws];
      n.th = n.th || a.th;
      n.vy -= 3;
      remove(a);
      draw(n);
      place(n);
      bump(true, 1);
      if (complete(n)) {
        n.el.classList.add('pop');
        found.push(n.g);
        setTimeout(
          () => {
            remove(n);
            showFound();
            wake();
            if (found.length === groups.length) finish(true);
          },
          reduce ? 0 : 420
        );
      }
      wake();
    } else {
      errors++;
      hearts--;
      bump(false, 0);
      [a, n].forEach(x => {
        x.el.classList.remove('shake');
        void x.el.offsetWidth;
        x.el.classList.add('shake');
      });
      heartsUI();
      toast(
        `Raté : « ${a.ws[0] || groups[a.g].t.n} » et « ${n.ws[0] || groups[n.g].t.n} » ne vont pas ensemble.`
      );
      if (hearts <= 0) setTimeout(() => finish(false), 500);
    }
  };
  const showFound = () =>
    ($('#found').innerHTML = found
      .map(
        g =>
          `<div class="bf" style="--h:${groups[g].hue}"><b>${esc(groups[g].t.n)}</b><span>${groups[g].words.map(esc).join(' · ')}</span></div>`
      )
      .join(''));
  $('#shake').onclick = () => {
    nodes.forEach(n => {
      n.vx += (Math.random() - 0.5) * 14;
      n.vy -= 6 + Math.random() * 8;
    });
    wake();
  };
  $('#hint').onclick = () => {
    if (over) return;
    const left = [...new Set(nodes.map(n => n.g))],
      g = pick(left),
      two = nodes.filter(n => n.g === g).slice(0, 2);
    if (two.length < 2) return;
    hints++;
    $$('.bub.hint', box).forEach(x => x.classList.remove('hint'));
    two.forEach(n => {
      n.el.classList.remove('hint');
      void n.el.offsetWidth;
      n.el.classList.add('hint');
    });
  };
  $('#quit').onclick = () => {
    over = true;
    go(back);
  };

  // --- fin de niveau ---
  const finish = win => {
    if (over) return;
    over = true;
    const stars = !win ? 0 : errors + hints === 0 ? 3 : errors + hints <= 2 ? 2 : 1;
    if (win && !opt.free) {
      const key = (opt.themes ? 'T' : 'H') + opt.lvl;
      B.stars[key] = Math.max(B.stars[key] || 0, stars);
      if (opt.themes) B.lvT = Math.max(B.lvT, opt.lvl + 1);
      else B.lvH = Math.max(B.lvH, opt.lvl + 1);
      bump(true, 5 * groups.length);
    }
    save();
    const corr = groups
      .map(
        g =>
          `<div class="bf" style="--h:${g.hue}"><b>${esc(g.t.n)}</b><span>${g.words.map(esc).join(' · ')}</span><small>${esc(g.t.d)}</small></div>`
      )
      .join('');
    app.innerHTML = `<div class="wrap player"><div class="card res"><h2>${win ? (stars === 3 ? 'Parfait !' : 'Niveau réussi !') : 'Plus de cœurs !'}</h2>
   ${win ? `<div class="bstars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'on' : ''}">★</span>`).join('')}</div>` : ''}
   <p style="font-weight:700">${errors} erreur${errors > 1 ? 's' : ''} · ${hints} indice${hints > 1 ? 's' : ''}</p>
   <div class="acts" style="justify-content:center">${win && !opt.free ? `<button class="btn y" id="next">Niveau ${opt.lvl + 1} →</button>` : ''}<button class="btn${win ? ' ghost' : ' y'}" id="again">${opt.free ? 'Nouvelle partie' : 'Rejouer ce niveau'}</button><button class="btn ghost" id="fin">Terminer</button></div></div>
   <h3 class="sec" style="font-size:24px">La correction</h3><div class="bub-found">${corr}</div></div>`;
    const nx = $('#next');
    if (nx) nx.onclick = () => go(() => bulPlay({ ...opt, lvl: opt.lvl + 1 }, back));
    $('#again').onclick = () => go(() => bulPlay(opt, back));
    $('#fin').onclick = () => go(back);
  };

  heartsUI();
  wake();
}
