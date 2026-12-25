/**
 * Interventions filmées : le moteur
 *
 * film(outils => ({ id, g, t, s, ... })) déclare un film. Un film suit un électricien du coup de sonnette à la fiche
 * d'intervention. Champs :
 *  - g : famille (FILM_G), n : niveau 1 à 3, t : titre, s : ce qu'on y apprend
 *  - cl : nom du client, dec : décor ('jour', 'nuit', 'pluie', 'neige'), lieu ('maison', 'immeuble', 'atelier', 'chantier')
 *  - tb : tableau, rangées [['ID1:A', 'll:20', 'pr:20:Prises salon'], …] ; tb0 : état de départ ['ID1!', 'll-']
 *  - m : montage du bac à sable { cir | d, w, open, dev, plug } ; les mesures sont calculées par le moteur
 *  - hy : hypothèses (une étape hyp peut avoir les siennes, et sa question q), es : essais [[texte, valeur]], cr : fiche [constat, cause, travaux, conseil], ret : à retenir
 *  - sim : panne du simulateur à rejouer « en vrai »
 *  - p : la suite des étapes ; un nombre change de chapitre (FILM_CH)
 *  - imp: 1 sur une étape : bandeau « Imprévu » ; les films qui en ont portent l'étiquette dans la liste
 * Étapes (outils) : arr, cli, el, tab, ban, gp, hyp, cons, ess, cr, mur. Les décors sont dans 59n et 59o.
 * Voix : comme les cours animés (audio/<empreinte>.mp3), le client a la sienne.
 */
const FILMS = [];
const FILM_CH = {
  d: ['Écouter', 'Observer', 'Se protéger', 'Mesurer', 'Réparer', 'Contrôler'],
  // 6 : ce qu'on découvre en route et qui n'était pas prévu
  c: ['Préparer', 'Se protéger', 'Poser', 'Câbler', 'Contrôler', 'Mettre en service', 'Imprévu !']
};
const FILM_G = [
  ['dif', 'Le différentiel saute', 'd'],
  ['dis', 'Le disjoncteur saute', 'd'],
  ['cou', 'Plus de courant', 'd'],
  ['lum', 'Éclairage', 'd'],
  ['eau', 'Eau chaude et chauffage', 'd'],
  ['mot', 'Moteurs et commandes', 'd'],
  ['nrj', 'Voiture, solaire, réseau', 'd'],
  ['ins', 'Les chantiers de base', 'c'],
  ['mur', 'Imprévus : murs et plafonds', 'c'],
  ['env', 'Imprévus : ce que veut le client', 'c'],
  ['deh', 'Imprévus : dehors, sous-sol, atelier', 'c']
];
/** Les outils d'écriture : chacun fabrique une étape. */
const FILM_O = {
  arr: (x, o = {}) => ({ k: 'arr', x, ...o }),
  cli: (x, hum = 0, o = {}) => ({ k: 'cli', x, hum, qui: 1, ...o }),
  el: (x, o = {}) => ({ k: 'cli', x, hum: 1, qui: 0, ...o }),
  tab: (x, acts = [], o = {}) => ({ k: 'tab', x, acts, ...o }),
  ban: (x, vue, o = {}) => ({ k: 'ban', x, vue, ...o }),
  gp: (x, art, o = {}) => ({ k: 'gp', x, art, ...o }),
  hyp: (x, m, o = {}) => ({ k: 'hyp', x, m, ...o }),
  cons: (x, n, o = {}) => ({ k: 'cons', x, n, ...o }),
  ess: (x, n, o = {}) => ({ k: 'ess', x, n, ...o }),
  cr: (x, o = {}) => ({ k: 'cr', x, ...o }),
  mur: (x, etat, o = {}) => ({ k: 'mur', x, etat, ...o }),
  /** Couper, condamner, vérifier l'absence de tension : deux étapes, trois façons de le dire. */
  sec: (nom, v = 0, o = {}) => [
    {
      k: 'cons',
      n: 2,
      sur: nom,
      x: [
        'Avant de toucher un fil, je coupe le disjoncteur et je pose *cadenas et étiquette*. Personne ne remettra le courant pendant que je travaille.',
        'Je sépare et je condamne : disjoncteur baissé, cadenas posé, *clé dans ma poche*.',
        'Disjoncteur ouvert, condamné, étiqueté. La clé reste *dans ma poche* jusqu’à la fin.'
      ][v],
      ...o
    },
    {
      k: 'cons',
      n: 4,
      sur: nom,
      x: [
        'Je teste mon VAT sur une source connue, puis entre tous les conducteurs : phase et neutre, phase et terre, neutre et terre. *Aucune tension*. Et je reteste le VAT.',
        'Vérificateur d’absence de tension : il répond sur une prise vivante, il reste muet ici entre chaque paire de fils, et il répond encore après. *Je peux travailler*.',
        'VAT testé avant, VAT testé après, et entre les deux *zéro partout*. Là seulement, je touche les conducteurs.'
      ][v],
      me: { t: 'VAT', a: 'L', b: 'N', v: '0', n: 'Entre tous les conducteurs', at: '0 V', ok: true }
    }
  ]
};
function film(f) {
  const F = f(FILM_O);
  let ch = 0;
  F.st = [];
  for (const e of F.p)
    if (typeof e === 'number') ch = e;
    else F.st.push({ ch, ...e });
  F.c = (FILM_G.find(g => g[0] === F.g) || [])[2] || 'd';
  FILMS.push(F);
}
/** Espace insécable avant : ; ! ? et dans les nombres avec unité, pour des lignes propres. */
const filmNb = t =>
  esc(t)
    .replace(/ ([:;!?»])/g, '\u00a0$1')
    .replace(/(\d) (?=[\dA-ZΩm%°µ])/g, '$1\u00a0');
