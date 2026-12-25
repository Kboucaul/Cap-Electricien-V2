/**
 * Labo d'expertise : on t'appelle pour dire ce que vaut une installation.
 *
 * Une maison en coupe, des points à contrôler. Pour chacun : choisir l'outil, lire, décider (bon, à refaire, danger).
 * Puis le rapport : l'ordre des travaux, et les mots pour le dire au client.
 * XE_L : dossiers écrits, [point, variante]. « Dossier surprise » : tirage au sort.
 * État enregistré : S.exp = { n dossiers faits, best: { id: note } }.
 */
const XE_L = [
  {
    id: 'studio',
    t: 'Le studio à louer',
    cl: 'M. Tessier',
    an: 1978,
    h: 'Il veut louer son studio en septembre. « Tout marche, je veux juste être sûr. »',
    p: [
      ['acces', 0],
      ['ddr', 1],
      ['volume', 1],
      ['prise', 0],
      ['casse', 1]
    ]
  },
  {
    id: 'chef',
    t: 'Vieux, mais sain',
    cl: 'Mme Aubert',
    an: 1984,
    h: 'Son neveu lui a dit que tout était à refaire. Le devis fait 14 000 euros. Elle veut un deuxième avis.',
    p: [
      ['acces', 0],
      ['ddr', 0],
      ['essai', 0],
      ['terre', 0],
      ['calibre', 0],
      ['capot', 1],
      ['serrage', 0],
      ['les', 0]
    ]
  },
  {
    id: 'grandmere',
    t: 'La maison de la grand-mère',
    cl: 'M. Nogaret',
    an: 1955,
    h: 'Il hérite de la maison, et y emménage dans deux mois avec ses enfants.',
    p: [
      ['acces', 1],
      ['fusible', 1],
      ['tissu', 1],
      ['terre', 1],
      ['domino', 1],
      ['plafond', 1],
      ['bain', 0],
      ['eau', 1]
    ]
  },
  {
    id: 'beaufrere',
    t: 'Refait par le beau-frère',
    cl: 'Mme Pereira',
    an: 2019,
    h: 'Elle achète. Tout est neuf, tout est blanc. « Le vendeur a tout refait lui-même, avec son beau-frère. »',
    p: [
      ['ddr', 0],
      ['calibre', 1],
      ['couleur', 1],
      ['prise', 1],
      ['essai', 0],
      ['volume', 1],
      ['apparent', 0],
      ['capot', 0],
      ['coupe', 1]
    ]
  },
  {
    id: 'coloc',
    t: 'La colocation à cinq',
    cl: 'M. Ferry',
    an: 1996,
    h: 'Cinq étudiants, une cuisine. Le tableau sent le chaud le midi.',
    p: [
      ['serrage', 1],
      ['charge', 1],
      ['multip', 1],
      ['essai', 0],
      ['perdu', 1],
      ['casse', 0],
      ['ddr', 0]
    ]
  },
  {
    id: 'cave',
    t: 'Après l’inondation',
    cl: 'M. Le Goff',
    an: 1989,
    h: 'La rivière est montée dans la cave. Il voudrait remettre le courant ce soir.',
    p: [
      ['isole', 1],
      ['linge', 1],
      ['essai', 1],
      ['terre', 0],
      ['eau', 0],
      ['serrage', 0]
    ]
  },
  {
    id: 'gite',
    t: 'Le gîte et sa piscine',
    cl: 'Mme Santoni',
    an: 2004,
    h: 'Les premiers vacanciers arrivent samedi. L’assurance demande un contrôle.',
    p: [
      ['bassin', 1],
      ['terre', 0],
      ['chute', 1],
      ['essai', 0],
      ['les', 1],
      ['bain', 0],
      ['acces', 0],
      ['casse', 0]
    ]
  },
  {
    id: 'voiture',
    t: 'La voiture dans le garage',
    cl: 'M. Osman',
    an: 2011,
    h: 'Il a fait poser une borne il y a un an, pas cher. Sa voiture refuse parfois de charger.',
    p: [
      ['borne', 1],
      ['terre', 1],
      ['serrage', 1],
      ['calibre', 0],
      ['ddr', 0],
      ['coupe', 0],
      ['perdu', 0]
    ]
  },
  {
    id: 'bebe',
    t: 'Une chambre pour bientôt',
    cl: 'Mme Kessler',
    an: 1991,
    h: 'Le bébé arrive dans trois mois. Elle veut que rien ne puisse lui arriver.',
    p: [
      ['plafond', 1],
      ['casse', 1],
      ['capot', 1],
      ['multip', 0],
      ['tissu', 0],
      ['prise', 1],
      ['essai', 0],
      ['ddr', 1]
    ]
  },
  {
    id: 'neuf',
    t: 'Réception d’une maison neuve',
    cl: 'M. et Mme Diallo',
    an: 2026,
    h: 'Ils reçoivent les clés demain. Ils veulent un œil de plus avant de signer.',
    p: [
      ['acces', 0],
      ['ddr', 0],
      ['essai', 0],
      ['terre', 0],
      ['les', 1],
      ['volume', 0],
      ['serrage', 0],
      ['isole', 0],
      ['prise', 0],
      ['bain', 0]
    ]
  }
];
/** Ce qu'on dit au client. b : la bonne réponse. */
const XE_C = [
  {
    si: g => g[2],
    q: '« Je peux dormir ici ce soir ? »',
    o: [
      'Oui : j’ai coupé ce qui est dangereux, le reste marche. Voici ce qui reste éteint, et pourquoi',
      'Oui, ne vous inquiétez pas',
      'Partez tout de suite, tout est dangereux'
    ],
    e: 'On dit la vérité, sans minimiser ni affoler, et on laisse par écrit ce qui est coupé.'
  },
  {
    si: g => !g[2] && g[1],
    q: '« Alors, c’est dangereux ? »',
    o: [
      'Rien ne presse aujourd’hui, mais voici ce qu’il faut refaire, et dans quel ordre',
      'Oui, il faut tout casser',
      'Non, laissez comme ça'
    ],
    e: 'Aucun danger immédiat, mais des défauts réels : on les écrit, avec un ordre et un prix.'
  },
  {
    si: () => true,
    q: '« Si je répare moi-même, vous me signez le papier ? »',
    o: [
      'Non : je signe ce que j’ai fait ou contrôlé, pas ce que je n’ai pas vu',
      'Oui, si vous me montrez une photo',
      'Oui, entre nous'
    ],
    e: 'Une signature engage la responsabilité de celui qui signe. On peut revenir contrôler, et signer ce contrôle.'
  },
  {
    si: (g, d) => d.an < 2000,
    q: '« C’est vieux, donc il faut tout refaire ? »',
    o: [
      'Non : je refais ce qui est défectueux. L’âge seul n’est pas un défaut',
      'Oui, plus c’est neuf, mieux c’est',
      'Non, on ne touche jamais à une vieille installation'
    ],
    e: 'Une installation ancienne peut être saine. On juge ce qu’on a mesuré, pas la couleur des interrupteurs.'
  },
  {
    si: () => true,
    q: '« Ce rapport, il me suffit pour vendre ? »',
    o: [
      'Non : pour une vente, il faut l’état officiel, fait par un diagnostiqueur certifié',
      'Oui, il suffit de le photocopier',
      'Oui, s’il a moins de dix ans'
    ],
    e: 'Pour vendre un logement dont l’installation a plus de 15 ans, il faut l’état de l’installation intérieure d’électricité. Il est valable 3 ans pour une vente, 6 ans pour une location.'
  },
  {
    si: g => g[2] + g[1] > 2,
    q: '« Je n’ai pas l’argent pour tout. Par quoi on commence ? »',
    o: [
      'D’abord ce qui peut blesser ou mettre le feu, le reste ensuite, étape par étape',
      'Par ce qui se voit le plus',
      'Tout ou rien'
    ],
    e: 'La sécurité des personnes, puis l’incendie, puis le confort. Un devis en plusieurs étapes aide le client à se lancer.'
  }
];
const xeS = () => S.exp || (S.exp = { n: 0, best: {} });
const XE_G = [
  ['Bon', '#1f9d55', 'Conforme, rien à faire'],
  ['À refaire', '#d97706', 'Un défaut réel, à prévoir'],
  ['Danger', '#d32f2f', 'Je coupe, ou je répare avant de partir']
];
/** Où sont les pièces sur la maison en coupe. */
const XE_M = {
  com: [180, 62],
  sdb: [98, 128],
  chb: [250, 128],
  sej: [84, 208],
  ent: [180, 208],
  cui: [276, 208],
  gar: [180, 284],
  ext: [330, 262]
};
const XE_R = {
  com: 'Combles',
  sdb: 'Salle de bains',
  chb: 'Chambre',
  sej: 'Séjour',
  ent: 'Entrée',
  cui: 'Cuisine',
  gar: 'Garage et cave',
  ext: 'Dehors'
};

