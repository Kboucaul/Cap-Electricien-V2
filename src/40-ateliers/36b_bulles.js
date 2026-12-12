/**
 * Bulles de mots
 *
 * Jeu de vocabulaire inspiré de « Bubble Word Go » : des bulles de mots tombent,
 * on touche deux bulles qui vont ensemble pour les fusionner, et un groupe complet
 * éclate en révélant son thème.
 *
 * Les thèmes restent cachés jusqu'à ce que le groupe soit complet.
 * 10 mondes de 40 niveaux : 400 niveaux. Tous les 5 niveaux un chrono,
 * niveaux 20 et 40 = boss. Plus un défi du jour et une partie libre.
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
const BUL_PER = 40; // niveaux par monde

/** Forme d'un niveau d'un monde : nombre de groupes, mots par groupe, chrono, boss. */
function bulShape(L) {
  const boss = L % 20 === 0,
    chrono = L % 5 === 0 && !boss;
  const g = L <= 3 ? 3 : L <= 16 ? 4 : L <= 30 ? 5 : 6;
  const w = L <= 8 ? 3 : 4;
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

/** Les 400 niveaux, calculés une fois (toujours les mêmes). */
let BUL_PLAN = null;
function bulPlan() {
  if (BUL_PLAN) return BUL_PLAN;
  return (BUL_PLAN = withSeed(7202, () => {
    const use = new Map();
    return BUL_WORLDS.map((W, wi) =>
      Array.from({ length: BUL_PER }, (_, i) => {
        const L = i + 1,
          sh = bulShape(L),
          trap = sh.boss ? 2 : L >= 9 ? 1 : 0;
        return { ...sh, world: wi, L, groups: bulPick(sh.g, sh.w, W.f, use, trap) };
      })
    );
  }));
}

function bulState() {
  if (!S.bul || S.bul.v !== 3) {
    // version 3 : un seul mode ; les niveaux déjà réussis sont gardés
    const o = S.bul || {};
    S.bul = { v: 3, done: { ...(o.T || {}), ...(o.H || {}) }, daily: o.daily || {} };
  }
  return S.bul;
}
const bulDone = w => Object.keys(bulState().done).filter(k => k.startsWith(w + '-')).length;
const bulStars = w =>
  Object.entries(bulState().done)
    .filter(([k]) => w == null || k.startsWith(w + '-'))
    .reduce((a, [, s]) => a + s, 0);
const bulWorldOpen = w => w === 0 || (isPro() && bulDone(w - 1) >= 10);
const bulLevelOpen = (w, L) =>
  bulWorldOpen(w) &&
  (isPro() || L <= FREE.bulLevels) &&
  (L === 1 || bulState().done[`${w}-${L - 1}`] != null);

// ---------- Accueil du jeu ----------
function bulHome(back = home) {
  const B = bulState(),
    nW = BUL_THEMES.reduce((a, t) => a + t.w.length, 0),
    total = BUL_WORLDS.length * BUL_PER,
    done = Object.keys(B.done).length,
    d = today(),
    dd = B.daily[d];
  app.innerHTML = `<div class="wrap" style="--c:#1565c0;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead bul-h"><h2>Bulles de mots</h2><p style="margin:6px 0 0;font-weight:700">Des bulles tombent : relie d'un trait du doigt les mots qui vont ensemble. Un groupe complet éclate et révèle son thème.</p>
 <div class="ascstats"><div><b>${done}/${total}</b><small>niveaux</small></div><div><b>${bulStars()}</b><small>étoiles / ${total * 3}</small></div><div><b>${BUL_THEMES.length}</b><small>thèmes · ${nW} mots</small></div></div></header>
 <div class="games" style="margin-top:12px">
  <button class="game big" id="gD"><span class="gi">${ic('sun')}</span><span><b>Défi du jour${dd != null ? ' · fait ' + '★'.repeat(dd) : ''}</b><small>5 thèmes cachés, les mêmes pour tout le monde aujourd'hui</small></span></button>
 </div>
 <h3 class="sec" style="font-size:24px">Les 10 mondes</h3>
 <div class="bworlds">${BUL_WORLDS.map((W, wi) => {
   const open = bulWorldOpen(wi),
     n = bulDone(wi);
   return `<button class="bworld${open ? '' : ' lock'}" data-w="${wi}" ${open ? '' : 'disabled'}><b>${wi + 1}. ${esc(W.n)}</b><span class="bar"><i style="width:${(n / BUL_PER) * 100}%"></i></span><small>${open ? `${n}/${BUL_PER} niveaux · ${bulStars(wi)} ★` : `finis 10 niveaux du monde ${wi} pour ouvrir`}</small></button>`;
 }).join('')}</div>
 <div class="games" style="margin-top:12px"><button class="game" id="gF"><span class="gi">${ic('shuffle')}</span><span><b>Partie libre</b><small>des thèmes au hasard parmi les ${BUL_THEMES.length}, à l'infini</small></span></button></div>
 <div class="note" style="margin-top:12px"><b>Comment jouer</b><ul style="margin:6px 0 0;padding-left:20px;line-height:1.6"><li>Pose le doigt sur une bulle et glisse jusqu'à une autre du même thème : elles fusionnent quand tu relâches.</li><li>Pour enchaîner tout un groupe d'un seul trait, arrête-toi un instant sur chaque bulle.</li><li>Tu peux aussi toucher une bulle, puis l'autre.</li><li>Une erreur coûte un cœur ; à 0 cœur, le niveau est perdu.</li><li>Tous les 5 niveaux : contre la montre. Niveaux 20 et 40 : le boss, avec des thèmes pièges et 3 cœurs.</li><li>Un monde s'ouvre quand tu as fini 10 niveaux du précédent.</li></ul></div></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-w]').forEach(b => (b.onclick = () => go(() => bulWorld(+b.dataset.w, () => bulHome(back)))));
  if (!isPro())
    $$('[data-w]').forEach(b => +b.dataset.w > 0 && lockBtn(b, 'les autres mondes', () => bulHome(back)));
  $('#gD').onclick = () => go(() => bulDaily(() => bulHome(back)));
  $('#gF').onclick = () =>
    go(() => {
      const play = () =>
        bulPlay({ title: 'Partie libre', groups: bulPick(5, 4, null, new Map(), 1) }, () => bulHome(back), {
          again: play
        });
      play();
    });
}

function bulWorld(wi, back) {
  const W = BUL_WORLDS[wi],
    plan = bulPlan()[wi],
    B = bulState();
  app.innerHTML = `<div class="wrap" style="--c:#1565c0;--on:#fff"><button class="back" id="bk">${ic('back')} Les mondes</button>
 <header class="mhead bul-h"><h2>Monde ${wi + 1} · ${esc(W.n)}</h2><p style="margin:6px 0 0;font-weight:700">${bulDone(wi)}/${BUL_PER} niveaux · ${bulStars(wi)} ★</p></header>
 <div class="blevels">${plan
   .map(lv => {
     const st = B.done[`${wi}-${lv.L}`],
       open = bulLevelOpen(wi, lv.L);
     return `<button class="blv${st != null ? ' done' : ''}${lv.boss ? ' boss' : ''}${lv.chrono ? ' chrono' : ''}" data-l="${lv.L}" ${open ? '' : 'disabled'}><b>${lv.L}</b><small>${lv.boss ? 'BOSS' : lv.chrono ? 'chrono' : lv.groups.length + '×' + lv.w}</small><i>${st != null ? '★'.repeat(st) + '☆'.repeat(3 - st) : ''}</i></button>`;
   })
   .join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-l]').forEach(b => (b.onclick = () => go(() => bulPlayLevel(wi, +b.dataset.l, back))));
  if (!isPro())
    $$('[data-l]').forEach(
      b => +b.dataset.l > FREE.bulLevels && lockBtn(b, 'les niveaux suivants', () => bulWorld(wi, back))
    );
}

function bulPlayLevel(wi, L, back) {
  const lv = bulPlan()[wi][L - 1],
    B = bulState();
  bulPlay(
    {
      title: `Niveau ${L}`,
      sub: `Monde ${wi + 1}`,
      groups: lv.groups,
      chrono: lv.chrono ? 12 * lv.groups.length * lv.w : 0,
      boss: lv.boss
    },
    () => bulWorld(wi, back),
    {
      win: stars => {
        const k = `${wi}-${L}`;
        B.done[k] = Math.max(B.done[k] || 0, stars);
      },
      next:
        L < BUL_PER
          ? () => bulPlayLevel(wi, L + 1, back)
          : wi + 1 < BUL_WORLDS.length
            ? () => bulWorld(wi + 1, back)
            : null,
      again: () => bulPlayLevel(wi, L, back)
    }
  );
}

function bulDaily(back) {
  const d = today(),
    seed = +d.replace(/\D/g, ''),
    groups = withSeed(seed, () => bulPick(5, 4, null, new Map(), 1)),
    B = bulState();
  bulPlay({ title: 'Défi du jour', groups }, back, {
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
   <div class="alt"><b>${esc(opt.title)}</b><small>${opt.sub ? opt.sub + ' · ' : ''}${opt.boss ? 'BOSS · ' : ''}${groups.length} groupes de ${W}</small></div>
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
  const total = groups.length * W;
  const r0 = Math.max(32, Math.min(58, Math.sqrt((0.5 * BW * BH) / (total * Math.PI))));
  const radius = n => (n.ws.length === 1 ? r0 : Math.min(r0 * (1 + 0.2 * (n.ws.length - 1)), BW / 2.6));
  const label = n =>
    n.ws.length === 1
      ? `<span>${esc(n.ws[0])}</span>`
      : `<span class="ws">${n.ws.map(esc).join('<br>')}</span><small>${n.ws.length}/${W}</small>`;
  const draw = n => {
    n.r = radius(n);
    n.el.style.width = n.el.style.height = 2 * n.r + 'px';
    // taille du texte : assez grande, mais le mot le plus long doit tenir sur une ligne
    const grp = n.ws.length > 1,
      longest = Math.max(
        ...n.ws
          .join(' ')
          .split(/\s+/)
          .map(w => w.length)
      ),
      fit = (n.r * 2 * 0.8) / (longest * 0.6);
    n.el.style.fontSize = Math.max(8.5, Math.min(grp ? 13 : 16, n.r * (grp ? 0.22 : 0.31), fit)) + 'px';
    n.el.innerHTML = label(n);
    n.el.classList.toggle('grp', grp);
    // une bulle seule est toujours bleue : la couleur ne doit pas trahir le thème
    n.el.style.setProperty('--h', grp ? groups[n.g].hue : 205);
  };
  const place = n =>
    (n.el.style.transform = `translate(${Math.round(n.x - n.r)}px, ${Math.round(n.y - n.r)}px)`);
  const make = (g, ws) => {
    const el = document.createElement('button');
    el.className = 'bbl';
    const n = { id: nid++, g, ws, el, x: 0, y: 0, vx: 0, vy: 0, r: r0 };
    // au clavier (Entrée / Espace) : même logique qu'un toucher
    el.onclick = e => e.detail === 0 && tap(n);
    el.onanimationend = e => e.animationName === 'bubHint' && el.classList.remove('hint');
    box.append(el);
    draw(n);
    nodes.push(n);
    return n;
  };
  groups.forEach((g, i) => (g.hue = Math.round((i * 360) / groups.length + 200) % 360));
  const start = shuf(groups.flatMap((g, i) => g.words.map(w => [i, [w]])));
  start.forEach(([g, ws], k) => {
    const n = make(g, ws);
    n.x = n.r + Math.random() * (BW - 2 * n.r);
    n.y = -n.r - k * (BH / start.length) * 0.9 - Math.random() * 30;
    place(n);
  });

  // --- physique : gravité, rebonds, pas de chevauchement ---
  let drag = null; // geste en cours (voir plus bas) : les bulles restent immobiles pendant ce temps
  const stepPhys = () => {
    if (drag) return 0;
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
  const complete = n => n.ws.length === W;
  /** Relie la bulle a à la bulle n : fusion si même thème, sinon erreur. Renvoie true si fusion. */
  const link = (a, n) => {
    if (a.g === n.g) {
      // fusion : la bulle atteinte absorbe la première
      n.ws = [...n.ws, ...a.ws];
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
      return true;
    }
    errors++;
    hearts--;
    bump(false, 0);
    [a, n].forEach(x => {
      x.el.classList.remove('shake');
      void x.el.offsetWidth;
      x.el.classList.add('shake');
    });
    heartsUI();
    toast(`Raté : « ${a.ws[0]} » et « ${n.ws[0]} » ne vont pas ensemble.`);
    if (hearts <= 0) setTimeout(() => finish(false), 500);
    return false;
  };
  const unselect = () => {
    if (sel) sel.el.classList.remove('sel');
    sel = null;
  };
  // toucher une bulle puis une autre marche toujours (accessibilité, petits écrans)
  const tap = n => {
    if (over || n.done) return;
    if (!sel) {
      sel = n;
      n.el.classList.add('sel');
      return;
    }
    if (sel === n) return unselect();
    const a = sel;
    unselect();
    link(a, n);
  };

  // --- glisser le doigt d'une bulle à l'autre ---
  // On relie en relâchant le doigt sur une bulle, ou en s'y arrêtant un instant (DWELL)
  // pour enchaîner tout un groupe d'un seul geste. Passer vite sur une bulle ne compte pas.
  const DWELL = 260;
  const trail = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  trail.setAttribute('class', 'bub-trail');
  trail.innerHTML = '<line/>';
  box.append(trail);
  const line = trail.firstChild;
  const at = e => {
    const r = box.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const hit = p => nodes.find(n => !n.done && Math.hypot(n.x - p.x, n.y - p.y) < n.r * 0.85);
  const drawTrail = p => {
    if (!drag) return trail.classList.remove('on');
    trail.classList.add('on');
    line.setAttribute('x1', drag.cur.x);
    line.setAttribute('y1', drag.cur.y);
    line.setAttribute('x2', p.x);
    line.setAttribute('y2', p.y);
  };
  const aim = n => {
    if (!drag || drag.aim === n) return;
    clearTimeout(drag.timer);
    if (drag.aim) drag.aim.el.classList.remove('aim');
    drag.aim = n;
    if (n) {
      n.el.classList.add('aim');
      drag.timer = setTimeout(() => connect(n), DWELL);
    }
  };
  const endDrag = () => {
    if (!drag) return;
    clearTimeout(drag.timer);
    if (drag.aim) drag.aim.el.classList.remove('aim');
    drag.cur.el.classList.remove('sel');
    drag = null;
    trail.classList.remove('on');
    wake();
  };
  /** Relie la bulle de départ à n ; si c'est juste et que le groupe continue, n devient le départ. */
  const connect = n => {
    if (!drag || over || n.done || n === drag.cur) return;
    const a = drag.cur;
    clearTimeout(drag.timer);
    n.el.classList.remove('aim');
    drag.aim = null;
    a.el.classList.remove('sel');
    unselect();
    drag.linked = true;
    if (link(a, n) && !n.done) {
      drag.cur = n;
      n.el.classList.add('sel');
    } else endDrag();
  };
  box.addEventListener('pointerdown', e => {
    if (over) return;
    const p = at(e),
      n = hit(p);
    if (!n) return;
    e.preventDefault();
    drag = { cur: n, start: p, linked: false, moved: false, aim: null, timer: 0 };
    n.el.classList.add('sel');
    box.setPointerCapture(e.pointerId);
  });
  box.addEventListener('pointermove', e => {
    if (!drag || over) return;
    const p = at(e);
    if (Math.hypot(p.x - drag.start.x, p.y - drag.start.y) > 12) drag.moved = true;
    const n = hit(p);
    aim(n && n !== drag.cur ? n : null);
    drawTrail(p);
  });
  box.addEventListener('pointerup', e => {
    if (!drag) return;
    const n = hit(at(e)),
      d = drag;
    if (n && n !== d.cur) connect(n);
    else if (!d.moved && !d.linked) {
      // pas de glissé : c'est un simple toucher
      endDrag();
      return tap(d.cur);
    }
    endDrag();
  });
  box.addEventListener('pointercancel', endDrag);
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
    $$('.bbl.hint', box).forEach(x => x.classList.remove('hint'));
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
