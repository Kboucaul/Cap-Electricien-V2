/**
 * Dictionnaire de l'électricien : le moteur
 *
 * Les fiches sont écrites dans les fichiers 72b à 72h, en texte (format expliqué en tête de 72b).
 * dicoTout() les lit une seule fois, puis ajoute une fiche courte pour chaque mot du vocabulaire des chapitres qui n'en a pas.
 * Les mots connus sont surlignés en jaune dans les textes de l'application (72i) ; les toucher ouvre leur fiche par-dessus l'écran.
 * État enregistré : S.dico = { vu: { id: date } }
 */
const DICO_SRC = [];
const dico = (f, t) => DICO_SRC.push([f, t]);
/** Les familles, dans l'ordre d'affichage : [nom, icône, couleur]. */
const DICO_F = {
  gran: ['Grandeurs et lois', 'bolt', '#f5a800'],
  mes: ['Mesurer', 'meter', '#00838f'],
  secu: ['Se protéger', 'lock', '#c62828'],
  prot: ['Protections et tableau', 'plug', '#2457c5'],
  cab: ['Fils, câbles et conduits', 'cable', '#e65100'],
  ecl: ['Éclairage et commandes', 'bulb', '#b8860b'],
  log: ['Le logement et la norme', 'vtoit', '#2e7d32'],
  sch: ['Schémas et repérage', 'schema', '#5e35b1'],
  dep: ['Contrôler et dépanner', 'wrench', '#ad1457'],
  mot: ['Moteurs et industrie', 'gest', '#37474f'],
  com: ['Réseaux et bâtiment connecté', 'wifi', '#0277bd'],
  nrj: ['Énergie, solaire, recharge', 'bolt', '#558b2f'],
  res: ['Le réseau électrique', 'schema', '#6d4c41'],
  cht: ['Chantier et métier', 'user', '#7b1fa2'],
  voc: ['Vocabulaire des chapitres', 'book', '#607d8b']
};
/** Chapitres dont le vocabulaire n'est pas celui du métier. */
const DICO_NON = ['maths', 'general'];
let DICO = null;
const dicoN = s =>
  nrm(String(s).replace(/[’`]/g, "'").replace(/[‑–]/g, '-'))
    .replace(/[\s\u00a0\u202f]+/g, ' ')
    .trim();
const dicoS = () => S.dico || (S.dico = { vu: {} });

function dicoTout() {
  if (DICO) return DICO;
  const L = [],
    K = new Map();
  const pose = (e, t) => {
    const n = dicoN(t);
    if (n && !K.has(n)) K.set(n, e);
  };
  for (const [f, txt] of DICO_SRC)
    for (const b of txt.replace(/'/g, '’').split(/\n(?=@)/)) {
      const l = b.trim().split('\n');
      if (l[0][0] !== '@') continue;
      const [t, a = ''] = l[0].slice(1).split('|'),
        e = {
          f,
          t: t.trim().replace('°', ''),
          nt: t[0] === '°', // nom trop courant : il ne devient pas un lien
          a: a
            .split(a.includes(';') ? ';' : ',')
            .map(x => x.trim())
            .filter(Boolean),
          d: '',
          q: [],
          p: [],
          v: [],
          x: [],
          n: [],
          w: [],
          l: []
        };
      for (const s of l.slice(1)) {
        const r = s.slice(2).trim();
        if (s[0] === '=') e.d = r;
        else if (s[0] === '?') e.q.push(r);
        else if (s[0] === '+') e.p.push(r);
        else if (s[0] === '*') e.v.push(r);
        else if (s[0] === '!') e.x.push(r);
        else if (s[0] === '~') e.n.push(...r.split(/ ~ /));
        else if (s[0] === '>') e.w.push(...r.split(', ').map(x => x.trim()));
        else if (s[0] === ':') e.l.push(...r.split(' '));
      }
      e.id = dicoN(e.t).replace(/[^a-z0-9]+/g, '-');
      L.push(e);
    }
  for (const e of L) pose(e, e.t);
  for (const e of L) for (const a of e.a) pose(e, a.replace('°', ''));
  // les mots du vocabulaire des chapitres
  for (const m of MODS) {
    if (DICO_NON.includes(m.id)) continue;
    for (const [t, d] of m.gloss || []) {
      const nu = t.replace(/\s*\(.*?\)\s*/g, '').trim(),
        c = K.get(dicoN(t)) || K.get(dicoN(nu));
      if (c) continue;
      const e = { f: 'voc', t: nu, a: [], d, q: [], p: [], v: [], x: [], n: [], w: [], l: [], m: m.id };
      e.id = dicoN(nu).replace(/[^a-z0-9]+/g, '-');
      L.push(e);
      pose(e, nu);
    }
  }
  DICO = { L, K, I: new Map(L.map(e => [e.id, e])) };
  return DICO;
}
const dicoGet = t => {
  const D = dicoTout();
  return D.I.get(t) || D.K.get(dicoN(t)) || null;
};

// ---------- ce qui parle du mot ailleurs dans l'application ----------
/** Expression qui reconnaît un mot et ses pluriels dans un texte normalisé. */
function dicoRe(e, g) {
  const A = [e.t, ...e.a.filter(a => a[0] !== '°')].map(a =>
    dicoN(a)
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .split(' ')
      .map(w => (/[a-z]{3}$/.test(w) && !/[sx]$/.test(w) ? w + '[sx]?' : w))
      .join(' ')
  );
  return new RegExp(`(?:^|[^a-z0-9])(?:${A.sort((a, b) => b.length - a.length).join('|')})(?![a-z0-9])`, g);
}
const DICO_TX = {}; // textes normalisés, gardés
const dicoTx = (k, f) => DICO_TX[k] || (DICO_TX[k] = f());
const dicoNb = (r, t) => (t.match(r) || []).length;
function dicoLiens(e) {
  if (e._l) return e._l;
  const g = dicoRe(e, 'g'),
    dans = t => ((g.lastIndex = 0), g.test(t)),
    choisi = k => e.l.filter(c => c.startsWith(k + ':')).map(c => c.slice(3)),
    tri = (L, k, note, n, min) => {
      const C = choisi(k),
        R = L.map(o => [o.id, C.includes(o.id) ? 1000 - C.indexOf(o.id) : note(o)])
          .filter(q => q[1] >= min)
          .sort((a, b) => b[1] - a[1]);
      return R.slice(0, Math.max(n, C.length)).map(q => q[0]);
    };
  const co = [];
  for (const m of MODS)
    carnetSecs(m).forEach(s => {
      const T = dicoTx('c' + m.id + s.h, () => [
          dicoN(s.h),
          dicoN(s.md.replace(/[*#|]/g, ' ')),
          dicoN((s.md.match(/\*\*(.+?)\*\*/g) || []).join(' | ').replace(/\*/g, ''))
        ]),
        n = dicoNb(g, T[1]);
      const z = (dans(T[0]) ? 14 : 0) + Math.min(9, n) + 2 * Math.min(4, dicoNb(g, T[2]));
      if (z >= (e.m === m.id ? 1 : 3)) co.push({ m, s, z });
    });
  co.sort((a, b) => b.z - a.z);
  const an = tri(
      ANIMS,
      'an',
      a => {
        const T = dicoTx('a' + a.id, () => [
          dicoN(a.t),
          dicoN(a.s + ' ' + a.et.map(q => anTxt(q.x)).join(' '))
        ]);
        return (dans(T[0]) ? 12 : 0) + dicoNb(g, T[1]) * 2;
      },
      3,
      4
    ),
    fi = tri(
      FILMS,
      'fi',
      f => {
        const T = dicoTx('f' + f.id, () => [
          dicoN(f.t + ' ' + f.s + ' ' + f.ret),
          dicoN(
            f.st
              .map(q => (typeof q.x === 'string' ? q.x : ''))
              .join(' ')
              .replace(/\*/g, '')
          )
        ]);
        return dicoNb(g, T[0]) * 5 + dicoNb(g, T[1]) * 1.5;
      },
      3,
      4
    ),
    tl = tri(
      Object.values(TP),
      'tp',
      t => (dans(dicoN(t.t)) ? 12 : 0) + dicoNb(g, dicoN(JSON.stringify([t.h, t.l]) || '')) * 2,
      2,
      4
    ),
    ap = tri(AP, 'ap', a => (dans(dicoN(a.n + ' ' + a.quoi)) ? 6 : 0), 2, 5),
    au = e.l.filter(c => /^(mm|ge|cs):/.test(c)),
    to = choisi('to').filter(t => TOOLS[t]);
  const qs = ALL.filter(q => ['qcm', 'vf', 'num'].includes(q.k) && q.t && dans(dicoN(q.t)));
  return (e._l = { co: co.slice(0, 4), an, fi, tl, ap, au, to, qs });
}

// ---------- la fiche, par-dessus l'écran ----------
let DICO_P = []; // les fiches ouvertes, la dernière au-dessus
const dicoOuvert = () => !!document.getElementById('dico');
function dicoFerme() {
  const d = document.getElementById('dico');
  if (d) d.remove();
  DICO_P = [];
  document.documentElement.classList.remove('an-lock');
}
function dicoFiche(t, retour) {
  const e = typeof t === 'string' ? dicoGet(t) : t;
  if (!e) return;
  if (!retour) DICO_P.push({ e, y: 0 });
  if (!dicoS().vu[e.id]) {
    dicoS().vu[e.id] = Date.now();
    save();
  }
  let d = document.getElementById('dico');
  if (!d) {
    d = document.createElement('div');
    d.id = 'dico';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    document.body.append(d);
    document.documentElement.classList.add('an-lock');
  }
  const F = DICO_F[e.f],
    l = dicoLiens(e),
    D = dicoTout(),
    P = (L, c) => L.map(x => `<p${c ? ` class="${c}"` : ''}>${typo(esc(x))}</p>`).join(''),
    sec = (h, x) => (x ? `<section><h3>${h}</h3>${x}</section>` : ''),
    lien = (k, r, i, b, s, vu) =>
      `<button class="dc-l${vu ? ' vu' : ''}" data-k="${k}" data-r="${esc(r)}">${ic(i)}<span><b>${esc(b)}</b><small>${esc(s)}</small></span></button>`,
    val = v => {
      const i = v.indexOf(' : ');
      return i > 0 && i < 60
        ? `<div><dt>${esc(v.slice(0, i))}</dt><dd>${typo(esc(v.slice(i + 3)))}</dd></div>`
        : `<div class="seul"><dd>${typo(esc(v))}</dd></div>`;
    },
    voisin = e.w.map(w => D.K.get(dicoN(w))).filter(x => x && x !== e);
  const seul = paOn();
  const L = [
    ...l.an.map(r => lien('an', r, 'lire', anGet(r).t, 'Animation', anS().vu[r])),
    ...l.fi.map(r => lien('fi', r, 'camera', filmGet(r).t, 'Film de chantier', flS().vu[r])),
    ...l.co.map(c =>
      lien('co', c.m.id + '|' + c.s.h, 'book', c.s.h, `Cours : ${c.m.t}`, luS(c.m.id).includes(c.s.h))
    ),
    ...l.ap.map(r => lien('ap', r, 'gest', apGet(r).n, 'Appareil en main')),
    ...l.tl.map(r => lien('tp', r, 'lab3', TP[r].t, 'Labo théorique')),
    ...l.au.map(c => {
      const [k, r] = paCode(c);
      return lien(k, r, PA_K[k].i, PA_K[k].t(r), PA_K[k].n);
    }),
    ...(seul ? [] : l.to.map(r => lien('to', r, TOOLS[r].i, TOOLS[r].n, 'Atelier')))
  ];
  d.innerHTML = `<div class="dc" style="--c:${F[2]}"><header><button class="lec-r" id="dcr" aria-label="${DICO_P.length > 1 ? 'Fiche précédente' : 'Fermer'}">${ic(DICO_P.length > 1 ? 'back' : 'x')}</button><span>${ic(F[1])} ${F[0]}</span>${DICO_P.length > 1 ? `<button class="lec-r" id="dcx" aria-label="Fermer">${ic('x')}</button>` : ''}</header>
 <div class="dc-c" tabindex="-1"><h2>${esc(e.t)}</h2>${
   e.a.filter(a => a[0] !== '°' && dicoN(a) !== dicoN(e.t)).length
     ? `<p class="dc-a">On dit aussi : ${e.a
         .filter(a => a[0] !== '°')
         .slice(0, 5)
         .map(esc)
         .join(', ')}</p>`
     : ''
 }<p class="dc-d">${typo(esc(e.d))}</p>
 ${l.an.length ? `<button class="dc-i" data-k="an" data-r="${l.an[0]}" aria-label="Voir l’animation ${esc(anGet(l.an[0]).t)}"><canvas width="720" height="560"></canvas><span>${ic('lire')} ${esc(anGet(l.an[0]).t)}</span></button>` : ''}
 ${sec('Comment ça marche', P(e.q))}${sec('Les valeurs à retenir', e.v.length ? `<dl class="dc-v">${e.v.map(val).join('')}</dl>` : '')}${sec('Bon à savoir', P(e.p))}${sec('Les pièges', P(e.x, 'dc-w'))}${sec(
   'À ne pas confondre',
   e.n
     .map(x => {
       const i = x.indexOf(' : '),
         o = D.K.get(dicoN(x.slice(0, i)));
       return `<p>${o && o !== e ? `<button class="dc-m" data-w="${o.id}">${esc(x.slice(0, i))}</button>` : `<b>${esc(x.slice(0, i))}</b>`} : ${typo(esc(x.slice(i + 3)))}</p>`;
     })
     .join('')
 )}
 ${sec('Pour aller plus loin', L.length ? `<div class="dc-ls">${L.join('')}</div>` : '')}
 ${!seul && l.qs.length >= 4 ? `<button class="btn y" id="dcq">M’entraîner : ${Math.min(10, l.qs.length)} questions sur ce mot</button>` : ''}
 ${sec('Les mots voisins', voisin.length ? `<div class="dc-vs">${voisin.map(w => `<button data-w="${w.id}">${esc(w.t)}</button>`).join('')}</div>` : '')}</div></div>`;
  const q = s => d.querySelector(s),
    C = q('.dc-c');
  if (l.an.length) anImage(q('.dc-i canvas'), anGet(l.an[0]), 99);
  const prec = () => {
    DICO_P.pop();
    if (!DICO_P.length) return dicoFerme();
    dicoFiche(DICO_P[DICO_P.length - 1].e, true);
  };
  q('#dcr').onclick = prec;
  if (q('#dcx')) q('#dcx').onclick = dicoFerme;
  d.onclick = ev => ev.target === d && dicoFerme();
  C.onscroll = () => DICO_P.length && (DICO_P[DICO_P.length - 1].y = C.scrollTop);
  d.querySelectorAll('[data-w]').forEach(b => (b.onclick = () => dicoFiche(b.dataset.w)));
  d.querySelectorAll('[data-k]').forEach(b => (b.onclick = () => dicoVers(b.dataset.k, b.dataset.r)));
  if (q('#dcq'))
    q('#dcq').onclick = () => {
      dicoFerme();
      go(() =>
        play(shuf(l.qs.slice()).slice(0, 10), { c: F[2], showMod: true, back: () => dicoHome(home, e.id) })
      );
    };
  C.scrollTop = retour ? DICO_P[DICO_P.length - 1].y : 0;
  C.focus({ preventScroll: true });
}
/** Un passage du cours, lu dans la fiche. */
function dicoCours(r) {
  const i = r.indexOf('|'),
    m = MODS.find(x => x.id === r.slice(0, i)),
    s = carnetSecs(m).find(x => x.h === r.slice(i + 1)),
    d = document.getElementById('dico');
  d.innerHTML = `<div class="dc" style="--c:${m.col};--on:${onC(m.col)}"><header><button class="lec-r" id="dcr" aria-label="Revenir à la fiche">${ic('back')}</button><span>${ic('book')} ${esc(m.t)}</span><button class="lec-r" id="dcx" aria-label="Fermer">${ic('x')}</button></header><div class="dc-c" tabindex="-1"><article class="cours one">${md(s.md, FIGS[m.id])}</article></div></div>`;
  d.querySelector('#dcr').onclick = () => dicoFiche(DICO_P[DICO_P.length - 1].e, true);
  d.querySelector('#dcx').onclick = dicoFerme;
  const e = DICO_P[DICO_P.length - 1].e,
    g = dicoRe(e),
    p = [...d.querySelectorAll('p,li,td,.key,.warn')].find(x => g.test(dicoN(x.textContent)));
  if (p) {
    p.classList.add('found');
    setTimeout(() => p.scrollIntoView({ block: 'center' }), 60);
  }
}
/** Ouvre un film, un labo… puis revient exactement à l'écran d'avant, fiche comprise. */
let DICO_G = null; // l'écran mis de côté
function dicoVers(k, r) {
  if (k === 'co') return dicoCours(r);
  if (k === 'an') return animOver(r);
  if (k === 'to') {
    dicoFerme();
    return toolOpen(r);
  }
  const d = document.getElementById('dico'),
    y = scrollY,
    pa = PA,
    cl = document.body.className,
    pile = DICO_P,
    avant = DICO_G,
    G = document.createElement('div');
  d.remove();
  document.documentElement.classList.remove('an-lock');
  audioStop();
  const bar = document.getElementById('pabar');
  if (bar) bar.remove();
  G.append(...app.childNodes);
  G._av = avant;
  DICO_G = G;
  PA = null;
  document.body.classList.remove('pa-on', 'pa-fini');
  const back = () => {
    audioStop();
    app.replaceChildren(...G.childNodes);
    DICO_G = avant;
    PA = pa;
    document.body.className = cl;
    if (bar) document.body.append(bar);
    scrollTo(0, y);
    DICO_P = pile;
    dicoFiche(pile[pile.length - 1].e, true);
  };
  go(() => PA_K[k].go(r, back, 0));
}
/** Un écran mis de côté doit rester vivant : ses boucles de dessin l'attendent. */
const dicoGarde = el => {
  for (let g = DICO_G; g; g = g._av) if (g.contains(el)) return true;
  return false;
};

// ---------- la page du dictionnaire ----------
/** Les fiches dont le nom, une autre forme ou la définition contient ces lettres. */
function dicoCherche(s, n = 3) {
  const q = dicoN(s),
    note = e => {
      const A = [e.t, ...e.a].map(x => dicoN(x.replace('°', '')));
      if (A[0] === q) return 6;
      if (A.includes(q)) return 5;
      if (A[0].startsWith(q)) return 4;
      if (A.some(a => a.startsWith(q))) return 3;
      if (A.some(a => a.includes(q))) return 2;
      return n > 3 && q.length > 3 && dicoN(e.d).includes(q) ? 1 : 0;
    };
  return dicoTout()
    .L.map(e => [note(e), e])
    .filter(x => x[0])
    .sort((a, b) => b[0] - a[0] || a[1].t.length - b[1].t.length)
    .slice(0, n)
    .map(x => x[1]);
}
function dicoHome(back = home, ouvre = null) {
  const D = dicoTout(),
    vu = dicoS().vu,
    L = D.L.slice().sort((a, b) => a.t.localeCompare(b.t, 'fr')),
    n = D.L.filter(e => vu[e.id]).length,
    F = Object.keys(DICO_F),
    jour = L.filter(e => e.f !== 'voc')[Math.floor(Date.now() / 864e5) % L.filter(e => e.f !== 'voc').length];
  let f = S.dico.f || '';
  app.innerHTML = `<div class="wrap dch"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ht"><h1>Le dictionnaire</h1><p>${D.L.length} mots du métier. Tu en as lu ${n}. Partout dans l’appli, un mot surligné en jaune s’ouvre d’un toucher.</p></header>
 <div class="cn-search">${ic('search')}<input type="search" id="dq" placeholder="Chercher un mot" aria-label="Chercher un mot" autocomplete="off" enterkeyhint="search"></div>
 <button class="dch-j" id="dj"><small>Le mot du jour</small><b>${esc(jour.t)}</b><span>${esc(jour.d)}</span></button>
 <div class="dch-f" role="group" aria-label="Familles">${['', ...F].map(k => `<button data-f="${k}" aria-pressed="${k === f}">${k ? DICO_F[k][0] : 'Tout'}</button>`).join('')}</div>
 <div id="dl"></div></div>`;
  $('#bk').onclick = () => go(back);
  $('#dj').onclick = () => dicoFiche(jour);
  const liste = () => {
    const q = dicoN($('#dq').value);
    let R = L;
    if (q) R = dicoCherche(q, 60);
    else if (f) R = L.filter(e => e.f === f);
    let let0 = '';
    $('#dj').hidden = !!q || !!f;
    $('#dl').innerHTML = R.length
      ? R.map(e => {
          const c = /^[a-z]/.test(dicoN(e.t)) ? dicoN(e.t)[0].toUpperCase() : '0-9',
            h = !q && c !== let0 ? `<h2>${c}</h2>` : '';
          if (!q) let0 = c;
          return `${h}<button class="dch-m${vu[e.id] ? ' vu' : ''}" data-e="${e.id}" style="--c:${DICO_F[e.f][2]}"><b>${esc(e.t)}</b><small>${esc(e.d)}</small></button>`;
        }).join('')
      : `<p class="muted">Pas de fiche pour « ${esc($('#dq').value)} ». Essaie un mot plus court.</p>`;
    $$('#dl [data-e]').forEach(
      b =>
        (b.onclick = () => {
          b.classList.add('vu');
          dicoFiche(b.dataset.e);
        })
    );
  };
  $('#dq').oninput = liste;
  $$('.dch-f button').forEach(
    b =>
      (b.onclick = () => {
        f = S.dico.f = b.dataset.f;
        $('#dq').value = '';
        $$('.dch-f button').forEach(x => x.setAttribute('aria-pressed', x === b));
        liste();
      })
  );
  liste();
  if (ouvre) dicoFiche(ouvre);
}
