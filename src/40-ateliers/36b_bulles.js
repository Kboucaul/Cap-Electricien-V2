/**
 * Bulles de mots
 *
 * Jeu de vocabulaire inspiré de « Bubble Word Go » : des bulles de mots tombent,
 * on touche deux bulles qui vont ensemble pour les fusionner, et un groupe complet
 * éclate en révélant son thème.
 *
 * Deux modes (avec les bulles des thèmes / thèmes cachés), chacun avec 10 mondes
 * de 20 niveaux : 400 niveaux en tout. Niveaux 5, 10, 15 = chrono, niveau 20 = boss.
 * Plus un défi du jour et une partie libre.
 */

// Thèmes trop proches pour être dans la même partie
const BUL_CONFLICTS = [
  ["Commandes d'éclairage", "Montages d'éclairage"],
  ['Démarrages de moteur', 'Couplages'],
  ["Parties d'un câble", "Types d'âme"],
  ['Volumes de la salle de bains', "Zones d'environnement"],
  ['Sensibilités des différentiels', 'Calibres de protection'],
  ['Équipements de protection individuelle', 'Travail en hauteur'],
  ['Valeurs en alternatif', "Plaque signalétique d'un moteur"],
  ['Types de puissance', "Plaque signalétique d'un moteur"],
  ['Pneumatique', 'Pompe à chaleur'],
  ['Préactionneurs', 'Pneumatique'],
  ['Températures de couleur', "Grandeurs de l'éclairage"],
  ["Générateurs d'électricité", "Stockage de l'énergie"],
  ["Outils de l'électricien", 'Outillage électroportatif'],
  ["Outils de l'électricien", 'Outils de tirage et de connexion'],
  ['Unités', 'Unités physiques'],
  ['Grandeurs électriques', 'Grandeurs physiques'],
  ['Calibres de protection', 'Pouvoirs de coupure']
];

// Contrôle au chargement : un mot ne doit appartenir qu'à un seul thème.
(() => {
  const seen = new Map();
  for (const t of BUL_THEMES)
    for (const w of t.w) {
      const k = w.toLowerCase();
      if (seen.has(k)) console.warn(`Bulles : « ${w} » est dans « ${seen.get(k)} » et « ${t.n} »`);
      seen.set(k, t.n);
    }
})();

const BUL_WORLDS = [
  { n: 'Les bases', f: ['elt', 'sci', 'mes'] },
  { n: 'Le logement', f: ['hab', 'cab', 'ecl'] },
  { n: 'Les protections', f: ['prot', 'cab'] },
  { n: 'La sécurité', f: ['sec'] },
  { n: 'Mesures et calculs', f: ['mes', 'sci', 'elt'] },
  { n: "L'industrie", f: ['ind'] },
  { n: 'Les énergies', f: ['ene'] },
  { n: 'Communication et GTB', f: ['com', 'hab'] },
  { n: 'Le métier', f: ['doc', 'mai', 'gen'] },
  { n: 'Le grand mélange', f: null }
];
const BUL_PER = 20; // niveaux par monde

/** Forme d'un niveau d'un monde : nombre de groupes, mots par groupe, chrono, boss. */
function bulShape(L, themes) {
  const boss = L === BUL_PER,
    chrono = L % 5 === 0 && !boss;
  let g = L <= 3 ? 3 : L <= 7 ? 4 : L <= 15 ? (L <= 11 ? 4 : 5) : 6;
  const w = L <= 7 ? 3 : 4;
  if (themes) g = Math.min(g, 5);
  return { g, w, boss, chrono };
}

const clashB = (a, b) => BUL_CONFLICTS.some(([x, y]) => (a.n === x && b.n === y) || (a.n === y && b.n === x));

/**
 * Choisit g thèmes : d'abord ceux de la famille du monde, puis les autres,
 * en prenant en priorité les thèmes les moins vus (use) pour tout faire tourner.
 */