/** Un chantier où tout ne se passe pas comme prévu. */
const filmImp = F => F.st.some(e => e.imp);
/** Le dessin d'une étape, avec son bandeau d'imprévu. */
function filmScene(F, e, Z, te) {
  const sc = FILM_SC[e.k](F, e, Z, te);
  if (e.imp)
    sc.o = [
      ...(sc.o || []),
      [
        'imp',
        `<g class="flm-pop">${flR(0, 0, 360, 36, 0, '#e8590c')}${Array.from({ length: 10 }, (_, i) => flP(`M${i * 40 - 8} 36l14 -6h16l-14 6z`, '#14204a')).join('')}${flT(180, 24, 'Imprévu !', 18, { c: '#fff' })}</g>`
      ]
    ];
  return sc;
}
const filmGet = id => FILMS.find(f => f.id === id);
const filmTx = e => anTxt(e.x);
const filmFem = n => /^Mme|^Mlle/.test(n || '');

// ---------- valeurs affichées par les appareils ----------
const filmFmt = {
  V: u => (u < 1 ? '0' : u < 100 ? fr(u, 1) : String(Math.round(u))),
  R: r => (r > 1e6 ? 'OL' : r < 1 ? fr(r, 2) : r < 1000 ? fr(r, 1) : fr(r / 1000, 1) + ' k'),
  A: i => (i < 0.005 ? '0,00' : fr(i, i < 10 ? 2 : 1))
};
/** Lecture d'une mesure sur le circuit simulé. */
function filmLit(sim, B, t, a, b) {
  if (t === 'V' || t === 'VAT') return filmFmt.V(sim.V(a, b));
  if (t === 'R' || t === 'C') return filmFmt.R(sim.ohm(a, b));
  if (t === 'A') return filmFmt.A(bacWireI(sim, B, filmFil(B, a)));
  return '';
}
/** Numéro d'un fil nommé 'a~b'. */
function filmFil(B, n) {
  const [a, b] = n.split('~'),
    i = B.wires.findIndex(w => {
      const x = bacNode(w, 'a'),
        y = bacNode(w, 'b');
      return (x === a && y === b) || (x === b && y === a);
    });
  if (i < 0) throw Error('fil absent : ' + n);
  return i;
}
/** Montage de départ d'un film. */
function filmMontage(F) {
  const m = F.m;
  let B;
  if (m.cir) B = bacFromCircuit(m.cir, true);
  else {
    B = { devs: [], wires: [], n: 1, g: 2 };
    for (const [id, ty, lab, x, y, p] of m.d) B.devs.push({ id, ty, lab, x, y, p: { ...(p || {}) } });
    for (const [a, b, c, s, len] of m.w) B.wires.push(bacMkWire(B, a, b, c || 'L', s || 1.5, len || null));
  }
  for (const [id, l] of Object.entries(m.lab || {})) B.devs.find(d => d.id === id).lab = l;
  for (const [id, p] of Object.entries(m.p || {})) Object.assign(B.devs.find(d => d.id === id).p, p);
  if (m.pos)
    for (const [id, [x, y]] of Object.entries(m.pos))
      Object.assign(
        B.devs.find(d => d.id === id),
        { x, y }
      );
  B.wires.forEach((w, i) => (w.fi = i));
  B.flt = { open: (m.open || []).map(n => filmFil(B, n)), R: {}, dev: { ...(m.dev || {}) } };
  for (const n of m.lache || []) filmBout(B, n, 'lache');
  for (const n of m.coupe || []) filmBout(B, n, 'coupe');
  return B;
}
/** 'a~b>b' : change l'état du bout b du fil a-b. */
function filmBout(B, n, e) {
  const [f, q] = n.split('>'),
    w = B.wires[filmFil(B, f)];
  w[bacNode(w, 'a') === (q || f.split('~')[1]) ? 'ea' : 'eb'] = e;
}
/**
 * Une action sur le circuit : 'Q' manœuvre, '+B'/'-B' appuie/relâche, 'P=fuite' branche, '*20' laisse passer 20 s,
 * 'fix' répare, 'x:a~b' retire un fil, 'n:a~b:L:1.5' pose un fil, 'e:a~b>b=ok' état d'un bout, 'p:Q.In=20' réglage.
 */
