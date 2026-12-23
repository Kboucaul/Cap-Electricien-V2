/**
 * Banc de câblage et platine de dépannage
 *
 * Liste des montages, banc interactif (outils, mesures, journal) et dépannage sur platine.
 */

IC.probe = '<path d="M4 20l6-6"/><path d="M10 14l7-7 3 3-7 7z"/><path d="M15 5l4 4"/>';
IC.hand =
  '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6"/><path d="M11 11V4a1.5 1.5 0 0 1 3 0v7"/><path d="M14 11V5.5a1.5 1.5 0 0 1 3 0V13"/><path d="M17 12a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L8 15"/>';
IC.target = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>';
const CATS = [
  ['Énergies', 'Énergies : PV, IRVE, GTB', 'Injection photovoltaïque, recharge de voiture, pilotage GTB'],
  ['Habitat', 'Habitat', 'Éclairage, prises, minuterie, chauffe-eau…'],
  ['Industrie', 'Industrie : la commande', 'Contacteurs, auto-maintien, verrouillage, signalisation'],
  ['Moteurs', 'Moteurs triphasés', 'Puissance, sens de rotation, couplage étoile/triangle']
];

// ---------- pannes de platine ----------
function platineFaults(cid) {
  const C = CIRCUITS[cid];
  if (C._faults) return C._faults;
  const W = wiresFromNets(C),
    out = [],
    lab = id => (C.dev.find(d => d.id === id) || {}).lab || id;
  const wdesc = w =>
    `${lab(w.a.split('.')[0])} (${w.a.split('.')[1]}) → ${lab(w.b.split('.')[0])} (${w.b.split('.')[1]})`;
  const tryF = f => {
    const e = runTest(C, f.wires || W, { faults: f.faults || {} });
    if (e.length) {
      f.sym = e[0];
      out.push(f);
    }
  };
  W.forEach((w, i) => {
    tryF({
      k: 'open',
      ans: { w: [i] },
      faults: { wireOpen: new Set([i]) },
      txt: `Le fil ${wdesc(w)} était desserré dans sa borne : aucun contact. Au voltmètre, on lit toute la tension entre ses deux extrémités.`
    });
    if (w.c !== 'PE')
      tryF({
        k: 'loose',
        ans: { w: [i] },
        faults: { wireR: { [i]: 600 } },
        txt: `Le fil ${wdesc(w)} était mal serré : mauvais contact (environ 600 Ω). La tension chute dans la borne, qui chauffe : risque d'incendie !`
      });
    if (w.c === 'N' && /^(Q|Q1|Q2)\.N$/.test(w.b)) {
      const w2 = W.map((x, j) => (j === i ? { ...x, b: x.b.replace('.N', '.PE') } : x));
      tryF({
        k: 'npe',
        ans: { w: [i] },
        wires: w2,
        txt: `Le neutre (${wdesc(w)}) était raccordé sur la barrette de TERRE au lieu du neutre : le courant revient par la terre et le différentiel déclenche.`
      });
    }
  });
  // inversions de deux fils sur un même appareil
  const byDev = {};
  W.forEach((w, i) =>
    [
      ['a', w.a],
      ['b', w.b]
    ].forEach(([e, t]) => {
      const d = t.split('.')[0];
      (byDev[d] = byDev[d] || []).push([i, e, t]);
    })
  );
  for (const [d, L] of Object.entries(byDev))
    for (let x = 0; x < L.length; x++)
      for (let y = x + 1; y < L.length; y++) {
        const [i, ei, ti] = L[x],
          [j, ej, tj] = L[y];
        if (ti === tj || i === j) continue;
        const w2 = W.map(w => ({ ...w }));
        w2[i][ei] = tj;
        w2[j][ej] = ti;
        tryF({
          k: 'swap',
          ans: { w: [i, j] },
          wires: w2,
          txt: `Deux fils étaient inversés sur ${lab(d)} : bornes ${ti.split('.')[1]} et ${tj.split('.')[1]}.`
        });
      }
  for (const d of C.dev) {
    if (d.ty === 'lamp')
      tryF({
        k: 'burnt',
        ans: { d: d.id },
        faults: { dev: { [d.id]: 'burnt' } },
        txt: `${d.lab} était grillée : filament coupé. À l'ohmmètre, on lit OL entre ses bornes au lieu d'environ 880 Ω.`
      });
    if (['sw', 'vv', 'bp', 'bpnc', 'sw2'].includes(d.ty))
      tryF({
        k: 'hs',
        ans: { d: d.id },
        faults: { dev: { [d.id]: 'hs' } },
        txt: `Le contact de ${d.lab} était défectueux : il ne se fermait plus. À l'ohmmètre (hors tension), pas de continuité quand on l'actionne.`
      });
    if (['tl', 'km', 'kmi', 'km3', 'cjn'].includes(d.ty))
      tryF({
        k: 'coil',
        ans: { d: d.id },
        faults: { dev: { [d.id]: 'coil' } },
        txt: `La bobine de ${d.lab} était coupée : on mesure bien 230 V entre A1 et A2, mais il ne colle pas. À l'ohmmètre : OL.`
      });
    if (['lamp', 'ce', 'mvol', 'm3'].includes(d.ty))
      tryF({
        k: 'isol',
        ans: { d: d.id },
        faults: { dev: { [d.id]: 'isol' } },
        txt: `Défaut d'isolement dans ${d.lab} : la phase touche la carcasse. Le courant part à la terre et le différentiel 30 mA déclenche.`
      });
  }
  return (C._faults = out);
}
function symptom(m) {
  if (/différentiel/.test(m))
    return /neutres mélangés/.test(m)
      ? "Le client : « Dès qu'on allume, les DEUX différentiels sautent. »"
      : 'Le client : « Le différentiel saute, je ne comprends pas pourquoi. »';
  if (/Fusible|fusible/.test(m))
    return "Le client : « Ça a claqué dans l'armoire et le moteur ne repart plus. »";
  if (/court-circuit/.test(m))
    return "Le client : « Le disjoncteur saute d'un coup, avec un petit claquement. »";
  if (/Surcharge/.test(m)) return 'Le client : « Le disjoncteur saute au bout de quelques secondes. »';
  return 'Ça ne fonctionne pas comme il faut. Normalement : ' + m.charAt(0).toLowerCase() + m.slice(1);
}
const platineCount = () => Object.keys(CIRCUITS).reduce((a, id) => a + platineFaults(id).length, 0);