function bulPick(g, w, fams, use, trap) {
  const pool = BUL_THEMES.filter(t => t.w.length >= w);
  const score = t => (use.get(t) || 0) + Math.random() * 0.9;
  const out = [];
  const add = t => {
    if (out.length >= g || out.includes(t) || out.some(p => clashB(p, t))) return;
    out.push(t);
  };
  const mine = fams ? pool.filter(t => fams.includes(t.f)) : pool;
  const nMine = fams ? Math.ceil(g * 0.6) : g;
  mine
    .slice()
    .sort((a, b) => score(a) - score(b))
    .forEach(t => out.length < nMine && add(t));
  // piège : un ou deux thèmes de plus dans la même famille qu'un thème déjà choisi
  if (trap && out.length) {
    const f = out[0].f;
    pool
      .filter(t => t.f === f)
      .sort((a, b) => score(a) - score(b))
      .slice(0, trap)
      .forEach(add);
  }
  pool
    .slice()
    .sort((a, b) => score(a) - score(b))
    .forEach(add);
  out.forEach(t => use.set(t, (use.get(t) || 0) + 1));
  return shuf(out).map(t => ({ t, words: shuf(t.w.slice()).slice(0, w) }));
}

/** Les 200 niveaux d'un mode, calculés une fois (toujours les mêmes). */
const BUL_PLANS = {};
function bulPlan(themes) {
  const key = themes ? 'T' : 'H';
  if (BUL_PLANS[key]) return BUL_PLANS[key];
  return (BUL_PLANS[key] = withSeed(themes ? 7101 : 7202, () => {
    const use = new Map();
    return BUL_WORLDS.map((W, wi) =>
      Array.from({ length: BUL_PER }, (_, i) => {
        const L = i + 1,
          sh = bulShape(L, themes),
          trap = sh.boss ? 2 : L >= 8 ? 1 : 0;
        return { ...sh, world: wi, L, groups: bulPick(sh.g, sh.w, W.f, use, trap) };
      })
    );
  }));
}

function bulState() {
  if (!S.bul || !S.bul.v) S.bul = { v: 2, T: {}, H: {}, daily: {} };
  return S.bul;
}
const bulDone = (m, w) => Object.keys(bulState()[m]).filter(k => k.startsWith(w + '-')).length;
const bulStars = (m, w) =>
  Object.entries(bulState()[m])
    .filter(([k]) => w == null || k.startsWith(w + '-'))
    .reduce((a, [, s]) => a + s, 0);
const bulWorldOpen = (m, w) => w === 0 || bulDone(m, w - 1) >= 10;
const bulLevelOpen = (m, w, L) => bulWorldOpen(m, w) && (L === 1 || bulState()[m][`${w}-${L - 1}`] != null);