function xeMaison(d, F, cur) {
  const par = {};
  d.p.forEach(([k], i) => (par[XE_P[k].ou] || (par[XE_P[k].ou] = [])).push(i));
  const R = (x, y, w, h, c) => flR(x, y, w, h, 0, c, 'stroke="#4a4038" stroke-width="3"');
  const nuit = d.an < 1970 ? '#e8dcc4' : '#eef1f6';
  let h = `<defs><linearGradient id="xeci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#dff2fc"/></linearGradient></defs>${flR(0, 0, 360, 330, 0, 'url(#xeci)')}${flR(0, 246, 360, 84, 0, '#8d6440')}${flR(0, 242, 360, 7, 0, '#5f9a45')}
 ${flP('M14 92L180 14L346 92z', '#b4533a', 'stroke="#6e2c1c" stroke-width="3"')}${flP('M66 88L180 34L294 88z', '#5b4632')}
 ${R(36, 90, 124, 76, '#d3e8f2')}${R(160, 90, 164, 76, nuit)}${R(36, 166, 100, 80, nuit)}${R(136, 166, 82, 80, '#e6ddcf')}${R(218, 166, 106, 80, '#f3ecd8')}${R(60, 246, 240, 72, '#b9bec9')}
 ${flR(48, 146, 60, 16, 8, '#fff', 'stroke="#9aa6bb" stroke-width="2"')}${flR(272, 146, 44, 14, 4, '#7d8fc0')}${flR(48, 226, 52, 16, 6, '#c2693f')}${flR(236, 214, 80, 28, 3, '#fff', 'stroke="#b7a98c" stroke-width="2"')}${flR(196, 178, 16, 26, 2, '#fff', 'stroke="#8d97ab" stroke-width="2"')}${flR(238, 286, 42, 28, 4, '#fff', 'stroke="#8d97ab" stroke-width="2"')}${flC(259, 301, 9, '#a9d8f2', 'stroke="#8d97ab" stroke-width="2"')}`;
  for (const [ou, L] of Object.entries(par)) {
    const [x, y] = XE_M[ou];
    L.forEach((i, j) => {
      const f = F[i],
        m = L.length > 3 ? Math.ceil(L.length / 2) : L.length, // plus de trois : deux rangées
        l = Math.floor(j / m),
        nb = Math.min(m, L.length - l * m),
        X = Math.min(x, 341 - ((nb - 1) / 2) * 34) + ((j % m) - (nb - 1) / 2) * 34,
        Y = L.length > 3 ? y - 17 + l * 34 : y,
        c = f ? XE_G[f.dit][1] : i === cur ? '#ffcf1a' : '#23407c';
      h += `<g data-i="${i}" role="button" tabindex="0" aria-label="${esc(XE_P[d.p[i][0]].n)}"><circle cx="${X}" cy="${Y}" r="22" fill="#fff" fill-opacity="0"/>${flC(X, Y, 15, c, 'stroke="#fff" stroke-width="3"')}${f ? (f.dit === 0 ? flL(`M${X - 6} ${Y}l4 5l8 -9`, '#fff', 3.5) : flT(X, Y + 6, f.dit === 1 ? '!' : '×', 18, { c: '#fff' })) : flT(X, Y + 5.5, '?', 16, { c: '#fff' })}</g>`;
    });
  }
  return `<svg class="xe-m" viewBox="0 0 360 330" role="group" aria-label="La maison, vue en coupe">${h}</svg>`;
}