// ---------- géométrie ----------
function layoutC(C) {
  if (C._L) return C._L;
  const pos = {};
  let x = 12,
    y = 16,
    rowH = 0,
    maxX = 360;
  for (const d of C.dev) {
    const T = termsOf(d),
      nt = Math.max(T.filter(t => t.s === 't').length, T.filter(t => t.s === 'b').length),
      w = Math.max(122, 26 + nt * 36),
      h = 66;
    if ((d.br || x + w > 352) && x > 12) {
      y += rowH + 88;
      x = 12;
      rowH = 0;
    }
    pos[d.id] = { x, y, w, h };
    x += w + 14;
    rowH = Math.max(rowH, h);
    maxX = Math.max(maxX, x);
  }
  const term = {};
  for (const d of C.dev) {
    const p = pos[d.id],
      T = termsOf(d);
    const ts = T.filter(t => t.s === 't'),
      bs = T.filter(t => t.s === 'b');
    ts.forEach((t, k) => (term[d.id + '.' + t.k] = { x: p.x + 20 + k * 36, y: p.y, s: 't', k: t.k }));
    bs.forEach((t, k) => (term[d.id + '.' + t.k] = { x: p.x + 20 + k * 36, y: p.y + p.h, s: 'b', k: t.k }));
  }
  return (C._L = { pos, term, W: Math.max(360, maxX), H: y + rowH + 46 });
}

// ---------- liste des montages ----------
function wireList(back = home, only, flt = 'all') {
  carnetAtelier('eclairage');
  const ids = only || Object.keys(CIRCUITS),
    all = Object.keys(CIRCUITS),
    n = platineCount(),
    ok = ids.filter(id => S.wiring[id]).length,
    pc = ids.length ? Math.round((ok / ids.length) * 100) : 0,
    free = id => isPro() || all.indexOf(id) < FREE.wiring,
    nx = cabNext(null, ids.filter(free).length ? ids : null);
  // aperçu : le matériel du montage (sans l'alimentation)
  const mat = (C, k = 3) => {
    const seen = new Set();
    return C.dev
      .filter(
        d => !['src', 'src3', 'wago', 'dj', 'linky'].includes(d.ty) && !seen.has(d.ty) && seen.add(d.ty)
      )
      .slice(0, k)
      .map(d => bacThumb(d))
      .join('');
  };
  const stars = C => `<span class="cab-st">${'★'.repeat(C.lvl)}<i>${'★'.repeat(3 - C.lvl)}</i></span>`;
  const card = id => {
    const C = CIRCUITS[id],
      d = !!S.wiring[id];
    return `<button class="cab-card${d ? ' done' : ''}" data-c="${id}"><div class="cab-th">${mat(C)}</div><div class="cab-tx"><b>${esc(C.t)}</b><small>${esc(C.but)}</small><span class="cab-ft">${stars(C)}${d ? '<em>✓ Réussi</em>' : '<em class="todo">À câbler</em>'}</span></div></button>`;
  };
  const ORD = ['Habitat', 'Industrie', 'Moteurs', 'Énergies'],
    cats = [...CATS]
      .sort((a, b) => ORD.indexOf(a[0]) - ORD.indexOf(b[0]))
      .filter(([k]) => ids.some(id => CIRCUITS[id].cat === k)),
    chip = (k, t) => `<button data-f="${k}" aria-pressed="${flt === k}">${t}</button>`,
    show = id => flt === 'all' || (flt === 'todo' ? !S.wiring[id] : CIRCUITS[id].cat === flt);
  const N = nx && CIRCUITS[nx];
  app.innerHTML = `<div class="wrap cab" style="--c:#2e7d32;--on:#fff"><svg width="0" height="0" style="position:absolute" aria-hidden="true">${BAC_DEFS}</svg><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="cab-hero"><div class="cab-ring" style="--p:${pc}"><b>${ok}<small>/${ids.length}</small></b></div><div><h2>Atelier de câblage</h2><p>Choisis un montage, câble-le sur le plan de travail, essaie-le sous tension, puis fais-le valider.</p></div></header>
 ${
   N
     ? `<button class="cab-next" data-c="${nx}"><span class="cab-nl">${ok ? 'Prochain défi' : 'Premier montage'}</span><div class="cab-th">${mat(N, 4)}</div><b>${esc(N.t)}</b><small>${esc(N.but)}</small><span class="cab-go">${S.wiring[nx] ? 'Refaire' : 'Câbler'} ›</span></button>`
     : ''
 }
 ${
   only
     ? ''
     : `<button class="cab-dep" id="dep"><span class="gi">${ic('wrench')}</span><span><b>Dépannage sur platine</b><small>Un montage déjà câblé cache une panne. Teste, mesure, trouve-la. · ${(S.platine || {}).n || 0} trouvée(s) sur ${n} possibles</small></span></button>`
 }
 <div class="cab-chips">${chip('all', 'Tout')}${chip('todo', 'À faire')}${cats.map(([k]) => chip(k, k)).join('')}</div>
 ${
   cats
     .map(([k, t, d]) => {
       const L = ids.filter(id => CIRCUITS[id].cat === k && show(id));
       return L.length
         ? `<h3 class="cab-h">${t}</h3><p class="cab-d">${d}</p><div class="cab-grid">${L.map(card).join('')}</div>`
         : '';
     })
     .join('') || '<p class="cab-d" style="text-align:center;margin:30px 0">Tout est réussi ici. Bravo !</p>'
 }</div>`;
  $('#bk').onclick = () => go(back);
  const me = () => wireList(back, only, flt);
  $$('[data-f]').forEach(b => (b.onclick = () => wireList(back, only, b.dataset.f)));
  $$('[data-c]').forEach(b => (b.onclick = () => go(() => cablageOpen(b.dataset.c, me, only))));
  const dp = $('#dep');
  if (dp) dp.onclick = () => go(() => platine(null, me));
  if (!isPro()) {
    $$('.cab-card[data-c]').forEach(b => !free(b.dataset.c) && lockBtn(b, 'tous les montages', me));
    lockBtn(dp, 'le dépannage sur platine', me);
  }
}
function platine(cid, back) {
  carnetAtelier('depannage');
  const ids = Object.keys(CIRCUITS).filter(id => platineFaults(id).length);
  cid = cid || pick(ids);
  const F = platineFaults(cid),
    ks = [...new Set(F.map(x => x.k))],
    k = pick(ks),
    f = pick(F.filter(x => x.k === k));
  bacOpen(bacFromPanne(cid, f), back, false, { panne: { cid, f } });
}