function filmAct(Z, a) {
  const B = Z.B,
    redo = () => (Z.sim = bacSim(B, Z.sim));
  if (a === 'fix') {
    B.flt = { open: [], R: {}, dev: {} };
    B.wires.forEach(w => ((w.ea = 'ok'), (w.eb = 'ok')));
    redo();
    for (const d of B.devs) if (Z.sim.S.burnt[d.id]) Z.sim.lampFix(d.id);
    return;
  }
  if (a[0] === '+') return Z.sim.press(a.slice(1));
  if (a[0] === '-') return Z.sim.release(a.slice(1));
  if (a[0] === '*') return Z.sim.tick(+a.slice(1));
  if (a.startsWith('x:')) {
    B.wires.splice(filmFil(B, a.slice(2)), 1);
    return redo();
  }
  if (a.startsWith('n:')) {
    const [f, c, s] = a.slice(2).split(':'),
      [x, y] = f.split('~');
    B.wires.push(bacMkWire(B, x, y, c || 'L', +(s || 1.5)));
    return redo();
  }
  if (a.startsWith('e:')) {
    const [n, e] = a.slice(2).split('=');
    filmBout(B, n, e);
    return redo();
  }
  if (a.startsWith('p:')) {
    const [, id, k, v] = a.match(/^p:([^.]+)\.([^=]+)=(.*)$/);
    B.devs.find(d => d.id === id).p[k] = isNaN(+v) ? v : +v;
    return redo();
  }
  if (a.includes('=')) {
    const [id, q] = a.split('=');
    return Z.sim.plug(id, q);
  }
  const d = B.devs.find(q => q.id === a.replace(/#.*/, ''));
  if (!d) throw Error('appareil absent : ' + a);
  if (d.ty === 'src' || d.ty === 'src3') Z.sim.breaker(d.id);
  else if (DEV[d.ty].act === 'rtt') Z.sim.rtt(d.id);
  else if (d.ty === 'qf3' && Object.values(Z.sim.S.fuse[d.id] || {}).some(Boolean)) Z.sim.fuseFix(d.id);
  else if (d.ty === 'lamp') Z.sim.lampFix(d.id);
  else if (d.ty === 'det') Z.sim.presence(d.id);
  else Z.sim.toggle(d.id, a.includes('#') ? +a.split('#')[1] : 0);
}
/** Action sur le tableau : 'll-' baisse, 'll+' lève, 'll!' déclenche. */
function filmTb(T, a) {
  T[a.slice(0, -1)] = { '-': 0, '+': 1, '!': 2 }[a.slice(-1)];
}
/** État complet juste avant l'étape i. */
function filmEtat(F, i) {
  const Z = { T: {}, B: null, sim: null };
  (F.tb0 || []).forEach(a => filmTb(Z.T, a));
  if (F.m) {
    Z.B = filmMontage(F);
    Z.sim = bacSim(Z.B);
    (F.m.on || []).forEach(a => filmAct(Z, a));
  }
  for (let k = 0; k < i; k++) filmFait(F, Z, F.st[k]);
  return Z;
}
function filmFait(F, Z, e, n = 99) {
  (e.acts || []).slice(0, n).forEach(a => (e.k === 'tab' ? filmTb(Z.T, a) : filmAct(Z, a)));
  if (e.puis && n === 99) e.puis.forEach(a => filmAct(Z, a));
}
const FILM_DT = 0.95; // secondes entre deux gestes d'une même étape
const filmT0 = e => 0.7 + (e.acts || []).length * FILM_DT; // moment où la mesure commence

/** Image fixe d'une étape (vignettes). */
function filmImage(F, i) {
  bacDefsOn();
  const e = F.st[i],
    Z = filmEtat(F, i);
  filmFait(F, Z, e);
  const sc = filmScene(F, e, Z, 99),
    c = filmCam(sc.cam, e.me);
  return `<svg class="flm-v" viewBox="0 0 360 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sc.fond}<g transform="${filmTf(c)}">${sc.w.map(([, h, t]) => `<g${t ? ` transform="${t}"` : ''}>${h}</g>`).join('')}</g>${(sc.o || []).map(([, h]) => h).join('')}${e.me ? filmMesure(F, e, Z, sc, c, 1) : ''}</svg>`;
}
/** Cadrage : [x, y, l, h] du monde vers la zone utile de l'écran. */
function filmCam(cam, me) {
  if (!cam) return { z: 1, x: 0, y: 0 };
  const [x, y, w, h, zm] = cam,
    H = me ? 232 : 344,
    z = Math.min(zm || 1.45, 344 / w, H / h);
  return { z, x: 180 - (x + w / 2) * z, y: 44 + H / 2 - (y + h / 2) * z };
}
const filmTf = c => `translate(${bacN2(c.x)},${bacN2(c.y)}) scale(${Math.round(c.z * 1000) / 1000})`;

// ---------- le lecteur ----------
const flS = () => S.fl || (S.fl = { vu: {}, devine: true });
function filmJoue(id, back) {
  bacDefsOn();
  const F = filmGet(id),
    s = flS(),
    va = anS(),
    N = F.st.length,
    CH = FILM_CH[F.c],
    L = FILMS.filter(f => f.c === F.c),
    nx = L[(L.indexOf(F) + 1) % L.length];
  app.innerHTML = `<div class="wrap an flm" style="--c:#2457c5;--on:#fff"><div class="an-h"><button class="back" id="fk">${ic('back')} Retour</button><button class="an-son" id="fv" aria-pressed="${va.voix}">${ic(va.voix ? 'son' : 'muet')}<span>Voix</span></button></div>
 <h2 class="an-t">${esc(F.t)}</h2>
 <div class="flm-s"><svg id="fs" viewBox="0 0 360 400" role="img" aria-label="${esc(F.t)}"><g id="fw"></g><g id="fm"></g></svg><button class="an-big" id="fb" hidden aria-label="Lire">${ic('lire')}</button></div>
 <div class="flm-p" id="fp">${F.st.map((e, i) => `<button data-e="${i}" class="c${e.ch === 6 ? 6 : e.ch % 2}${i && F.st[i - 1].ch !== e.ch ? ' n' : ''}" aria-label="Étape ${i + 1}, ${CH[e.ch]}"><i></i></button>`).join('')}</div>
 <p class="flm-ch"><b id="fc"></b><span id="fn"></span></p>
 <div id="fx" class="an-x" aria-live="polite"></div>
 <div class="an-c"><button id="f1" aria-label="Étape précédente">${ic('back')}</button><button id="f2" class="pl" aria-label="Pause">${ic('pause2')}</button><button id="f3" aria-label="Étape suivante" class="su">${ic('back')}</button></div>
 ${F.st.some(e => e.k === 'hyp') ? `<label class="flm-d"><input type="checkbox" id="fd"${s.devine ? ' checked' : ''}><span>${F.c === 'c' ? 'Me laisser choisir avant de voir la solution' : 'Me laisser deviner la cause avant de la montrer'}</span></label>` : ''}</div>`;
  let k = -1,
    Z = null,
    fait = 0,
    te = 0,
    dur = 5,
    joue = true,
    attend = false,
    fini = false,
    pose = false, // question en cours
    last = 0,
    cam = null,
    kind = '',
    monde = null,
    pr = null, // pointes : positions à l'écran
    seen = 0,
    ding = false;
  const NS = 'http://www.w3.org/2000/svg',
    svg = $('#fs'),
    fw = $('#fw'),
    fm = $('#fm');
  // couches : seuls les éléments qui changent sont refaits
  const put = (G, L0) => {
    const m = G._m || (G._m = new Map()),
      ok = new Set();
    let cur = G.firstChild;
    for (const [key, html, tf] of L0) {
      ok.add(key);
      let c = m.get(key);
      if (!c) m.set(key, (c = { el: document.createElementNS(NS, 'g'), html: null, tf: null }));
      if (c.tf !== tf)
        (tf ? c.el.setAttribute('transform', tf) : c.el.removeAttribute('transform'), (c.tf = tf));
      if (c.html !== html) ((c.el.innerHTML = html), (c.html = html));
      if (c.el === cur) cur = cur.nextSibling;
      else G.insertBefore(c.el, cur);
    }
    for (const [key, c] of [...m]) if (!ok.has(key)) (c.el.remove(), m.delete(key));
  };
  const scene = () => {
    const e = F.st[k],
      sc = filmScene(F, e, Z, te),
      sig = e.k + '|' + (sc.sig || '');
    if (sig !== kind) {
      // nouveau plan : fondu enchaîné
      const old = monde,
        g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'flm-in');
      g.innerHTML = '<g></g><g></g><g></g>';
      fw.append(g);
      monde = g;
      kind = sig;
      cam = null;
      if (old) setTimeout(() => old.remove(), 420);
      g.children[0].innerHTML = sc.fond;
    }
    put(monde.children[1], sc.w);
    put(monde.children[2], sc.o || []);
    return sc;
  };
  let sc = null;
  const icone = () => {
    $('#f2').innerHTML = ic(joue ? 'pause2' : 'lire');
    $('#f2').setAttribute('aria-label', joue ? 'Pause' : 'Lire');
    $('#fb').hidden = joue || fini || pose;
  };
  const entre = i => {
    k = i;
    te = 0;
    fini = pose = ding = false;
    Z = filmEtat(F, i);
    fait = 0;
    const e = F.st[i];
    $('#fx').classList.toggle('cli', !!e.qui);
    $('#fx').innerHTML =
      (e.k === 'cli' ? `<small>${e.qui ? esc(F.cl) : 'L’électricien'}</small>` : '') +
      typo(filmNb(e.x)).replace(/\*(.+?)\*/g, '<b>$1</b>');
    $('#fc').textContent = CH[e.ch];
    $('#fc').classList.toggle('imp', e.ch === 6);
    $('#fn').textContent = `${i + 1} / ${N}`;
    // vu dès le dernier plan
    if (i === N - 1 && !s.vu[id]) {
      s.vu[id] = 1;
      save();
      bump(true, 10);
    }
    dur = Math.max(3.6, filmTx(e).length / 14.5, e.me ? filmT0(e) + 2.6 : 0) + (e.w || 0);
    $$('#fp button').forEach((b, j) => {
      b.classList.toggle('ok', j < i);
      b.classList.toggle('on', j === i);
      b.firstChild.style.width = j < i ? '100%' : '0';
    });
    attend = false;
    audioStop();
    sc = scene();
    if (va.voix && joue && audioDit(filmTx(e), () => (attend = false))) attend = true;
    icone();
  };
  // « devine » : juste avant l'étape qui désigne le coupable
  const question = i => {
    const e = F.st[i];
    const hy = e.hy || F.hy;
    if (!hy || !s.devine || e.k !== 'hyp' || !e.m.includes('o') || seen > i) return false;
    pose = true;
    seen = i + 1;
    audioStop();
    $('#fx').classList.remove('cli');
    $('#fx').innerHTML =
      `<p class="flm-q">${esc(e.q || (F.c === 'c' ? 'À sa place, que fais-tu ?' : 'À ton avis, d’où vient la panne ?'))}</p><div class="flm-r">${hy.map((h, j) => `<button data-h="${j}">${esc(h)}</button>`).join('')}</div><button class="flm-z" id="fz">Voir la réponse</button>`;
    const go1 = j => {
      const ok = e.m[j] === 'o';
      $$('[data-h]').forEach(b => {
        b.disabled = true;
        if (e.m[+b.dataset.h] === 'o') b.classList.add('ok');
        else if (+b.dataset.h === j) b.classList.add('ko');
      });
      if (j >= 0) {
        fxSound(ok ? 'ok' : 'ko');
        if (ok) bump(true, 5);
      }
      setTimeout(() => pose && cvOk() && (entre(i), icone()), j < 0 ? 0 : 1300);
    };
    $$('[data-h]').forEach(b => (b.onclick = () => go1(+b.dataset.h)));
    $('#fz').onclick = () => go1(-1);
    icone();
    return true;
  };
  const cvOk = () => svg.isConnected;
  const fin = () => {
    fini = true;
    paNote(1);
    if (!s.vu[id]) {
      s.vu[id] = 1;
      save();
      bump(true, 10);
    }
    const b = $('#fx');
    b.classList.remove('cli');
    b.innerHTML = `<div class="flm-e"><b>À retenir</b><p>${filmNb(F.ret)}</p></div><div class="flm-b"><button class="btn y pa-nx" id="fnx">${F.c === 'c' ? 'Chantier suivant' : 'Panne suivante'} : ${esc(nx.t)}</button>${F.sim ? `<button class="btn" id="fsi">${ic('wrench')} La même panne, à toi de jouer</button>` : ''}<button class="btn" id="fre">Revoir</button></div>`;
    $('#fnx').onclick = () => (audioStop(), go(() => filmJoue(nx.id, back)));
    $('#fre').onclick = () => ((joue = true), (seen = 0), entre(0));
    if (F.sim) $('#fsi').onclick = () => (audioStop(), filmSim(F.sim, () => filmJoue(id, back)));
    joue = false;
    icone();
  };
  const va1 = i => {
    if (i >= N) return fin();
    if (!question(i)) entre(i);
  };
  $('#fk').onclick = () => (audioStop(), go(back));
  $('#f1').onclick = () => ((joue = true), entre(pose ? k : te > 2 || !k ? k : k - 1));
  $('#f3').onclick = () => {
    joue = true;
    if (pose) return entre(k + 1);
    if (fini) return;
    va1(k + 1);
    icone();
  };
  const bascule = () => {
    if (pose) return;
    if (fini) return ((joue = true), (seen = 0), entre(0));
    joue = !joue;
    if (joue) entre(k);
    else audioStop();
    icone();
  };
  $('#f2').onclick = $('#fb').onclick = svg.onclick = bascule;
  $$('#fp button').forEach(b => (b.onclick = () => ((joue = true), entre(+b.dataset.e))));
  $('#fv').onclick = () => {
    va.voix = !va.voix;
    save();
    $('#fv').innerHTML = ic(va.voix ? 'son' : 'muet') + '<span>Voix</span>';
    $('#fv').setAttribute('aria-pressed', va.voix);
    if (!pose && !fini) entre(k);
  };
  if ($('#fd'))
    $('#fd').onchange = e => {
      s.devine = e.target.checked;
      save();
    };
  let img = 0;
  const loop = now => {
    if (!cvOk()) return audioStop();
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (document.hidden || fini) return;
    const e = F.st[k];
    svg.classList.toggle('stop', !joue);
    svg.classList.toggle('parle', joue && !!attend);
    if (joue && !pose) {
      te += dt;
      const A = e.acts || [],
        n = Math.min(A.length, Math.floor((te - 0.7) / FILM_DT) + 1);
      let chg = false;
      while (fait < n && fait < A.length) {
        if (e.k === 'tab') filmTb(Z.T, A[fait]);
        else filmAct(Z, A[fait]);
        fxSound('tick');
        fait++;
        chg = true;
      }
      if (chg || ++img % 5 === 0) sc = scene();
      const b = $$('#fp button')[k];
      if (b) b.firstChild.style.width = Math.min(100, (te / dur) * 100) + '%';
      if (te > dur && !attend) return va1(k + 1);
    }
    // caméra et pointes de touche glissent vers leur but
    const c = filmCam(sc.cam, e.me),
      q = Math.min(1, dt * 5);
    if (!cam) cam = { ...c };
    else for (const z of ['x', 'y', 'z']) cam[z] += (c[z] - cam[z]) * q;
    monde.children[1].setAttribute('transform', filmTf(cam));
    if (e.me) {
      const t0 = filmT0(e),
        u = aClamp((te - t0) / 0.7),
        lu = aClamp((te - t0 - 0.75) * 4);
      if (lu > 0.1 && !ding) ((ding = true), fxSound('tick'));
      const h = filmMesure(
        F,
        e,
        Z,
        sc,
        cam,
        joue ? lu : ding ? 1 : lu,
        (pr = filmPointes(e, sc, cam, pr, joue ? u : 1))
      );
      if (fm._h !== h) ((fm.innerHTML = h), (fm._h = h));
    } else {
      pr = null;
      if (fm._h) ((fm.innerHTML = ''), (fm._h = ''));
    }
  };
  entre(0);
  requestAnimationFrame(loop);
}

/** Rejouer la panne dans le simulateur, seul ou avec le chef. */
function filmSim(k, back) {
  const st = newSim({ k });
  st.gr = ri(0, 97);
  go(() => sosRun(st, back));
}

// ---------- la filmothèque ----------
function filmHome(back = home, but = null, onglet = null) {
  bacDefsOn();
  const s = flS(),
    c = onglet || s.ong || 'd',
    A = FILMS.filter(f => f.c === c),
    n = A.filter(f => s.vu[f.id]).length,
    nx = A.find(f => !s.vu[f.id]) || A[0],
    q = c === 'd';
  s.ong = c;
  const carte = f =>
    `<button class="flm-k${s.vu[f.id] ? ' vu' : ''}" data-f="${f.id}"><span class="flm-i" data-i="${f.id}"></span>${filmImp(f) ? '<em class="flm-im">Imprévu</em>' : ''}<b>${esc(f.t)}</b><small>${esc(f.s)}</small></button>`;
  app.innerHTML = `<div class="wrap an flm-h" style="--c:#2457c5;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ht"><h1>Interventions filmées</h1><p>${q ? 'Tu suis un électricien chez le client : il écoute, il élimine, il mesure, il répare, il contrôle.' : 'Un chantier du début à la fin. Dans les chantiers à imprévu, on découvre quelque chose en route, et c’est à toi de choisir.'}</p></header>
 ${FILMS.some(f => f.c === 'c') ? `<div class="flm-t" role="tablist"><button role="tab" data-c="d" aria-selected="${q}">Dépannages <em>${FILMS.filter(f => f.c === 'd').length}</em></button><button role="tab" data-c="c" aria-selected="${!q}">Chantiers <em>${FILMS.filter(f => f.c === 'c').length}</em></button></div>` : ''}
 <button class="flm-n" data-f="${nx.id}"><span class="flm-i" data-i="${nx.id}"></span><span class="flm-nt"><small>${n ? (n === A.length ? 'Tout est vu, à revoir' : `${n} sur ${A.length} vus. Le suivant`) : 'Commence par celui-ci'}</small><b>${esc(nx.t)}</b></span>${ic('lire')}</button>
 ${q ? `<div class="cn-search">${ic('search')}<input type="search" id="fq" placeholder="Chercher : chauffe-eau, neutre, moteur…" aria-label="Chercher un film" autocomplete="off"></div>` : ''}
 ${
   q
     ? ''
     : `<div class="flm-ga">${FILM_G.filter(g => g[2] === c)
         .map(
           ([g, t]) =>
             `<button data-g="${g}">${esc(t.replace('Imprévus : ', '').replace(/^./, z => z.toUpperCase()))} <em>${A.filter(f => f.g === g).length}</em></button>`
         )
         .join('')}</div>`
 }
 ${FILM_G.filter(g => g[2] === c)
   .map(
     ([g, t]) =>
       `<section id="fg-${g}"><h2 class="sec">${esc(t)}</h2><div class="flm-g">${A.filter(f => f.g === g)
         .map(carte)
         .join('')}</div></section>`
   )
   .join('')}<p class="muted" id="f0" hidden>Aucun film avec ces mots.</p></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-c]').forEach(b => (b.onclick = () => filmHome(back, null, b.dataset.c)));
  $$('[data-g]').forEach(
    b => (b.onclick = () => $('#fg-' + b.dataset.g).scrollIntoView({ behavior: 'smooth', block: 'start' }))
  );
  $$('[data-f]').forEach(
    b => (b.onclick = () => go(() => filmJoue(b.dataset.f, () => filmHome(back, b.dataset.f))))
  );
  if (!isPro()) $$('[data-f]').forEach(b => filmGet(b.dataset.f) !== A[0] && lockBtn(b, 'ce film'));
  const io = new IntersectionObserver(
    E =>
      E.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const f = filmGet(e.target.dataset.i);
        e.target.innerHTML = filmImage(f, f.v == null ? filmAffiche(f) : f.v);
      }),
    { rootMargin: '300px' }
  );
  $$('[data-i]').forEach(x => io.observe(x));
  const net = t =>
    t
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  if ($('#fq'))
    $('#fq').oninput = e => {
      const M = net(e.target.value).split(/\s+/).filter(Boolean);
      let vide = true;
      $$('.flm-g [data-f]').forEach(b => {
        const f = filmGet(b.dataset.f),
          T = f._t || (f._t = net([f.t, f.s, f.ret, ...f.st.map(filmTx)].join(' ')));
        b.hidden = !M.every(m => T.includes(m));
        if (!b.hidden) vide = false;
      });
      $$('.flm-h section').forEach(x => (x.hidden = !x.querySelector('[data-f]:not([hidden])')));
      $('#f0').hidden = !vide;
    };
  if (but) {
    const b = $(`.flm-g [data-f="${but}"]`);
    if (b) b.scrollIntoView({ block: 'center' });
  }
}
/** Affiche d'un film : son gros plan, sinon la première mesure. */
const filmAffiche = f => {
  const z = f.st.findIndex(e => e.imp && e.k === 'gp'),
    i = z >= 0 ? z : f.st.findIndex(e => e.k === 'gp');
  return i >= 0
    ? i
    : Math.max(
        0,
        f.st.findIndex(e => e.me)
      );
};