function xeHome(back = home) {
  const s = xeS(),
    n = XE_L.filter(d => s.best[d.id] != null).length;
  app.innerHTML = `<div class="wrap xe" style="--c:#7a3e0a;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ht"><h1>Labo d’expertise</h1><p>On t’appelle pour savoir ce que vaut une installation. Tu fais le tour, tu choisis tes appareils, tu juges, et tu l’expliques au client.</p></header>
 <button class="btn y rn-go" id="xs">${ic('dice')} Dossier surprise</button>
 <h2 class="sec">Les dossiers ${n ? `<small>${n} sur ${XE_L.length}</small>` : ''}</h2><div class="xe-l">${XE_L.map(
   d =>
     `<button data-d="${d.id}">${xeMaison(d, [], -1)}<b>${esc(d.t)}</b><small>${d.an}, ${d.p.length} points à contrôler</small>${s.best[d.id] != null ? `<em class="${s.best[d.id] >= 14 ? 'ok' : ''}">${fr(s.best[d.id])}/20</em>` : ''}</button>`
 ).join('')}</div>
 <h2 class="sec">Ce que tu vas contrôler</h2><ol class="xe-d">${XE_D.slice(1)
   .map(([t, x]) => `<li><b>${t}</b><span>${x}</span></li>`)
   .join('')}</ol>
 <p class="note">Ces six points sont ceux de l’état officiel demandé pour vendre ou louer un logement quand l’installation a plus de 15 ans. Ce document-là est fait par un <b>diagnostiqueur certifié</b>. Toi, tu fais le même tour en électricien : pour dire quoi réparer, et dans quel ordre.</p>
 <div class="tools">${toolBtn('t-app')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $('#xs').onclick = () => go(() => xeDossier(xeSurprise(), back));
  $$('[data-d]').forEach(
    b =>
      (b.onclick = () =>
        go(() =>
          xeDossier(
            XE_L.find(d => d.id === b.dataset.d),
            back
          )
        ))
  );
  toolBind(app);
}
/** Un dossier tiré au sort : 8 points, avec toujours au moins un danger et deux points sains. */
function xeSurprise() {
  const an = pick([1958, 1967, 1973, 1981, 1988, 1994, 2002, 2009, 2017]),
    K = Object.keys(XE_P)
      .filter(k => (an > 1975 || k !== 'borne') && (an < 1985 || !['tissu', 'fusible'].includes(k)))
      .sort(() => Math.random() - 0.5),
    dg = K.find(k => XE_P[k].v[1].g === 2),
    L = [dg, ...K.filter(k => k !== dg)].slice(0, 8),
    max = an < 1980 ? 5 : 3;
  let m = 1;
  const p = L.map((k, i) => [k, i === 0 ? 1 : m < max && Math.random() < 0.55 ? (m++, 1) : 0]).sort(
    () => Math.random() - 0.5
  );
  const [cl, t, h] = pick([
    ['M. Garrec', 'La maison du bout de la rue', 'Il hésite à l’acheter. L’agence attend sa réponse demain.'],
    ['Mme Ziani', 'L’appartement du troisième', 'Elle a senti des picotements une fois, sans savoir où.'],
    ['M. Pons', 'Le pavillon à rénover', 'Il commence les travaux lundi, et veut savoir ce qui se garde.'],
    ['Mme Halimi', 'La maison de famille', 'Trois frères et sœurs, trois avis. Ils en veulent un quatrième.'],
    [
      'M. Weber',
      'La location entre deux locataires',
      'Le dernier est parti hier, le prochain arrive vendredi.'
    ]
  ]);
  return { id: '', t, cl, an, h, p };
}

function xeDossier(d, back) {
  const F = d.p.map(() => null), // { dit, outil: erreurs d'outil }
    vrai = i => XE_P[d.p[i][0]].v[d.p[i][1]].g;
  const accueil = () => {
    app.innerHTML = `<div class="wrap xe" style="--c:#7a3e0a;--on:#fff"><button class="back" id="bk">${ic('back')} Les dossiers</button>
 <h2 class="an-t">${esc(d.t)}</h2><div class="xe-cl">${flPnj(pnjSvg(d.cl, 0), 0, 0, 160, 0)}<p><b>${esc(d.cl)}</b>${esc(d.h)}<small>Installation de ${d.an}</small></p></div>${xeMaison(d, [], -1)}<button class="btn y rn-go" id="go">${ic('lire')} Commencer le tour</button></div>`;
    $('#bk').onclick = () => go(paOn() ? back : () => xeHome(back));
    $('#go').onclick = () => go(tour);
  };
  const tour = () => {
    const n = F.filter(Boolean).length,
      tous = n === F.length;
    app.innerHTML = `<div class="wrap xe" style="--c:#7a3e0a;--on:#fff"><button class="back" id="bk">${ic('back')} Quitter</button>
 <h2 class="an-t">${esc(d.t)}</h2>${xeMaison(d, F, -1)}<p class="xe-n">${tous ? 'Le tour est fini.' : `${n} point${n > 1 ? 's' : ''} sur ${F.length}. Touche un point d’interrogation.`}</p>
 ${tous ? `<button class="btn y rn-go" id="ra">Écrire le rapport</button>` : ''}
 <div class="xe-p">${d.p
   .map(([k], i) => {
     const P = XE_P[k],
       f = F[i];
     return `<button data-i="${i}" ${f ? 'disabled' : ''}><i style="background:${f ? XE_G[f.dit][1] : 'var(--line2)'}"></i><span><b>${esc(P.n)}</b><small>${XE_R[P.ou]}${f ? ` : ${XE_G[f.dit][0].toLowerCase()}` : ''}</small></span></button>`;
   })
   .join('')}</div></div>`;
    $('#bk').onclick = () => go(() => xeHome(back));
    app.querySelectorAll('[data-i]').forEach(b => {
      if (!F[+b.dataset.i]) b.onclick = () => go(() => point(+b.dataset.i));
    });
    if (tous) $('#ra').onclick = () => go(rapport);
  };
  /** L'image du point. Avant l'avis (dit = 0), rien n'y trahit la réponse : ni étiquette, ni coche, ni valeur attendue. */
  const image = (V, dit) => {
    const e = {
      k: 'gp',
      x: '',
      art: V.a[0],
      a: dit ? V.a[1] : { ...V.a[1], lab: '', ko: V.a[0] === 'xddr' ? 0 : V.a[1].ko, kt: 0 },
      v: V.r
    };
    if (V.me) e.me = dit ? V.me : { ...V.me, ok: null, at: '' };
    return filmImage({ id: 'xe', cl: d.cl, h: '', st: [e] }, 0);
  };
  const point = i => {
    const [k, vi] = d.p[i],
      P = XE_P[k],
      V = P.v[vi];
    let err = 0;
    const O = Object.keys(XE_O);
    app.innerHTML = `<div class="wrap xe" style="--c:#7a3e0a;--on:#fff"><button class="back" id="bk">${ic('back')} La maison</button>
 <small class="xe-ou">${XE_R[P.ou]}, ${XE_D[P.d][0].toLowerCase()}</small><h2 class="an-t">${esc(P.n)}</h2><div id="xi"></div><p class="ap-x">${esc(P.q)}</p><div id="xx"></div></div>`;
    $('#bk').onclick = () => go(tour);
    $('#xx').innerHTML =
      `<p class="ap-m">Que sors-tu de la valise ?</p><div class="xe-o">${O.map(o => `<button data-o="${o}"><b>${XE_O[o][0]}</b><small>${XE_O[o][1]}</small></button>`).join('')}</div><div id="xe"></div>`;
    app.querySelectorAll('[data-o]').forEach(
      b =>
        (b.onclick = () => {
          const o = b.dataset.o,
            ok = o === P.ap || (P.alt || []).includes(o);
          if (!ok) {
            err++;
            b.disabled = true;
            fxSound('ko');
            $('#xe').innerHTML =
              `<p class="ap-no">${esc(XE_O[o][0])} ${esc(XE_O[o][1])}. Ce n’est pas ce qu’on cherche ici.</p>`;
            return;
          }
          fxSound('ok');
          fxBuzz(12);
          lecture(err, o);
        })
    );
    const lecture = (err, o) => {
      $('#xi').innerHTML = `<div class="ap-s xe-i">${image(V, 0)}</div>`;
      $('#xx').innerHTML =
        `<p class="xe-r"><small>${esc(XE_O[o][0])}</small>${esc(V.r)}</p><p class="ap-m">Ton avis ?</p><div class="xe-v">${XE_G.map((g, j) => `<button data-g="${j}" style="--g:${g[1]}"><b>${g[0]}</b><small>${g[2]}</small></button>`).join('')}</div>`;
      scrollTo({ top: 0, behavior: 'smooth' });
      app.querySelectorAll('[data-g]').forEach(
        b =>
          (b.onclick = () => {
            const j = +b.dataset.g,
              ok = j === V.g;
            F[i] = { dit: j, outil: err };
            fxSound(ok ? 'ok' : 'ko');
            if (ok) bump(true, 4);
            const reste = F.some(f => !f);
            $('#xi .xe-i').innerHTML = image(V, 1);
            $('#xx').innerHTML =
              `<p class="xe-r"><small>${esc(XE_O[o][0])}</small>${esc(V.r)}</p><div class="fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'C’est ça : ' : j === 0 ? 'Attention : ' : V.g === 0 ? 'Tu t’inquiètes pour rien : ' : 'Plutôt : '}${XE_G[V.g][0].toLowerCase()}.</b> ${esc(V.x)}</div>${err ? `<p class="ap-m">Pour l’outil : ${esc(P.pq)}</p>` : ''}<button class="btn y" id="xn" style="width:100%">${reste ? 'Point suivant' : 'Le tour est fini'}</button><button class="btn" id="xm" style="width:100%">Voir la maison</button>`;
            $('#xn').onclick = () => {
              const q = F.findIndex((f, z) => !f && z > i),
                z = q >= 0 ? q : F.findIndex(f => !f);
              go(z >= 0 ? () => point(z) : tour);
            };
            $('#xm').onclick = () => go(tour);
            $('#xn').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          })
      );
    };
  };
  // ---------- le rapport ----------
  const rapport = () => {
    // les défauts réels, y compris ceux qu'on n'a pas vus : le chef les rajoute
    const T = d.p.map((_, i) => i).filter(i => vrai(i) > 0),
      G = [0, 1, 2].map(g => d.p.filter((_, i) => vrai(i) === g).length),
      C = XE_C.filter(c => c.si(G, d))
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
    let ord = [],
      fo = 0, // fautes d'ordre
      fc = 0;
    const L = T.slice().sort(() => Math.random() - 0.5);
    const ordre = () => {
      const maxi = Math.max(0, ...L.filter(i => !ord.includes(i)).map(vrai));
      app.innerHTML = `<div class="wrap xe" style="--c:#7a3e0a;--on:#fff"><h2 class="an-t">Le rapport</h2><p class="ap-x">Dans quel ordre fais-tu les travaux ? <b>Le plus urgent d’abord.</b></p><div class="xe-t">${L.map(
        i => {
          const V = XE_P[d.p[i][0]].v[d.p[i][1]],
            n = ord.indexOf(i);
          return `<button data-t="${i}" class="${n >= 0 ? 'on' : ''}" ${n >= 0 ? 'disabled' : ''}><i>${n >= 0 ? n + 1 : ''}</i><span><b>${esc(V.t)}</b><small>${esc(V.r)}</small></span></button>`;
        }
      ).join('')}</div><div id="xe"></div></div>`;
      app.querySelectorAll('[data-t]').forEach(
        b =>
          (b.onclick = () => {
            const i = +b.dataset.t;
            if (vrai(i) < maxi) {
              fo++;
              fxSound('ko');
              $('#xe').innerHTML =
                `<p class="ap-no">Quelque chose est plus urgent : cherche ce qui peut blesser ou mettre le feu dès aujourd’hui.</p>`;
              return;
            }
            fxSound('ok');
            ord.push(i);
            if (ord.length < L.length) ordre();
            else {
              ordre();
              $('#xe').innerHTML =
                `<button class="btn y" id="xn" style="width:100%">Parler au client</button>`;
              $('#xn').onclick = () => go(() => client(0));
              $('#xn').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            }
          })
      );
    };
    const client = q => {
      if (q >= C.length) return note();
      const c = C[q],
        O = c.o.map((t, i) => [t, i]).sort(() => Math.random() - 0.5);
      app.innerHTML = `<div class="wrap xe" style="--c:#7a3e0a;--on:#fff"><h2 class="an-t">${esc(d.cl)} te demande</h2><div class="xe-cl">${flPnj(pnjSvg(d.cl, 0), 0, 0, 160, 1)}<p class="gros">${esc(c.q)}</p></div><div class="flm-r">${O.map(([t, i]) => `<button data-c="${i}">${esc(t)}</button>`).join('')}</div><div id="xe"></div></div>`;
      app.querySelectorAll('[data-c]').forEach(
        b =>
          (b.onclick = () => {
            const ok = b.dataset.c === '0';
            if (!ok) fc++;
            fxSound(ok ? 'ok' : 'ko');
            if (ok) bump(true, 4);
            app.querySelectorAll('[data-c]').forEach(z => {
              z.disabled = true;
              if (z.dataset.c === '0') z.classList.add('ok');
              else if (z === b) z.classList.add('ko');
            });
            $('#xe').innerHTML =
              `<div class="fb ${ok ? 'ok' : 'ko'}" style="margin:12px 0">${esc(c.e)}</div><button class="btn y" id="xn" style="width:100%">${q + 1 < C.length ? 'Suite' : 'Rendre le rapport'}</button>`;
            $('#xn').onclick = () => go(() => client(q + 1));
            $('#xn').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          })
      );
    };
    const note = () => {
      const N = F.length,
        outil = F.filter(f => !f.outil).length / N,
        // confondre « à refaire » et « danger » compte à moitié
        avis = F.reduce((a, f, i) => a + (f.dit === vrai(i) ? 1 : f.dit && vrai(i) ? 0.5 : 0), 0) / N,
        rate = F.filter((f, i) => vrai(i) === 2 && f.dit === 0).length,
        rap = Math.max(0, 1 - fo * 0.25 - fc * 0.3);
      let sur = Math.round((outil * 5 + avis * 10 + rap * 5) * 2) / 2;
      if (rate) sur = Math.min(sur, 9);
      const s = xeS(),
        av = s.best[d.id],
        rec1 = d.id && (av == null || sur > av);
      if (rec1) s.best[d.id] = sur;
      s.n++;
      save();
      bump(true, Math.round(sur));
      paNote(sur / 20);
      const bar = (t, v) =>
          `<div class="xe-b"><span>${t}</span><i><u style="width:${Math.round(v * 100)}%"></u></i></div>`,
        faux = F.map((f, i) => i).filter(i => F[i].dit !== vrai(i)),
        // les tutos des outils qu'on n'a pas trouvés du premier coup
        revoir = AP.filter(a => F.some((f, i) => f.outil && XE_P[d.p[i][0]].ap === a.id));
      app.innerHTML = `<div class="wrap xe" style="--c:#7a3e0a;--on:#fff"><div class="xe-f ${sur >= 14 ? 'ok' : ''}"><small>${esc(d.t)}</small><b>${fr(sur)}<span>/20</span></b><p>${rate ? `Tu as laissé ${rate > 1 ? `${rate} dangers` : 'un danger'} derrière toi. Dans ce métier, c’est la seule faute qui ne pardonne pas.` : sur >= 17 ? 'Un rapport d’expert. Le client sait où il en est.' : sur >= 14 ? 'Du bon travail. Encore un peu de précision et c’est parfait.' : sur >= 10 ? 'L’essentiel y est. Regarde ce qui t’a trompé.' : 'On refait le tour ensemble ?'}</p>${av != null && d.id ? `<p>${rec1 ? `Ta meilleure note sur ce dossier. Avant : ${fr(av)}.` : `Ta meilleure note : ${fr(s.best[d.id])}.`}</p>` : ''}</div>
 ${bar('Le bon outil', outil)}${bar('Le bon jugement', avis)}${bar('Le rapport', rap)}
 ${
   faux.length
     ? `<h2 class="sec">Ce qui t’a trompé</h2>${faux
         .map(i => {
           const P = XE_P[d.p[i][0]],
             V = P.v[d.p[i][1]];
           return `<div class="fb ko xe-q"><b>${esc(P.n)}</b><p>${esc(V.r)} Tu as dit « ${XE_G[F[i].dit][0].toLowerCase()} », c’était « ${XE_G[V.g][0].toLowerCase()} ». ${esc(V.x)}</p></div>`;
         })
         .join('')}`
     : ''
 }
 ${revoir.length ? `<h2 class="sec">À revoir</h2><div class="ap-l">${revoir.map(a => `<button data-ap="${a.id}"><svg viewBox="0 0 360 430" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${apSvg(a, { ...a.s0, ...a.fin })}</svg><b>${esc(a.n)}</b><small>le tuto</small></button>`).join('')}</div>` : ''}
 <button class="btn y rn-go pa-nx" id="x1">Un autre dossier</button><button class="btn" id="x2" style="width:100%">Refaire celui-ci</button></div>`;
      if (sur >= 14 && !rate) fxConfetti(app.querySelector('.xe-f b'), 50);
      apBind(app, () => xeHome(back));
      $('#x1').onclick = () => go(() => xeHome(back));
      $('#x2').onclick = () => go(() => xeDossier(d, back));
    };
    L.length ? ordre() : client(0);
  };
  accueil();
}
/** Contrôle : tous les points existent, toutes les images se dessinent. */
function xeVerif() {
  const e = [];
  for (const d of XE_L) for (const [k, v] of d.p) if (!XE_P[k] || !XE_P[k].v[v]) e.push(d.id + ' ' + k);
  for (const k in XE_P) {
    const P = XE_P[k];
    if (!XE_O[P.ap] || !XE_M[P.ou]) e.push('point ' + k);
    P.v.forEach((V, i) => {
      if (V.g && !V.t) e.push('travaux ' + k);
      try {
        const h = filmImage(
          { id: 'xe', cl: '', st: [{ k: 'gp', x: '', art: V.a[0], a: V.a[1], me: V.me || undefined }] },
          0
        );
        if (/undefined|NaN/.test(h)) e.push('image ' + k + i);
      } catch (x) {
        e.push(k + i + ' ' + x.message);
      }
    });
  }
  return e;
}