// ---------- le banc ----------
function bench(cid, back, opt = {}) {
  carnetAtelier('eclairage', carnetGuess('eclairage', CIRCUITS[cid] && CIRCUITS[cid].t));
  const C = CIRCUITS[cid],
    L = layoutC(C),
    dep = !!opt.fault;
  let wires = dep ? (opt.fault.wires || wiresFromNets(C)).map(w => ({ ...w })) : [],
    faults = dep ? opt.fault.faults || {} : {};
  let col = (C.cols || (C.cat === 'Industrie' ? ['L', 'C', 'N', 'PE'] : ['L', 'R', 'N', 'PE']))[0],
    selT = null,
    test = false,
    sim = null,
    osim = null,
    tool = dep ? 'act' : 'wire',
    probes = [],
    meter = null,
    picker = null,
    guesses = 0,
    solved = false,
    timer = null,
    pressed = null;
  const cols = C.cols || (C.cat === 'Industrie' ? ['L', 'C', 'N', 'PE'] : ['L', 'R', 'N', 'PE']);
  const lab = id => C.dev.find(d => d.id === id).lab;
  app.innerHTML = `<div class="wrap player bench-w" style="--c:#2e7d32"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${dep ? 'Dépannage' : esc(C.t)}</b><small>${dep ? esc(C.t) : esc(C.cat) + ' · ' + '★'.repeat(C.lvl)}</small></div></div>
 <div class="note" style="margin-bottom:10px;font-weight:700" id="brief"></div>
 <div class="bench">
  <div class="meter" id="meter" hidden></div>
  <div class="wires" id="cols"></div>
  <div class="boardwrap"><svg class="board" id="bd" viewBox="0 0 ${L.W} ${L.H}"></svg></div>
  <div id="pick"></div>
  <div class="modebar" id="mb"></div></div>
 <div id="msg"></div>
 <div class="journal" id="jr"></div>
 ${
   dep
     ? ''
     : `<details class="note" style="margin-top:12px"><summary style="font-weight:800;min-height:44px;display:flex;align-items:center">Rappels et méthode</summary><ul class="chk">
  <li>Choisis la couleur, puis touche deux bornes pour poser un fil. Touche un fil pour l'enlever (hors tension uniquement).</li>
  <li><b>Marron, noir, gris</b> : phases. <b>Orange</b> : retours et navettes. <b>Rouge</b> : commande. <b>Bleu</b> : neutre uniquement. <b>Vert-jaune</b> : terre uniquement.</li>
  <li>L'interrupteur coupe toujours la <b>phase</b>. Toutes les bornes PE vont à la barrette de terre.</li>
  <li><b>Ohmmètre</b> (hors tension) : vérifie la continuité avant de remettre le courant. <b>Voltmètre</b> (sous tension) : touche deux bornes.</li>
  <li>Sous tension : touche les interrupteurs, maintiens les poussoirs, branche des appareils sur les prises, touche le disjoncteur pour le couper ou le réarmer.</li></ul></details>`
 }</div>`;
  const brief = () => {
    $('#brief').innerHTML = dep
      ? `<span class="tag" style="background:var(--kobg);color:var(--ko)">Appel client</span> ${esc(symptom(opt.fault.sym))}<br><small style="color:var(--ink2)">Le montage est déjà câblé. Mets sous tension, essaie, mesure, puis utilise « Désigner » pour toucher le fil ou l'appareil en défaut.</small>`
      : esc(C.but);
  };
  brief();
  $('#quit').onclick = () => {
    clearInterval(timer);
    window.removeEventListener('pointerup', relAll);
    go(back);
  };
  const relAll = () => {
    if (pressed && sim) {
      sim.release(pressed);
      pressed = null;
      draw();
    }
  };
  window.addEventListener('pointerup', relAll);
  const mkSim = () => makeSim(C, wires, { faults });
  const bd = $('#bd');
  const cut = (t, n) => (t.length > n ? t.slice(0, Math.max(4, Math.floor(n) - 1)) + '…' : t);
  // ----- rendu d'un appareil -----
  const devH = d => {
    const p = L.pos[d.id],
      T = DEV[d.ty],
      s = sim,
      st = s ? s.st[d.id] : osim ? osim.st[d.id] : null;
    let line = '',
      ind = '',
      cls = '';
    const R = (x, y) => `transform="translate(${x},${y})"`;
    const ix = p.w - 26,
      iy = 40;
    if (s) {
      switch (d.ty) {
        case 'lamp': {
          const b = s.S.burnt[d.id] ? -1 : Math.min(1, s.bright(d.id));
          ind =
            b < 0
              ? `<g ${R(ix, iy)}><circle r="12" class="bulb"/><path d="M-6-6L6 6M6-6L-6 6" stroke="var(--ko)" stroke-width="3"/></g>`
              : `<g ${R(ix, iy)}>${b > 0.05 ? `<circle r="${14 + b * 14}" fill="#ffd400" opacity="${0.15 + b * 0.35}"/>` : ''}<circle r="12" class="bulb" style="fill:${b > 0.05 ? `rgba(255,212,0,${0.25 + b * 0.75})` : 'var(--paper)'}"/></g>`;
          line =
            b < 0
              ? 'GRILLÉE · touche pour la changer'
              : b > 0.05
                ? `${Math.round(s.V(d.id + '.L', d.id + '.N'))} V · ${Math.round(b * 100)} %`
                : 'éteinte';
          break;
        }
        case 'voy': {
          const on = s.lit(d.id);
          const c = (d.p || {}).col || '#ffd400';
          ind = `<g ${R(ix, iy)}>${on ? `<circle r="16" fill="${c}" opacity=".3"/>` : ''}<circle r="9" style="fill:${on ? c : 'var(--paper)'};stroke:var(--ink);stroke-width:2"/></g>`;
          line = on ? 'allumé' : 'éteint';
          break;
        }
        case 'prise': {
          const on = s.lit(d.id),
            a = APPS[s.S.plug[d.id]];
          ind = `<g ${R(ix, iy)}><circle r="13" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/><circle cx="-5" r="2.4" fill="var(--ink)"/><circle cx="5" r="2.4" fill="var(--ink)"/><rect x="-1.5" y="-10" width="3" height="5" fill="var(--ink)"/></g>`;
          line = `${on ? Math.round(s.V(d.id + '.L', d.id + '.N')) + ' V' : '0 V'} · ${a.z ? esc(a.n.split(' ')[0]) + (on ? ' ' + fr(s.cur('app:' + d.id), 1) + ' A' : '') : 'touche : brancher'}`;
          cls = on ? 'on' : '';
          break;
        }
        case 'sw':
        case 'vv':
        case 'perm':
        case 'linky':
        case 'qf3':
        case 'km3m': {
          const on = !!st;
          ind = `<g ${R(ix, iy)}><rect x="-9" y="-14" width="18" height="28" rx="4" class="rock"/><rect x="-7" y="${on ? -12 : 0}" width="14" height="12" rx="3" class="rockk${on ? ' on' : ''}"/></g>`;
          line =
            d.ty === 'sw'
              ? on
                ? 'fermé'
                : 'ouvert'
              : d.ty === 'linky'
                ? on
                  ? 'HEURES CREUSES'
                  : 'heures pleines'
                : d.ty === 'qf3'
                  ? Object.values(s.S.fuse[d.id] || {}).some(Boolean)
                    ? 'FUSIBLE FONDU · touche'
                    : on
                      ? 'fermé'
                      : 'ouvert'
                  : d.ty === 'km3m'
                    ? on
                      ? 'enclenché'
                      : 'ouvert'
                    : 'position ' + (on ? 2 : 1);
          break;
        }
        case 'sw2':
          line = `gauche ${st[0] ? 'ON' : 'off'} · droite ${st[1] ? 'ON' : 'off'}`;
          ind = `<g ${R(ix - 8, iy)}><rect x="-9" y="-14" width="34" height="28" rx="4" class="rock"/><rect x="-7" y="${st[0] ? -12 : 0}" width="14" height="12" rx="3" class="rockk${st[0] ? ' on' : ''}"/><rect x="9" y="${st[1] ? -12 : 0}" width="14" height="12" rx="3" class="rockk${st[1] ? ' on' : ''}"/></g>`;
          break;
        case 'inv':
        case 'com3':
        case 'cjn':
          line =
            (d.ty === 'inv'
              ? ['arrêt', '▲ montée', '▼ descente']
              : d.ty === 'com3'
                ? ['0 arrêt', '1 petite vitesse', '2 grande vitesse']
                : ['0 arrêt', 'AUTO', 'I marche forcée'])[st] +
            (d.ty === 'cjn' ? (s.coil(d.id) ? ' · bobine' : '') : '');
          ind = `<g ${R(ix, iy)}><circle r="13" class="rock"/><path d="M0 0L${[0, -9, 9][st]} ${[-11, 7, 7][st]}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/></g>`;
          break;
        case 'bp':
        case 'bpnc': {
          const pr = !!s.press[d.id];
          ind = `<g ${R(ix, iy)}><circle r="13" style="fill:${d.ty === 'bpnc' ? '#d32f2f' : '#2e9d3a'};stroke:var(--ink);stroke-width:${pr ? 4 : 2}"/><circle r="${pr ? 6 : 8}" fill="#fff8"/></g>`;
          line = pr ? 'APPUYÉ' : d.ty === 'bpnc' ? 'NF · maintiens' : 'NO · maintiens';
          break;
        }
        case 'tl':
        case 'km':
        case 'kmi':
        case 'km3': {
          const c = s.coil(d.id);
          ind = `<g ${R(ix, iy)}><rect x="-12" y="-11" width="24" height="22" rx="3" style="fill:${c ? '#ffd400' : 'var(--paper)'};stroke:var(--ink);stroke-width:2"/><text y="4" text-anchor="middle" style="font-size:9px">${c ? 'ON' : 'off'}</text></g>`;
          line =
            (c ? 'bobine alimentée' : 'bobine au repos') +
            (d.ty === 'tl' ? ' · contact ' + (st ? 'fermé' : 'ouvert') : '');
          break;
        }
        case 'rt':
        case 'rt3': {
          const tr = !!s.S.rtTrip[d.id];
          ind = `<g ${R(ix, iy)}><rect x="-12" y="-11" width="24" height="22" rx="3" style="fill:${tr ? 'var(--ko)' : '#c8e6c9'};stroke:var(--ink);stroke-width:2"/><text y="4" text-anchor="middle" style="font-size:9px;fill:${tr ? '#fff' : 'var(--ink)'}">${tr ? '!' : 'OK'}</text></g>`;
          line = tr ? 'DÉCLENCHÉ · touche : réarmer' : 'touche : bouton test';
          break;
        }
        case 'minu':
        case 'det': {
          const t = s.S.timer[d.id] || 0;
          ind = `<g ${R(ix, iy)}><circle r="13" class="rock"/><path d="M0 0V-8M0 0L6 4" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/></g>`;
          line =
            t > 0 ? `en marche · ${Math.ceil(t)} s` : d.ty === 'det' ? 'touche : passer devant' : 'au repos';
          break;
        }
        case 'ce': {
          const on = s.lit(d.id);
          ind = `<g ${R(ix, iy)}><rect x="-10" y="-15" width="20" height="30" rx="8" style="fill:${on ? '#ff8a65' : 'var(--paper)'};stroke:var(--ink);stroke-width:2"/></g>`;
          line = on ? `chauffe · ${fr(s.cur('ce:' + d.id), 1)} A` : 'ne chauffe pas';
          break;
        }
        case 'mvol':
        case 'vmc':
        case 'm3':
        case 'm3b': {
          const m = s.motor(d.id);
          const sp =
            d.ty === 'mvol'
              ? m === 1
                ? 'spin'
                : m === -1
                  ? 'spinr'
                  : m === 2
                    ? 'hum'
                    : ''
              : d.ty === 'vmc'
                ? m
                  ? 'spin' + (m === 2 ? ' fast' : '')
                  : ''
                : m === 1
                  ? 'spin'
                  : m === -1
                    ? 'spinr'
                    : m === 3
                      ? 'hum'
                      : '';
          ind = `<g ${R(ix, iy)}><circle r="15" style="fill:var(--paper);stroke:var(--ink);stroke-width:2.5"/><g class="${sp}"><path d="M0-10A10 10 0 1 1-9.5-3" fill="none" stroke="${m ? 'var(--ok)' : 'var(--ink2)'}" stroke-width="2.5"/><path d="M-9.5-3l-2-6M-9.5-3l6 0" stroke="${m ? 'var(--ok)' : 'var(--ink2)'}" stroke-width="2.5"/></g><text y="4" text-anchor="middle" style="font-size:10px">M</text></g>`;
          if (d.ty === 'mvol')
            line = ['arrêt', '▲ monte', '▼ descend', 'LES DEUX SENS !'][[0, 1, -1, 2].indexOf(m)];
          else if (d.ty === 'vmc')
            line = ['arrêt', 'petite vitesse', 'grande vitesse', 'LES 2 VITESSES !'][m];
          else {
            const mi = s.m3info(d.id);
            line =
              m === 1
                ? `tourne ↻ · ${Math.round(mi.avg)} V/enroul.`
                : m === -1
                  ? `tourne ↺ (inverse) · ${Math.round(mi.avg)} V`
                  : m === 3
                    ? 'RONFLE : manque une phase'
                    : 'arrêt';
          }
          break;
        }
        case 'src':
        case 'src3': {
          const on = s.srcOn(d.id),
            tr = s.S.trip[d.id] || s.S.idTrip[(d.p || {}).idg || 'ID1'];
          ind = `<g ${R(ix, iy - 2)}><rect x="-10" y="-17" width="20" height="34" rx="3" style="fill:${tr ? 'var(--kobg)' : 'var(--paper)'};stroke:var(--ink);stroke-width:2"/><rect x="-6" y="${on ? -14 : 1}" width="12" height="13" rx="2" style="fill:${tr ? 'var(--ko)' : on ? '#2e9d3a' : 'var(--ink2)'}"/></g>`;
          const pw = d.ty === 'src' && C.dev.some(x => x.ty === 'ond') ? s.srcP(d.id) : null;
          line = tr
            ? s.S.trip[d.id]
              ? 'DÉCLENCHÉ · touche : réarmer'
              : `${(d.p || {}).idg || 'ID1'} DÉCLENCHÉ · réarmer`
            : on
              ? pw != null && Math.abs(pw) > 30
                ? pw < 0
                  ? `INJECTE ${fr(-pw / 1000, 2)} kW`
                  : `consomme ${fr(pw / 1000, 2)} kW`
                : `ON · ${fr(s.srcI(d.id), s.srcI(d.id) < 10 ? 2 : 1)} A`
              : 'OFF · touche : enclencher';
          break;
        }
        case 'wago':
          line = 'bornes reliées';
          break;
        case 'gtbo':
          line = `Q1 ${st[0] ? 'ON' : 'off'} · Q2 ${st[1] ? 'ON' : 'off'} (touche)`;
          ind = `<g ${R(ix - 8, iy)}><rect x="-9" y="-14" width="34" height="28" rx="4" class="rock"/><circle cx="-1" cy="0" r="6" style="fill:${st[0] ? '#2e9d3a' : 'var(--paper)'};stroke:var(--ink)"/><circle cx="17" cy="0" r="6" style="fill:${st[1] ? '#d32f2f' : 'var(--paper)'};stroke:var(--ink)"/></g>`;
          break;
        case 'dj': {
          const on = !!st;
          ind = `<g ${R(ix, iy)}><rect x="-9" y="-14" width="18" height="28" rx="4" class="rock"/><rect x="-7" y="${on ? -12 : 0}" width="14" height="12" rx="3" class="rockk${on ? ' on' : ''}" style="${s.S.trip[d.id] ? 'fill:var(--ko)' : ''}"/></g>`;
          line = s.S.trip[d.id]
            ? 'DÉCLENCHÉ · touche'
            : on
              ? `fermé · ${fr(s.cur('djp:' + d.id + ':L'), 1)} A`
              : 'ouvert';
          break;
        }
        case 've': {
          const c = s.charging(d.id);
          ind = `<g ${R(ix, iy)}><rect x="-11" y="-16" width="22" height="32" rx="5" style="fill:${c ? '#4caf50' : 'var(--paper)'};stroke:var(--ink);stroke-width:2"/><path d="M1-9l-5 9h5l-2 8 6-10h-5z" fill="${c ? '#fff' : 'var(--ink2)'}"/></g>`;
          line = c
            ? `en charge · ${fr(s.cur('ve:' + d.id), 1)} A`
            : st
              ? 'voiture branchée · attente'
              : 'touche : brancher la voiture';
          break;
        }
        case 'ond': {
          const on = s.lit(d.id);
          ind = `<g ${R(ix, iy)}><circle r="13" style="fill:${st ? '#ffd54f' : 'var(--paper)'};stroke:var(--ink);stroke-width:2"/>${st ? '<g stroke="#f9a825" stroke-width="2">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M${Math.cos((a * Math.PI) / 180) * 15} ${Math.sin((a * Math.PI) / 180) * 15}L${Math.cos((a * Math.PI) / 180) * 19} ${Math.sin((a * Math.PI) / 180) * 19}"/>`).join('') + '</g>' : ''}</g>`;
          line = !st
            ? 'nuit · touche : soleil'
            : on
              ? `produit ${fr(s.ondP(d.id) / 1000, 1)} kW`
              : 'soleil, mais ARRÊT (réseau ?)';
          break;
        }
      }
    } else {
      const hint = {
        src: 'disjoncteur + barrette de terre',
        src3: 'L1 L2 L3 N PE',
        sw: 'interrupteur',
        sw2: 'double allumage',
        vv: 'va-et-vient (C commun)',
        perm: 'permutateur',
        bp: 'poussoir NO',
        bpnc: 'poussoir NF',
        lamp: 'lampe 60 W classe I',
        ve: 'borne : L N PE',
        ond: 'onduleur : sortie L N PE',
        dj: '1-2 phase · 3-4 neutre',
        gtbo: 'commun C · sorties Q1 Q2',
        voy: 'voyant 230 V',
        prise: 'prise 2P+T',
        tl: 'bobine A1-A2 · contact 1-2',
        km: 'bobine · 13-14 NO · 1-2',
        kmi: 'bobine · 13-14 NO · 21-22 NF',
        rt: '95-96 NF · 97-98 NO',
        inv: 'montée / arrêt / descente',
        com3: '0 / V1 / V2',
        mvol: 'moteur tubulaire',
        vmc: 'moteur 2 vitesses',
        ce: 'résistance 3 000 W',
        cjn: 'bobine A1-A2 · contact 1-2',
        linky: 'contact sec heures creuses',
        minu: 'L N · BP entrée · S sortie',
        det: 'L N · S sortie',
        wago: 'a b c d reliées',
        qf3: 'fusibles aM 1-2 3-4 5-6',
        km3: 'pôles 1-2 3-4 5-6 · 13-14 · 21-22',
        km3m: 'pôles 1-2 3-4 5-6',
        rt3: 'pôles · 95-96 NF · 97-98 NO',
        m3: 'U V W (couplé)',
        m3b: 'U1 V1 W1 · W2 U2 V2'
      };
      line = hint[d.ty] || '';
    }
    const act =
      (s && (T.act || d.ty === 'lamp' || d.ty === 'qf3')) ||
      (tool === 'ohm' && ['toggle', 'toggle2', 'toggle3', 'push'].includes(T.act)) ||
      (tool === 'touch' && T.cl1) ||
      tool === 'guess';
    return `<g class="dev ${cls}${act ? ' act' : ''}" data-d="${d.id}" transform="translate(${p.x},${p.y})"><rect class="box" width="${p.w}" height="${p.h}" rx="10" ${d.ty.startsWith('src') ? 'style="fill:var(--volt2)"' : ''}/><text x="9" y="${d.ty === 'src' || d.ty === 'src3' ? 20 : 30}" class="dl">${esc(cut(d.lab, (p.w - 42) / 6.3))}</text><text x="9" y="${d.ty === 'src' || d.ty === 'src3' ? 36 : 47}" class="ds">${esc(cut(line, (p.w - 42) / 5.4))}</text>${ind}</g>`;
  };
  const wirePath = (w, i) => {
    const A = L.term[w.a],
      B = L.term[w.b];
    if (!A || !B) return '';
    const s1 = A.s === 'b' ? 1 : -1,
      s2 = B.s === 'b' ? 1 : -1,
      off = 26 + (i % 5) * 7;
    const f = FILS.find(f => f.k === w.c) || FILS[0];
    const d = A === B ? '' : `M${A.x} ${A.y}C${A.x} ${A.y + s1 * off} ${B.x} ${B.y + s2 * off} ${B.x} ${B.y}`;
    return `<path class="wire${tool === 'guess' ? ' gw' : ''}" data-w="${i}" d="${d}" stroke="${f.c}"/>`;
  };
  // ----- dessin -----
  const draw = () => {
    const fault = sim && sim.fault();
    const termH = Object.entries(L.term)
      .map(([id, t]) => {
        const pr = probes.indexOf(id);
        return `<g class="term${selT === id ? ' sel' : ''}${pr >= 0 ? ' pr' + pr : ''}" data-t="${id}"><circle cx="${t.x}" cy="${t.y}" r="17" fill="transparent"/><circle class="t" cx="${t.x}" cy="${t.y}" r="7.5"/><text x="${t.x}" y="${t.y + (t.s === 'b' ? 21 : -12)}" text-anchor="middle">${esc(t.k)}</text></g>`;
      })
      .join('');
    bd.innerHTML = `<defs><pattern id="vj" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="12" fill="#2e9d57"/><rect x="6" width="6" height="12" fill="#ffd400"/></pattern></defs>${C.dev.map(devH).join('')}${wires.map(wirePath).join('')}${termH}`;
    bd.classList.toggle('live', !!sim);
    // barres d'outils
    $('#cols').innerHTML =
      tool === 'wire'
        ? FILS.filter(f => cols.includes(f.k))
            .map(
              f =>
                `<button data-f="${f.k}" aria-pressed="${f.k === col}"><i style="background:${f.k === 'PE' ? 'repeating-linear-gradient(90deg,#2e9d57 0 6px,#ffd400 6px 12px)' : f.c}"></i>${f.n}</button>`
            )
            .join('')
        : `<p class="toolhint">${{ act: sim ? 'Sous tension : actionne les appareils.' : 'Hors tension.', volt: 'Voltmètre : touche deux bornes (pointe rouge, puis noire).', ohm: 'Ohmmètre (hors tension) : touche deux bornes. Tu peux aussi actionner les interrupteurs.', touch: 'Touche la carcasse d’un appareil (lampe, prise, moteur…) : que se passe-t-il ?', guess: 'Désigne le défaut : touche le fil ou l’appareil en panne.' }[tool] || ''}</p>`;
    const tb = (id, i, t, on) =>
      `<button class="btn ${on ? 'y' : 'ghost'}" id="${id}">${ic(i)} ${t}</button>`;
    $('#mb').innerHTML =
      (sim
        ? [
            tb('t-act', 'bolt', 'Actionner', tool === 'act'),
            tb('t-volt', 'probe', 'Voltmètre', tool === 'volt'),
            tb('t-touch', 'hand', 'Toucher', tool === 'touch')
          ]
        : [
            dep ? '' : tb('t-wire', 'plug', 'Câbler', tool === 'wire'),
            tb('t-ohm', 'probe', 'Ohmmètre', tool === 'ohm')
          ]
      ).join('') +
      (dep && !solved ? tb('t-guess', 'target', 'Désigner', tool === 'guess') : '') +
      `<span style="flex:1"></span>` +
      (!sim && !dep
        ? `<button class="btn ghost" id="undo">Annuler</button><button class="btn ghost" id="clear">Effacer</button><button class="btn ghost" id="sol">Solution</button>`
        : '') +
      `<button class="btn ${sim ? 'y' : ''}" id="pow">${ic(sim ? 'x' : 'bolt')} ${sim ? 'Couper' : 'Mettre sous tension'}</button>` +
      (!dep ? `<button class="btn y" id="chk">Vérifier</button>` : '');
    // multimètre
    const m = $('#meter');
    if (tool === 'volt' || tool === 'ohm') {
      m.hidden = false;
      m.innerHTML = `<div class="lcd">${meter || (tool === 'volt' ? '- - - V' : '- - - Ω')}</div><small>${probes.length === 0 ? 'Touche la 1re borne (pointe rouge)' : probes.length === 1 ? 'Touche la 2e borne (pointe noire)' : `${probes.map(p => p.replace('.', ' · ')).join(' ↔ ')}`}</small>`;
    } else m.hidden = true;
    // sélecteur d'appareil
    $('#pick').innerHTML =
      picker && sim
        ? `<div class="pickapp"><b>Brancher sur ${esc(lab(picker))} :</b>${Object.entries(APPS)
            .map(
              ([k, a]) =>
                `<button data-app="${k}" class="${sim.S.plug[picker] === k ? 'on' : ''}">${esc(a.n)}</button>`
            )
            .join('')}</div>`
        : '';
    // journal
    const lg = (sim || osim || { log: [] }).log.slice(-6).reverse();
    $('#jr').innerHTML = sim
      ? `<h4>Journal ${fault ? '<span class="tag" style="background:var(--kobg);color:var(--ko)">défaut</span>' : ''}</h4>${lg.length ? lg.map(x => `<p class="${x.k}">${esc(x.m)}</p>`).join('') : '<p>Sous tension. Rien à signaler pour l’instant.</p>'}`
      : '';
    bind();
  };
  // ----- interactions -----
  const measure = id => {
    if (probes.length >= 2) probes = [];
    probes.push(id);
    if (probes.length === 2) {
      if (tool === 'volt') {
        const v = sim.V(probes[0], probes[1]);
        meter = `${v < 0.5 ? '0,0' : v < 10 ? fr(v, 1) : Math.round(v)} V~`;
      } else {
        const r = (osim || (osim = mkSim())).ohm(probes[0], probes[1]);
        meter =
          r > 2e7
            ? 'OL'
            : r < 0.5
              ? '0,0 Ω ·))) bip'
              : r < 1000
                ? `${fr(r, r < 10 ? 1 : 0)} Ω`
                : r < 1e6
                  ? `${fr(r / 1000, 1)} kΩ`
                  : `${fr(r / 1e6, 1)} MΩ`;
      }
    } else meter = null;
    draw();
  };
  // épreuve pratique (66_epreuves.js) : note entre 0 et 1 rendue à la copie
  let tries = 0;
  const exEnd = n => {
    clearInterval(timer);
    window.removeEventListener('pointerup', relAll);
    opt.exam(n);
  };
  const guessIt = (k, v) => {
    const a = opt.fault.ans;
    guesses++;
    const ok = k === 'w' ? (a.w || []).includes(v) : a.d === v;
    if (ok) {
      solved = true;
      tool = 'act';
      if (opt.exam) {
        bump(true, 20);
        $('#msg').innerHTML =
          `<div class="fb ok">Panne trouvée en ${guesses} essai${guesses > 1 ? 's' : ''}.<span class="ex">${esc(opt.fault.txt)}</span></div><div class="acts"><button class="btn y" id="exk">Retour à ma copie</button></div>`;
        $('#exk').onclick = () => exEnd(Math.max(0.25, 1 - (guesses - 1) * 0.25));
        return draw();
      }
      const st = S.platine || (S.platine = { n: 0, perfect: 0 });
      st.n++;
      if (guesses === 1) st.perfect++;
      bump(true, guesses === 1 ? 30 : 15);
      $('#msg').innerHTML =
        `<div class="fb ok">Bien vu, c'était ça ! ${starsH(guesses === 1 ? 3 : guesses === 2 ? 2 : 1)}<span class="ex">${esc(opt.fault.txt)}</span></div><div class="acts"><button class="btn" id="fix">Réparer et réessayer</button><button class="btn y" id="nxt">Panne suivante</button></div>`;
      $('#fix').onclick = () => {
        clearInterval(timer);
        wires = wiresFromNets(C);
        faults = {};
        sim = test ? mkSim() : null;
        osim = null;
        draw();
        $('#msg').innerHTML =
          '<div class="fb ok">Réparé. Mets sous tension et vérifie que tout fonctionne.</div>';
        if (sim) startT();
      };
      $('#nxt').onclick = () => {
        clearInterval(timer);
        window.removeEventListener('pointerup', relAll);
        go(() => platine(null, back));
      };
    } else {
      bump(false, 0);
      $('#msg').innerHTML =
        `<div class="fb ko">Ce n'est pas ça (${guesses} essai${guesses > 1 ? 's' : ''}). Continue tes essais et tes mesures.${guesses >= 3 ? '<span class="ex">Indice : ' + esc({ open: 'un fil semble bien posé mais ne fait pas contact.', loose: 'un fil fait mal contact : cherche une chute de tension.', swap: 'deux fils sont inversés sur un même appareil.', npe: 'regarde où arrivent les fils bleus.', burnt: 'un récepteur ne consomme plus rien.', hs: 'un contact ne se ferme plus.', coil: 'une bobine reçoit la tension mais ne colle pas.', isol: 'le différentiel saute quand un appareil est alimenté.' }[opt.fault.k]) + '</span>' : ''}</div>`;
    }
    draw();
  };
  function bind() {
    $$('#cols button').forEach(
      b =>
        (b.onclick = () => {
          col = b.dataset.f;
          draw();
        })
    );
    $$('.term', bd).forEach(
      g =>
        (g.onclick = () => {
          const id = g.dataset.t;
          if (tool === 'volt' || tool === 'ohm') return measure(id);
          if (tool !== 'wire') return;
          if (sim) return toast('On ne câble jamais sous tension !');
          if (!selT) {
            selT = id;
            return draw();
          }
          if (selT === id) {
            selT = null;
            return draw();
          }
          if (!wires.some(w => (w.a === selT && w.b === id) || (w.a === id && w.b === selT)))
            wires.push({ a: selT, b: id, c: col });
          selT = null;
          osim = null;
          draw();
        })
    );
    $$('.wire', bd).forEach(
      p =>
        (p.onclick = () => {
          const i = +p.dataset.w;
          if (tool === 'guess') return guessIt('w', i);
          if (tool !== 'wire') return;
          if (sim) return toast('Coupe la tension avant de toucher aux fils !');
          wires.splice(i, 1);
          osim = null;
          draw();
        })
    );
    $$('.dev', bd).forEach(g => {
      const d = C.dev.find(x => x.id === g.dataset.d),
        T = DEV[d.ty];
      if (tool === 'guess') {
        g.onclick = () => guessIt('d', d.id);
        return;
      }
      if (tool === 'touch' && sim) {
        g.onclick = () => {
          if (!T.cl1) return toast('Cet appareil n’a pas de carcasse métallique à toucher.');
          const r = sim.touch(d.id);
          toast(r.mA >= 10 ? '⚡ Électrisation !' : 'Rien ne se passe');
          draw();
        };
        return;
      }
      if (tool === 'ohm' && !sim) {
        const o = osim || (osim = mkSim());
        if (T.act === 'push')
          g.onclick = () => {
            o.press[d.id] ? o.release(d.id) : o.press(d.id);
            probes.length === 2 && measure(probes.pop());
            draw();
          };
        else if (['toggle', 'toggle2', 'toggle3'].includes(T.act))
          g.onclick = e => {
            o.toggle(d.id, T.act === 'toggle2' ? clickHalf(e, d) : 0);
            if (probes.length === 2) {
              const p2 = probes.pop();
              measure(p2);
            } else draw();
          };
        return;
      }
      if (!sim || tool !== 'act') return;
      if (d.ty === 'lamp') {
        g.onclick = () => {
          if (sim.S.burnt[d.id]) {
            sim.lampFix(d.id);
            draw();
          }
        };
        return;
      }
      if (d.ty === 'qf3') {
        g.onclick = () => {
          if (Object.values(sim.S.fuse[d.id] || {}).some(Boolean)) sim.fuseFix(d.id);
          else sim.toggle(d.id);
          draw();
        };
        return;
      }
      switch (T.act) {
        case 'push':
          g.onpointerdown = e => {
            e.preventDefault();
            pressed = d.id;
            sim.press(d.id);
            draw();
          };
          break;
        case 'toggle2':
          g.onclick = e => {
            sim.toggle(d.id, clickHalf(e, d));
            draw();
          };
          break;
        case 'breaker':
          g.onclick = () => {
            sim.breaker(d.id);
            draw();
          };
          break;
        case 'plug':
          g.onclick = () => {
            picker = picker === d.id ? null : d.id;
            draw();
          };
          break;
        case 'rtt':
          g.onclick = () => {
            sim.rtt(d.id);
            draw();
          };
          break;
        case 'pres':
          g.onclick = () => {
            sim.presence(d.id);
            draw();
          };
          break;
        case 'toggle':
        case 'toggle3':
          g.onclick = () => {
            sim.toggle(d.id);
            draw();
          };
          break;
      }
    });
    $$('[data-app]').forEach(
      b =>
        (b.onclick = () => {
          sim.plug(picker, b.dataset.app);
          draw();
        })
    );
    const on = (id, fn) => {
      const e = $('#' + id);
      if (e) e.onclick = fn;
    };
    on('t-act', () => {
      tool = 'act';
      probes = [];
      meter = null;
      draw();
    });
    on('t-volt', () => {
      tool = 'volt';
      probes = [];
      meter = null;
      draw();
    });
    on('t-touch', () => {
      tool = 'touch';
      draw();
    });
    on('t-wire', () => {
      tool = 'wire';
      probes = [];
      meter = null;
      draw();
    });
    on('t-ohm', () => {
      tool = 'ohm';
      probes = [];
      meter = null;
      osim = null;
      draw();
    });
    on('t-guess', () => {
      tool = tool === 'guess' ? (sim ? 'act' : 'wire') : 'guess';
      draw();
    });
    on('undo', () => {
      wires.pop();
      osim = null;
      draw();
    });
    on('clear', () => {
      wires = [];
      osim = null;
      draw();
    });
    on('sol', () => {
      wires = wiresFromNets(C);
      C.shown = true;
      osim = null;
      draw();
      $('#msg').innerHTML =
        '<p class="note" style="margin-top:10px;font-weight:700">Voici une solution. Mets sous tension pour la voir fonctionner, puis efface tout et refais-la de mémoire pour gagner l\'étoile !</p>';
    });
    on('pow', () => {
      if (sim) {
        clearInterval(timer);
        sim = null;
        picker = null;
        tool = dep ? (tool === 'guess' ? 'guess' : 'act') : 'wire';
      } else {
        sim = mkSim();
        osim = null;
        tool = tool === 'guess' ? 'guess' : 'act';
        startT();
      }
      probes = [];
      meter = null;
      selT = null;
      draw();
    });
    if (opt.exam && $('#sol')) $('#sol').remove();
    on('chk', () => {
      const e = checkWiring(C, wires);
      if (opt.exam) {
        if (e.length) tries++;
        const n = Math.max(0.25, 1 - tries * 0.2);
        $('#msg').innerHTML = e.length
          ? `<div class="fb ko">Autocontrôle : ${e.length} point${e.length > 1 ? 's' : ''} à reprendre.<ul class="chk ex">${e.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`
          : `<div class="fb ok">Montage conforme.${tries ? ` ${tries} contrôle${tries > 1 ? 's' : ''} raté${tries > 1 ? 's' : ''} avant.` : ' Du premier coup !'}</div><div class="acts"><button class="btn y" id="exk">Retour à ma copie</button></div>`;
        if (!e.length) {
          S.wiring[cid] = true;
          bump(true, 25);
          $('#exk').onclick = () => exEnd(n);
        }
        return $('#msg').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      if (!e.length) {
        const first = !S.wiring[cid];
        if (!C.shown) {
          S.wiring[cid] = true;
          bump(true, first ? 50 : 10);
        }
        $('#msg').innerHTML =
          `<div class="fb ok">Montage correct, bravo ! ${C.shown ? "(Refais-le sans regarder la solution pour gagner l'étoile.)" : first ? '+50 XP' : ''}<span class="ex">Tous les essais sont passés. Mets-le sous tension pour jouer avec.</span></div>`;
      } else
        $('#msg').innerHTML =
          `<div class="fb ko">Il y a ${e.length > 1 ? 'des problèmes' : 'un problème'} :<ul class="chk ex">${e.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
      $('#msg').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }
  const clickHalf = (e, d) => {
    const r = bd.getBoundingClientRect();
    const x = ((e.clientX - r.left) * L.W) / r.width - L.pos[d.id].x;
    return x > L.pos[d.id].w / 2 ? 1 : 0;
  };
  const startT = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!sim || !document.body.contains(bd)) return clearInterval(timer);
      const before = JSON.stringify([sim.S.timer, sim.S.trip, sim.S.rtTrip, sim.log.length, sim.S.hum]);
      sim.tick(0.25);
      if (JSON.stringify([sim.S.timer, sim.S.trip, sim.S.rtTrip, sim.log.length, sim.S.hum]) !== before)
        draw();
    }, 250);
  };
  draw();
}
