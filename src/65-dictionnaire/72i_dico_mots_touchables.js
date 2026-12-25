/**
 * Les mots du métier, surlignés en jaune dans les textes de l'application.
 *
 * Un observateur attend que l'écran se pose, puis parcourt les textes neufs. Chaque mot n'est surligné qu'une fois par partie.
 * Jamais dans un bouton, un titre, un schéma, une question pas encore répondue, un examen ou un jeu.
 */
let DICO_R = null;
function dicoMotif() {
  if (DICO_R) return DICO_R;
  const D = dicoTout(),
    A = new Map(),
    G = new Map();
  for (const e of D.L) {
    if (e.f === 'voc') continue; // définition courte : le dictionnaire suffit
    for (const x of [e.nt ? '°' + e.t : e.t, ...e.a]) {
      const a = x.replace(/^°/, ''),
        n = dicoN(a),
        o = { e, a, sig: a.length < 4 || (/[A-Z].*[A-Z0-9]/.test(a) && !/[a-zà-ÿ]{2}/.test(a)) };
      if (a.length < 2) continue;
      if (!G.has(n)) G.set(n, o); // mot mis en gras tout seul : les formes « ° » comptent aussi
      if (x[0] !== '°' && !A.has(n)) A.set(n, o);
    }
  }
  const src = [...A.values()]
    .map(o => o.a)
    .sort((a, b) => b.length - a.length)
    .map(a =>
      a
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/['’]/g, "['’]")
        .replace(/-/g, '[-‑]')
        .split(' ')
        .map(w => (/[a-zà-ÿ]{3}$/i.test(w) && !/[sxz]$/i.test(w) ? w + '[sx]?' : w))
        .join('[\\s\\u00a0\\u202f]+')
    );
  return (DICO_R = {
    A,
    G,
    re: new RegExp(`(^|[^\\p{L}\\d²])(${src.join('|')})(?![\\p{L}\\d]|-\\p{L})`, 'giu')
  });
}
/** Le mot trouvé dans un texte : la fiche, ou rien si un sigle n'est pas écrit en capitales. */
function dicoMot(t, gras) {
  const A = dicoMotif()[gras ? 'G' : 'A'],
    n = dicoN(t),
    o =
      A.get(n) ||
      A.get(n.replace(/[sx]$/, '')) ||
      A.get(n.replace(/[sx](?= |$)/g, '')) ||
      A.get(n.replace(/[sx](?= )/, ''));
  return !o || (o.sig && t.replace(/s$/, '') !== o.a.replace(/s$/, '')) ? null : o.e;
}
const DICO_OU = 'p,li,td,dd,.an-x,.fb,.key,.warn,.chant,.dc-w,blockquote,figcaption',
  DICO_PAS =
    '#ex,#crex,#hex,button,a,label,summary,svg,canvas,input,textarea,select,h1,h2,h3,h4,h5,h6,th,.nomot,.mot,.fx,.back,.note,.muted,.ht,.jx,.cj-g,.rn-g,.sv-g,.vl-g,.rn-ov,.exam,.boite,.bo-g,.dch,#pabar,.cab-d,.bo-in,.l3-sub,.mlab,.sv-logo,.tag,.pa-src,.pa-ms,#toast,.vg,.dc-a,.dc-d,.card .q,.qst,.flm-q,.lec-f h2,header,nav,footer,.foot,.rf-l,.sos-5,.sos-pl,.em-l,.em-g,.tbhint,.bo-pt,.cab-steps,.l3-note,.xe-d';
function dicoSpan(e, t) {
  const x = document.createElement('span');
  x.className = 'mot';
  x.dataset.mot = e.id;
  x.setAttribute('role', 'button');
  x.tabIndex = 0;
  x.textContent = t;
  return x;
}
function dicoSurligne(racine) {
  if (S.dico && S.dico.non) return;
  const { re } = dicoMotif(),
    B = [];
  if (racine.matches && racine.matches(DICO_OU)) B.push(racine);
  racine.querySelectorAll('h2,h3,' + DICO_OU).forEach(x => B.push(x));
  const fiche =
    racine.closest && racine.closest('#dico') && DICO_P.length ? DICO_P[DICO_P.length - 1].e : null;
  let vus = new Set(fiche ? [fiche] : []);
  for (const b of B) {
    if (/^H[23]$/.test(b.tagName)) {
      if (!fiche) vus = new Set();
      continue;
    }
    if (b._dc === b.textContent || b.closest(DICO_PAS)) continue;
    b._dc = b.textContent;
    b.querySelectorAll('.mot').forEach(m => vus.add(dicoGet(m.dataset.mot)));
    // un mot important écrit seul en gras (« courant », « pince ») : sa fiche, même si la forme est trop banale ailleurs
    b.querySelectorAll('b,strong').forEach(g => {
      if (g.childNodes.length !== 1 || g.firstChild.nodeType !== 3 || g.closest(DICO_PAS)) return;
      const t = g.textContent.trim(),
        e = t.length > 1 && t.length < 40 && dicoMot(t, true);
      if (!e || vus.has(e)) return;
      vus.add(e);
      g.replaceChildren(dicoSpan(e, g.textContent));
    });
    const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT),
      T = [];
    while (w.nextNode())
      if (w.currentNode.data.trim().length > 1 && !w.currentNode.parentNode.closest(DICO_PAS))
        T.push(w.currentNode);
    for (const t of T) {
      re.lastIndex = 0;
      let m,
        i = 0,
        F = null;
      const s = t.data;
      while ((m = re.exec(s))) {
        const e =
          /^contact direct$/i.test(m[2]) && / entre/.test(s.slice(re.lastIndex, re.lastIndex + 6))
            ? null
            : dicoMot(m[2]);
        re.lastIndex = m.index + m[0].length;
        if (!e || vus.has(e)) continue;
        // une ligne rangée en colonnes se casserait en morceaux
        if (/flex|grid/.test(getComputedStyle(t.parentNode).display)) break;
        vus.add(e);
        F = F || document.createDocumentFragment();
        const d = m.index + m[1].length;
        F.append(s.slice(i, d), dicoSpan(e, m[2]));
        i = d + m[2].length;
      }
      if (F) {
        F.append(s.slice(i));
        t.replaceWith(F);
      }
    }
    b._dc = b.textContent;
  }
}
function dicoVeille() {
  let att = new Set(),
    t = 0;
  const passe = () => {
    t = 0;
    const L = [...att].filter(x => x.isConnected);
    att = new Set();
    for (const x of L) if (!L.some(y => y !== x && y.contains(x))) dicoSurligne(x);
  };
  new MutationObserver(M => {
    for (const m of M)
      for (const n of m.addedNodes) {
        const x = n.nodeType === 1 ? n : n.parentNode;
        if (!x || x.nodeType !== 1 || (x.classList && x.classList.contains('mot'))) continue;
        if (x.closest('svg,canvas,.nomot,.cj-g,.rn-g')) continue;
        att.add(x);
      }
    if (att.size && !t) t = setTimeout(passe, 180);
  }).observe(document.body, { childList: true, subtree: true });
  const ouvre = e => {
    const m = e.target.closest && e.target.closest('.mot');
    if (!m || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    e.stopPropagation();
    dicoFiche(m.dataset.mot);
  };
  document.addEventListener('click', ouvre, true);
  document.addEventListener('keydown', ouvre, true);
}