// ---------- Accueil du jeu ----------
function bulHome(back = home) {
  const B = bulState(),
    m = B.mode || 'T',
    themes = m === 'T',
    nW = BUL_THEMES.reduce((a, t) => a + t.w.length, 0),
    total = BUL_WORLDS.length * BUL_PER,
    done = Object.keys(B[m]).length,
    d = today(),
    dd = B.daily[d];
  app.innerHTML = `<div class="wrap" style="--c:#1565c0;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead bul-h"><h2>Bulles de mots</h2><p style="margin:6px 0 0;font-weight:700">Des bulles tombent : touche deux mots qui vont ensemble pour les fusionner. Un groupe complet éclate et révèle son thème.</p>
 <div class="ascstats"><div><b>${done}/${total}</b><small>niveaux</small></div><div><b>${bulStars(m)}</b><small>étoiles / ${total * 3}</small></div><div><b>${BUL_THEMES.length}</b><small>thèmes · ${nW} mots</small></div></div></header>
 <div class="seg" role="tablist" style="margin-top:14px"><button class="${themes ? 'on' : ''}" data-m="T">Avec les thèmes</button><button class="${themes ? '' : 'on'}" data-m="H">Thèmes cachés</button></div>
 <p class="muted" style="margin:6px 2px 0">${themes ? 'Les bulles jaunes des thèmes tombent avec les mots : relie chaque mot à son thème.' : 'Pour les experts : trouve seul les mots qui vont ensemble, le thème se révèle à la fin du groupe.'}</p>
 <div class="games" style="margin-top:12px">
  <button class="game big" id="gD"><span class="gi">${ic('sun')}</span><span><b>Défi du jour${dd != null ? ' · fait ' + '★'.repeat(dd) : ''}</b><small>5 thèmes cachés, les mêmes pour tout le monde aujourd'hui</small></span></button>
 </div>
 <h3 class="sec" style="font-size:24px">Les 10 mondes</h3>
 <div class="bworlds">${BUL_WORLDS.map((W, wi) => {
   const open = bulWorldOpen(m, wi),
     n = bulDone(m, wi);
   return `<button class="bworld${open ? '' : ' lock'}" data-w="${wi}" ${open ? '' : 'disabled'}><b>${wi + 1}. ${esc(W.n)}</b><span class="bar"><i style="width:${(n / BUL_PER) * 100}%"></i></span><small>${open ? `${n}/${BUL_PER} niveaux · ${bulStars(m, wi)} ★` : `finis 10 niveaux du monde ${wi} pour ouvrir`}</small></button>`;
 }).join('')}</div>
 <div class="games" style="margin-top:12px"><button class="game" id="gF"><span class="gi">${ic('shuffle')}</span><span><b>Partie libre</b><small>des thèmes au hasard parmi les ${BUL_THEMES.length}, à l'infini</small></span></button></div>
 <div class="note" style="margin-top:12px"><b>Comment jouer</b><ul style="margin:6px 0 0;padding-left:20px;line-height:1.6"><li>Touche une bulle, puis une autre du même thème : elles fusionnent.</li><li>Une erreur coûte un cœur ; à 0 cœur, le niveau est perdu.</li><li>Niveaux 5, 10 et 15 : contre la montre. Niveau 20 : le boss, avec des thèmes pièges et 3 cœurs.</li><li>Un monde s'ouvre quand tu as fini 10 niveaux du précédent.</li></ul></div></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-m]').forEach(b => (b.onclick = () => ((B.mode = b.dataset.m), save(), bulHome(back))));
  $$('[data-w]').forEach(b => (b.onclick = () => go(() => bulWorld(m, +b.dataset.w, () => bulHome(back)))));
  $('#gD').onclick = () => go(() => bulDaily(() => bulHome(back)));
  $('#gF').onclick = () =>
    go(() => {
      const play = () =>
        bulPlay(
          { themes, title: 'Partie libre', groups: bulPick(themes ? 4 : 5, 4, null, new Map(), 1) },
          () => bulHome(back),
          { again: play }
        );
      play();
    });
}

function bulWorld(m, wi, back) {
  const W = BUL_WORLDS[wi],
    plan = bulPlan(m === 'T')[wi],
    B = bulState();
  app.innerHTML = `<div class="wrap" style="--c:#1565c0;--on:#fff"><button class="back" id="bk">${ic('back')} Les mondes</button>
 <header class="mhead bul-h"><h2>Monde ${wi + 1} · ${esc(W.n)}</h2><p style="margin:6px 0 0;font-weight:700">${m === 'T' ? 'Avec les thèmes' : 'Thèmes cachés'} · ${bulDone(m, wi)}/${BUL_PER} niveaux · ${bulStars(m, wi)} ★</p></header>
 <div class="blevels">${plan
   .map(lv => {
     const st = B[m][`${wi}-${lv.L}`],
       open = bulLevelOpen(m, wi, lv.L);
     return `<button class="blv${st != null ? ' done' : ''}${lv.boss ? ' boss' : ''}${lv.chrono ? ' chrono' : ''}" data-l="${lv.L}" ${open ? '' : 'disabled'}><b>${lv.L}</b><small>${lv.boss ? 'BOSS' : lv.chrono ? 'chrono' : lv.groups.length + '×' + lv.w}</small><i>${st != null ? '★'.repeat(st) + '☆'.repeat(3 - st) : ''}</i></button>`;
   })
   .join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-l]').forEach(b => (b.onclick = () => go(() => bulPlayLevel(m, wi, +b.dataset.l, back))));
}

function bulPlayLevel(m, wi, L, back) {
  const lv = bulPlan(m === 'T')[wi][L - 1],
    B = bulState();
  bulPlay(
    {
      themes: m === 'T',
      title: `Niveau ${L}`,
      sub: `Monde ${wi + 1}`,
      groups: lv.groups,
      chrono: lv.chrono ? 12 * lv.groups.length * (lv.w + (m === 'T' ? 1 : 0)) : 0,
      boss: lv.boss
    },
    () => bulWorld(m, wi, back),
    {
      win: stars => {
        const k = `${wi}-${L}`;
        B[m][k] = Math.max(B[m][k] || 0, stars);
      },
      next:
        L < BUL_PER
          ? () => bulPlayLevel(m, wi, L + 1, back)
          : wi + 1 < BUL_WORLDS.length
            ? () => bulWorld(m, wi + 1, back)
            : null,
      again: () => bulPlayLevel(m, wi, L, back)
    }
  );
}

function bulDaily(back) {
  const d = today(),
    seed = +d.replace(/\D/g, ''),
    groups = withSeed(seed, () => bulPick(5, 4, null, new Map(), 1)),
    B = bulState();
  bulPlay({ themes: false, title: 'Défi du jour', groups }, back, {
    win: stars => (B.daily[d] = Math.max(B.daily[d] || 0, stars)),
    again: () => bulDaily(back)
  });
}

// ---------- Une partie ----------
function bulPlay(opt, back, hooks = {}) {
  const groups = opt.groups.map(g => ({ ...g })),
    W = groups[0].words.length;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hearts = opt.boss ? 3 : 4,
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
   <div class="alt"><b>${esc(opt.title)}</b><small>${opt.sub ? opt.sub + ' · ' : ''}${opt.boss ? 'BOSS · ' : ''}${opt.themes ? 'avec les thèmes' : 'thèmes cachés'} · ${groups.length} groupes de ${W}</small></div>
   <div class="hearts" id="hearts"></div></div>
  ${opt.chrono ? `<div class="altbar bub-time"><i id="tbar" style="width:100%"></i></div>` : ''}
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
    if (over || n.done) return;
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
        n.done = true;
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
    const live = nodes.filter(n => !n.done),
      left = [...new Set(live.map(n => n.g))],
      g = pick(left),
      two = live.filter(n => n.g === g).slice(0, 2);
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
    clearInterval(timer);
    go(back);
  };

  // --- contre la montre ---
  let timer = 0;
  if (opt.chrono) {
    const t0 = Date.now(),
      T = opt.chrono * 1000;
    timer = setInterval(() => {
      const bar = $('#tbar');
      if (!bar || over) return clearInterval(timer);
      const left = Math.max(0, 1 - (Date.now() - t0) / T);
      bar.style.width = left * 100 + '%';
      bar.classList.toggle('low', left < 0.25);
      if (left <= 0) {
        clearInterval(timer);
        finish(false, 'Temps écoulé !');
      }
    }, 200);
  }

  // --- fin de niveau ---
  const finish = (win, why) => {
    if (over) return;
    over = true;
    clearInterval(timer);
    const stars = !win ? 0 : errors + hints === 0 ? 3 : errors + hints <= 2 ? 2 : 1;
    if (win) {
      if (hooks.win) hooks.win(stars);
      bump(true, 5 * groups.length + (opt.boss ? 20 : 0));
    }
    save();
    const corr = groups
      .map(
        g =>
          `<div class="bf" style="--h:${g.hue}"><b>${esc(g.t.n)}</b><span>${g.words.map(esc).join(' · ')}</span><small>${esc(g.t.d)}</small></div>`
      )
      .join('');
    app.innerHTML = `<div class="wrap player"><div class="card res"><h2>${win ? (stars === 3 ? 'Parfait !' : opt.boss ? 'Boss vaincu !' : 'Niveau réussi !') : why || 'Plus de cœurs !'}</h2>
   ${win ? `<div class="bstars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'on' : ''}">★</span>`).join('')}</div>` : ''}
   <p style="font-weight:700">${errors} erreur${errors > 1 ? 's' : ''} · ${hints} indice${hints > 1 ? 's' : ''}</p>
   <div class="acts" style="justify-content:center">${win && hooks.next ? `<button class="btn y" id="next">Niveau suivant →</button>` : ''}${hooks.again ? `<button class="btn${win ? ' ghost' : ' y'}" id="again">${win ? 'Rejouer' : 'Réessayer'}</button>` : ''}<button class="btn ghost" id="fin">Terminer</button></div></div>
   <h3 class="sec" style="font-size:24px">La correction</h3><div class="bub-found">${corr}</div></div>`;
    const nx = $('#next');
    if (nx) nx.onclick = () => go(hooks.next);
    const ag = $('#again');
    if (ag) ag.onclick = () => go(hooks.again);
    $('#fin').onclick = () => go(back);
  };

  heartsUI();
  wake();
}
