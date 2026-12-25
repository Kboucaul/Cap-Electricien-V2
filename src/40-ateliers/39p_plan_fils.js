/**
 * Sur le plan : quels fils dans quelle gaine ?
 *
 * PF_N : installations { n, d, s (section en mm²), pts: { point: [x, y, type, nom] }, g: [[a, b]] gaines, l: { fil: [points reliés] } }.
 * Les gaines forment un arbre : un fil passe dans une gaine quand il a des bornes des deux côtés. La bonne réponse est
 * donc calculée (pfBon), jamais écrite à la main. Symboles : ceux de la planche (21_symboles.js). État : S.pf = { n°: étoiles }.
 */
const PF_FIL = {
  L: ['Phase', '#d8402f'],
  N: ['Neutre', '#2f8fdc'],
  T: ['Terre', '#58b947'],
  R: ['Retour lampe', '#e08a1f'],
  R2: ['Retour lampe 2', '#b86a00'],
  V: ['Navette 1', '#8a4fc0'],
  W: ['Navette 2', '#c06fd8'],
  C: ['Retour poussoirs', '#4b5a78'],
  P: ['Retour prise', '#e08a1f'],
  V2: ['Navette 3', '#4a56c8'],
  W2: ['Navette 4', '#8d9bf0'],
  PV: ['Petite vitesse', '#3a4256'],
  GV: ['Grande vitesse', '#a9b3c9'],
  M: ['Montée', '#3a4256'],
  D: ['Descente', '#8a4f2a'],
  FP: ['Fil pilote', '#22262f']
};
const PF_N = [
  {
    n: 'Simple allumage, avec une boîte',
    d: 'Un interrupteur, une lampe. Tout se croise dans la boîte.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      b: [180, 206, 'b', 'Boîte'],
      i: [320, 206, 'i', 'Interrupteur'],
      x: [180, 70, 'x', 'Lampe']
    },
    g: [
      ['t', 'b'],
      ['b', 'i'],
      ['b', 'x']
    ],
    l: { L: ['t', 'i'], N: ['t', 'x'], T: ['t', 'x'], R: ['i', 'x'] }
  },
  {
    n: 'Simple allumage, sans boîte',
    d: 'La gaine passe par la lampe, puis descend à l’interrupteur.',
    s: 1.5,
    pts: { t: [44, 206, 'tab', 'Tableau'], x: [180, 78, 'x', 'Lampe'], i: [316, 206, 'i', 'Interrupteur'] },
    g: [
      ['t', 'x'],
      ['x', 'i']
    ],
    l: { L: ['t', 'i'], N: ['t', 'x'], T: ['t', 'x'], R: ['i', 'x'] }
  },
  {
    n: 'Trois prises à la suite',
    d: 'Un circuit de prises en 2,5 mm². La ligne passe de l’une à l’autre.',
    s: 2.5,
    pts: {
      t: [40, 200, 'tab', 'Tableau'],
      a: [132, 80, 'p', 'Prise 1'],
      b: [226, 200, 'p', 'Prise 2'],
      c: [320, 80, 'p', 'Prise 3']
    },
    g: [
      ['t', 'a'],
      ['a', 'b'],
      ['b', 'c']
    ],
    l: { L: ['t', 'a', 'b', 'c'], N: ['t', 'a', 'b', 'c'], T: ['t', 'a', 'b', 'c'] }
  },
  {
    n: 'Double allumage',
    d: 'Un interrupteur double pour deux lampes différentes.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      b: [180, 140, 'b', 'Boîte'],
      i: [318, 206, 'ii', 'Interrupteur double'],
      x: [110, 52, 'x', 'Lampe 1'],
      y: [262, 52, 'x', 'Lampe 2']
    },
    g: [
      ['t', 'b'],
      ['b', 'i'],
      ['b', 'x'],
      ['b', 'y']
    ],
    l: { L: ['t', 'i'], N: ['t', 'x', 'y'], T: ['t', 'x', 'y'], R: ['i', 'x'], R2: ['i', 'y'] }
  },
  {
    n: 'Va-et-vient, avec une boîte',
    d: 'Une lampe, commandée de deux endroits.',
    s: 1.5,
    pts: {
      t: [40, 66, 'tab', 'Tableau'],
      b: [180, 136, 'b', 'Boîte'],
      v: [60, 212, 'v', 'Va-et-vient 1'],
      w: [304, 212, 'v', 'Va-et-vient 2'],
      x: [304, 58, 'x', 'Lampe']
    },
    g: [
      ['t', 'b'],
      ['b', 'v'],
      ['b', 'w'],
      ['b', 'x']
    ],
    l: { L: ['t', 'v'], N: ['t', 'x'], T: ['t', 'x'], R: ['w', 'x'], V: ['v', 'w'], W: ['v', 'w'] }
  },
  {
    n: 'Va-et-vient, sans boîte',
    d: 'La gaine va d’un interrupteur à l’autre, puis à la lampe.',
    s: 1.5,
    pts: {
      t: [40, 70, 'tab', 'Tableau'],
      v: [108, 206, 'v', 'Va-et-vient 1'],
      w: [252, 206, 'v', 'Va-et-vient 2'],
      x: [320, 70, 'x', 'Lampe']
    },
    g: [
      ['t', 'v'],
      ['v', 'w'],
      ['w', 'x']
    ],
    l: { L: ['t', 'v'], N: ['t', 'x'], T: ['t', 'x'], R: ['w', 'x'], V: ['v', 'w'], W: ['v', 'w'] }
  },
  {
    n: 'Prise commandée',
    d: 'Un interrupteur allume une prise du séjour. L’autre prise reste toujours sous tension.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      b: [180, 140, 'b', 'Boîte'],
      i: [318, 206, 'i', 'Interrupteur'],
      p: [100, 50, 'p', 'Prise commandée'],
      q: [272, 50, 'p', 'Prise normale']
    },
    g: [
      ['t', 'b'],
      ['b', 'i'],
      ['b', 'p'],
      ['b', 'q']
    ],
    l: { L: ['t', 'i', 'q'], N: ['t', 'p', 'q'], T: ['t', 'p', 'q'], P: ['i', 'p'] }
  },
  {
    n: 'Télérupteur, deux poussoirs',
    d: 'Le télérupteur est au tableau. Les poussoirs commandent sa bobine, pas la lampe.',
    s: 1.5,
    pts: {
      t: [44, 138, 'tab', 'Tableau'],
      a: [180, 212, 'bp', 'Poussoir 1'],
      b: [318, 212, 'bp', 'Poussoir 2'],
      x: [250, 62, 'x', 'Lampe']
    },
    g: [
      ['t', 'a'],
      ['a', 'b'],
      ['t', 'x']
    ],
    l: { L: ['t', 'a', 'b'], C: ['t', 'a', 'b'], N: ['t', 'x'], T: ['t', 'x'], R: ['t', 'x'] }
  },
  {
    n: 'Télérupteur, tout par la boîte',
    d: 'Une seule gaine part du tableau. Compte bien.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      b: [160, 138, 'b', 'Boîte'],
      a: [300, 212, 'bp', 'Poussoir 1'],
      c: [90, 48, 'bp', 'Poussoir 2'],
      x: [300, 58, 'x', 'Lampe']
    },
    g: [
      ['t', 'b'],
      ['b', 'a'],
      ['b', 'c'],
      ['b', 'x']
    ],
    l: { L: ['t', 'a', 'c'], C: ['t', 'a', 'c'], N: ['t', 'x'], T: ['t', 'x'], R: ['t', 'x'] }
  },
  {
    n: 'Va-et-vient et deux lampes',
    d: 'Les deux lampes du couloir s’allument ensemble.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      b: [150, 132, 'b', 'Boîte'],
      v: [60, 60, 'v', 'Va-et-vient 1'],
      w: [268, 212, 'v', 'Va-et-vient 2'],
      x: [218, 58, 'x', 'Lampe 1'],
      y: [324, 58, 'x', 'Lampe 2']
    },
    g: [
      ['t', 'b'],
      ['b', 'v'],
      ['b', 'w'],
      ['b', 'x'],
      ['x', 'y']
    ],
    l: {
      L: ['t', 'v'],
      N: ['t', 'x', 'y'],
      T: ['t', 'x', 'y'],
      R: ['w', 'x', 'y'],
      V: ['v', 'w'],
      W: ['v', 'w']
    }
  },
  {
    n: 'Interrupteur à témoin',
    d: 'Le voyant s’allume avec la lampe du garage. Il a donc besoin, lui aussi, du neutre.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      i: [180, 78, 'i', 'Interrupteur à témoin'],
      x: [316, 206, 'x', 'Lampe du garage']
    },
    g: [
      ['t', 'i'],
      ['i', 'x']
    ],
    l: { L: ['t', 'i'], N: ['t', 'i', 'x'], T: ['t', 'x'], R: ['i', 'x'] }
  },
  {
    n: 'Cinq prises, une boîte',
    d: 'Deux prises à la suite d’un côté, trois de l’autre. En 2,5 mm².',
    s: 2.5,
    pts: {
      t: [40, 130, 'tab', 'Tableau'],
      b: [136, 130, 'b', 'Boîte'],
      a: [180, 48, 'p', 'Prise 1'],
      c: [306, 48, 'p', 'Prise 2'],
      d: [170, 212, 'p', 'Prise 3'],
      e: [246, 130, 'p', 'Prise 4'],
      f: [322, 212, 'p', 'Prise 5']
    },
    g: [
      ['t', 'b'],
      ['b', 'a'],
      ['a', 'c'],
      ['b', 'd'],
      ['d', 'e'],
      ['e', 'f']
    ],
    l: {
      L: ['t', 'a', 'c', 'd', 'e', 'f'],
      N: ['t', 'a', 'c', 'd', 'e', 'f'],
      T: ['t', 'a', 'c', 'd', 'e', 'f']
    }
  },
  {
    n: 'Détecteur de mouvement',
    d: 'La lampe est commandée par un détecteur trois fils. Il est en double isolation.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      d: [180, 78, 'd', 'Détecteur'],
      x: [316, 206, 'x', 'Lampe']
    },
    g: [
      ['t', 'd'],
      ['d', 'x']
    ],
    l: { L: ['t', 'd'], N: ['t', 'd', 'x'], T: ['t', 'x'], R: ['d', 'x'] }
  },
  {
    n: 'Détecteur et marche forcée',
    d: 'L’interrupteur se met en parallèle du détecteur, pour garder la lampe allumée.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      b: [180, 140, 'b', 'Boîte'],
      i: [318, 206, 'i', 'Interrupteur'],
      d: [96, 50, 'd', 'Détecteur'],
      x: [266, 50, 'x', 'Lampe']
    },
    g: [
      ['t', 'b'],
      ['b', 'i'],
      ['b', 'd'],
      ['b', 'x']
    ],
    l: { L: ['t', 'd', 'i'], N: ['t', 'd', 'x'], T: ['t', 'x'], R: ['d', 'i', 'x'] }
  },
  {
    n: 'VMC à deux vitesses',
    d: 'La commande est en cuisine. Le caisson, au grenier, a une borne de terre.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      c: [180, 206, 'o', 'Commande'],
      m: [312, 70, 'm', 'VMC']
    },
    g: [
      ['t', 'c'],
      ['c', 'm']
    ],
    l: { L: ['t', 'c'], N: ['t', 'm'], T: ['t', 'm'], PV: ['c', 'm'], GV: ['c', 'm'] }
  },
  {
    n: 'Volet roulant',
    d: 'L’interrupteur montée-descente est près de la fenêtre. Le moteur a quatre fils.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      c: [190, 206, 'o', 'Commande'],
      m: [312, 70, 'm', 'Moteur']
    },
    g: [
      ['t', 'c'],
      ['c', 'm']
    ],
    l: { L: ['t', 'c'], N: ['t', 'm'], T: ['t', 'm'], M: ['c', 'm'], D: ['c', 'm'] }
  },
  {
    n: 'Deux radiateurs et le fil pilote',
    d: 'Deux sorties de câble à la suite, 1 500 W chacune. La terre va jusqu’à chaque boîte, même si le radiateur n’en a pas besoin.',
    s: 1.5,
    pts: {
      t: [40, 206, 'tab', 'Tableau'],
      a: [180, 78, 'o', 'Radiateur 1'],
      b: [318, 206, 'o', 'Radiateur 2']
    },
    g: [
      ['t', 'a'],
      ['a', 'b']
    ],
    l: { L: ['t', 'a', 'b'], N: ['t', 'a', 'b'], T: ['t', 'a', 'b'], FP: ['t', 'a', 'b'] }
  },
  {
    n: 'Télérupteur, trois poussoirs, deux lampes',
    d: 'Une gaine pour les poussoirs, une autre pour les lampes.',
    s: 1.5,
    pts: {
      t: [40, 130, 'tab', 'Tableau'],
      a: [124, 212, 'bp', 'Poussoir 1'],
      b: [222, 212, 'bp', 'Poussoir 2'],
      c: [320, 212, 'bp', 'Poussoir 3'],
      x: [170, 56, 'x', 'Lampe 1'],
      y: [302, 56, 'x', 'Lampe 2']
    },
    g: [
      ['t', 'a'],
      ['a', 'b'],
      ['b', 'c'],
      ['t', 'x'],
      ['x', 'y']
    ],
    l: {
      L: ['t', 'a', 'b', 'c'],
      C: ['t', 'a', 'b', 'c'],
      N: ['t', 'x', 'y'],
      T: ['t', 'x', 'y'],
      R: ['t', 'x', 'y']
    }
  },
  {
    n: 'Cage d’escalier, deux étages',
    d: 'Une seule colonne monte du tableau. À chaque palier : une boîte, un poussoir, une lampe.',
    s: 1.5,
    pts: {
      t: [36, 212, 'tab', 'Tableau'],
      b: [130, 142, 'b', 'Boîte 1'],
      d: [256, 142, 'b', 'Boîte 2'],
      a: [130, 222, 'bp', 'Poussoir 1'],
      c: [256, 222, 'bp', 'Poussoir 2'],
      x: [130, 54, 'x', 'Lampe 1'],
      y: [256, 54, 'x', 'Lampe 2']
    },
    g: [
      ['t', 'b'],
      ['b', 'd'],
      ['b', 'a'],
      ['d', 'c'],
      ['b', 'x'],
      ['d', 'y']
    ],
    l: { L: ['t', 'a', 'c'], C: ['t', 'a', 'c'], N: ['t', 'x', 'y'], T: ['t', 'x', 'y'], R: ['t', 'x', 'y'] }
  },
  {
    n: 'Trois commandes, sans boîte',
    d: 'Deux va-et-vient aux extrémités, un permutateur entre les deux.',
    s: 1.5,
    pts: {
      t: [40, 64, 'tab', 'Tableau'],
      v: [56, 206, 'v', 'Va-et-vient 1'],
      p: [180, 206, 'k', 'Permutateur'],
      w: [304, 206, 'v', 'Va-et-vient 2'],
      x: [316, 64, 'x', 'Lampe']
    },
    g: [
      ['t', 'v'],
      ['v', 'p'],
      ['p', 'w'],
      ['w', 'x']
    ],
    l: {
      L: ['t', 'v'],
      N: ['t', 'x'],
      T: ['t', 'x'],
      R: ['w', 'x'],
      V: ['v', 'p'],
      W: ['v', 'p'],
      V2: ['p', 'w'],
      W2: ['p', 'w']
    }
  },
  {
    n: 'Trois commandes, avec une boîte',
    d: 'Tout passe par la boîte. Le permutateur ne reçoit ni phase, ni neutre.',
    s: 1.5,
    pts: {
      t: [40, 60, 'tab', 'Tableau'],
      b: [180, 128, 'b', 'Boîte'],
      v: [56, 212, 'v', 'Va-et-vient 1'],
      p: [180, 218, 'k', 'Permutateur'],
      w: [304, 212, 'v', 'Va-et-vient 2'],
      x: [312, 54, 'x', 'Lampe']
    },
    g: [
      ['t', 'b'],
      ['b', 'v'],
      ['b', 'p'],
      ['b', 'w'],
      ['b', 'x']
    ],
    l: {
      L: ['t', 'v'],
      N: ['t', 'x'],
      T: ['t', 'x'],
      R: ['w', 'x'],
      V: ['v', 'p'],
      W: ['v', 'p'],
      V2: ['p', 'w'],
      W2: ['p', 'w']
    }
  },
  {
    n: 'Double va-et-vient',
    d: 'Deux lampes, chacune commandée des deux bouts du couloir. Attention au diamètre.',
    s: 1.5,
    pts: {
      t: [40, 64, 'tab', 'Tableau'],
      v: [70, 206, 'v', 'Va-et-vient 1'],
      w: [226, 206, 'v', 'Va-et-vient 2'],
      x: [200, 64, 'x', 'Lampe 1'],
      y: [318, 64, 'x', 'Lampe 2']
    },
    g: [
      ['t', 'v'],
      ['v', 'w'],
      ['w', 'x'],
      ['x', 'y']
    ],
    l: {
      L: ['t', 'v'],
      N: ['t', 'x', 'y'],
      T: ['t', 'x', 'y'],
      R: ['w', 'x'],
      R2: ['w', 'y'],
      V: ['v', 'w'],
      W: ['v', 'w'],
      V2: ['v', 'w'],
      W2: ['v', 'w']
    }
  }
];
/** Les fils qui passent dans la gaine k : ceux qui ont des bornes des deux côtés. */
function pfBon(I, k) {
  const vu = new Set([I.g[k][0]]);
  for (let f = 1; f;) {
    f = 0;
    I.g.forEach(([a, b], j) => {
      if (j === k) return;
      if (vu.has(a) !== vu.has(b)) (vu.add(a), vu.add(b), (f = 1));
    });
  }
  return Object.keys(I.l).filter(w => I.l[w].some(p => vu.has(p)) && I.l[w].some(p => !vu.has(p)));
}
/** Gaine nécessaire : les fils occupent au plus un tiers. Section d'un fil avec son isolant, tiers utile de la gaine (mm²). */
const PF_SEC = { 1.5: 8.55, 2.5: 11.9 },
  PF_ICTA = [
    [16, 30],
    [20, 52],
    [25, 88]
  ];
const pfGaine = (n, s) => PF_ICTA.find(g => g[1] >= n * PF_SEC[s])[0];
/** Pourquoi ce fil passe (ou non) ici */
function pfDit(I, k, w) {
  const [a, b] = I.g[k].map(p => I.pts[p][3].toLowerCase()),
    q = I.l[w].map(p => I.pts[p][3].toLowerCase());
  return `${PF_FIL[w][0]} : ${q.length > 2 ? `relie ${q.slice(0, -1).join(', ')} et ${q[q.length - 1]}` : `va de « ${q[0]} » à « ${q[1]} »`}, donc ${pfBon(I, k).includes(w) ? 'il passe' : 'il ne passe pas'} entre « ${a} » et « ${b} ».`;
}
const pfS = () => S.pf || (S.pf = {});
function pfHome(back = home) {
  const s = pfS(),
    nx = PF_N.findIndex((_, i) => !s[i]),
    lib = i => isPro() || i < 2;
  app.innerHTML = `<div class="wrap ec-h"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ec-hero pf-hero"><div class="mm-ico">${ic('schema')}</div><div><h2>Les fils dans les gaines</h2><p>Sur le plan, choisis les fils à passer dans chaque gaine, avant de les tirer pour de vrai.</p></div></header>
 <button class="btn y rn-go" id="go">${ic('play')} ${nx < 0 ? 'Un plan au hasard' : nx ? 'Continuer' : 'Commencer'}</button>
 <ol class="ec-l">${PF_N.map((m, i) => `<li><button data-l="${i}" class="${i === nx ? 'on' : ''}"><i>${s[i] ? '✓' : i + 1}</i><span><b>${m.n}</b></span>${lib(i) ? starsH(s[i] || 0) : ic('lock')}</button></li>`).join('')}</ol>
 <p class="note">Sur un plan, un trait relie les points, mais il ne dit pas combien de fils il contient. C’est à toi de le trouver, à partir du schéma.</p>${anRow(ANIMS.filter(a => ['simple', 'vv', 'telerupteur', 'remplissage'].includes(a.id)))}</div>`;
  const va = i =>
    go(() => (lib(i) ? pfPlan(i, () => pfHome(back)) : proScreen(() => pfHome(back), 'la suite des plans')));
  $('#bk').onclick = () => go(back);
  $('#go').onclick = () => va(nx < 0 ? ri(0, PF_N.length - 1) : nx);
  $$('[data-l]').forEach(b => (b.onclick = () => va(+b.dataset.l)));
}
function pfPlan(i, back) {
  // le plan est parfois retourné : on apprend le raisonnement, pas le dessin
  const I0 = PF_N[i],
    mx = Math.random() < 0.5,
    I = {
      ...I0,
      pts: Object.fromEntries(
        Object.entries(I0.pts).map(([k, [x, y, t, n]]) => [k, [mx ? 360 - x : x, y, t, n]])
      )
    },
    C = I.g.map(() => new Set()),
    ok = I.g.map(() => 0); // 0 pas vérifiée, 1 juste, 2 à revoir
  let k = 0,
    err = 0,
    dit = I.d;
  const F = Object.keys(I.l);
  app.innerHTML = `<div class="wrap mm"><header class="ec-t"><button class="dx-x" id="quit" aria-label="Quitter">${ic('x')}</button><b>${i + 1}. ${I.n}</b></header><p class="mm-dit" id="pdi"></p><svg class="mm-sc pf-sc" id="psc" viewBox="0 0 360 258"></svg><div id="pbo"></div></div>`;
  scrollTo(0, 0);
  $('#quit').onclick = () => go(back);
  const nom = q => `${I.pts[I.g[q][0]][3]} – ${I.pts[I.g[q][1]][3]}`;
  const dessin = () => {
    $('#psc').innerHTML =
      I.g
        .map(([a, b], q) => {
          const [x1, y1] = I.pts[a],
            [x2, y2] = I.pts[b],
            L = [...C[q]],
            dx = x2 - x1,
            dy = y2 - y1,
            n = Math.hypot(dx, dy),
            ux = -dy / n,
            uy = dx / n;
          return `<g data-g="${q}" role="button" tabindex="0" aria-label="Gaine ${esc(nom(q))}"><path d="M${x1} ${y1}L${x2} ${y2}" stroke="transparent" stroke-width="44"/><path d="M${x1} ${y1}L${x2} ${y2}" class="ga${q === k ? ' on' : ''}${ok[q] === 1 ? ' ok' : ok[q] === 2 ? ' ko' : ''}"/>${L.map(
            (w, j) => {
              const o = (j - (L.length - 1) / 2) * 4.6;
              return `<path d="M${x1 + ux * o} ${y1 + uy * o}L${x2 + ux * o} ${y2 + uy * o}" stroke="${PF_FIL[w][1]}" stroke-width="3.2"/>`;
            }
          ).join('')}</g>`;
        })
        .join('') +
      Object.values(I.pts)
        .map(([x, y, t, n]) => {
          const id = { i: 'p_inter', ii: 'p_double', v: 'p_vv', bp: 'p_bp', p: 'p_prise' }[t],
            sy = id && SYM.find(z => z.id === id),
            c =
              t === 'tab'
                ? `<rect x="-21" y="-14" width="42" height="28" fill="#fff" stroke="#14204a" stroke-width="3"/><path d="M-21 14L21 -14V14Z" fill="#14204a"/>`
                : t === 'b'
                  ? `<circle r="15" fill="#fff" stroke="#14204a" stroke-width="3"/><circle r="4" fill="#14204a"/>`
                  : t === 'x'
                    ? '<circle r="17" fill="#fffdf5" stroke="#14204a" stroke-width="3.5"/><path d="M-12 -12L12 12M12 -12L-12 12" stroke="#14204a" stroke-width="3.5"/>'
                    : t === 'o'
                      ? '<rect x="-21" y="-15" width="42" height="30" rx="4" fill="#fffdf5" stroke="#14204a" stroke-width="3.5"/><path d="M-10 0h20" stroke="#14204a" stroke-width="3"/>'
                      : t === 'm'
                        ? '<circle r="18" fill="#fffdf5" stroke="#14204a" stroke-width="3.5"/><path d="M-7 7V-7L0 2L7 -7V7" fill="none" stroke="#14204a" stroke-width="3" stroke-linejoin="round"/>'
                        : t === 'k'
                          ? '<circle r="25" fill="#fffdf5"/><path d="M-15 15L15 -15M-15 -15L15 15M15 -15l6 6M-15 15l-6 -6M-15 -15l6 -6M15 15l-6 6" stroke="#14204a" stroke-width="3.4" stroke-linecap="round"/><circle r="5" fill="#14204a"/>'
                          : t === 'd'
                            ? '<path d="M-19 9a19 19 0 0 1 38 0z" fill="#fffdf5" stroke="#14204a" stroke-width="3.5" stroke-linejoin="round"/><path d="M-12 16l-5 9M0 17v10M12 16l5 9" stroke="#14204a" stroke-width="3"/>'
                            : `<circle r="25" fill="#fffdf5"/><g transform="translate(-33 -22) scale(.55)" fill="none" color="#14204a" stroke="#14204a" stroke-width="5.5" stroke-linecap="round">${sy ? sy.d : ''}</g>`,
            bas = y > 130;
          return `<g transform="translate(${x} ${y})" pointer-events="none">${c}<text y="${bas ? 40 : -31}" text-anchor="${x < 70 ? 'start' : x > 290 ? 'end' : 'middle'}" x="${x < 70 ? -30 : x > 290 ? 30 : 0}">${esc(n)}</text></g>`;
        })
        .join('');
    $('#psc')
      .querySelectorAll('[data-g]')
      .forEach(g => (g.onclick = () => ((k = +g.dataset.g), dessine())));
  };
  const dessine = () => {
    $('#pdi').textContent = dit;
    dessin();
    const n = C[k].size,
      fait = ok.filter(z => z === 1).length;
    $('#pbo').innerHTML =
      `<div class="pf-t"><button data-n="-1" aria-label="Gaine précédente">${ic('back')}</button><div><small>Gaine ${k + 1} sur ${I.g.length}</small><b>${esc(nom(k))}</b></div><button data-n="1" class="r" aria-label="Gaine suivante">${ic('back')}</button></div>
 <div class="pf-f">${F.map(w => `<button data-w="${w}" aria-pressed="${C[k].has(w)}" style="--q:${w === 'T' ? 'repeating-linear-gradient(45deg,#3f9a3a 0 7px,#ffe14a 7px 14px)' : PF_FIL[w][1]}"${ok[k] === 1 ? ' disabled' : ''}><i></i>${PF_FIL[w][0]}</button>`).join('')}</div>
 ${ok[k] === 1 ? `<p class="pf-ok">${ic('okc')} ${n} fils de ${fr(I.s)} mm² : gaine de ${pfGaine(n, I.s)}.</p>` : ''}
 <button class="btn y rn-go" id="ver"${!n && ok[k] !== 1 ? ' disabled' : ''}>${ok[k] === 1 ? (fait === I.g.length ? 'Terminer' : 'Gaine suivante') : `Vérifier cette gaine · ${n} fil${n > 1 ? 's' : ''}`}</button>`;
    $$('[data-n]').forEach(
      b => (b.onclick = () => ((k = (k + I.g.length + +b.dataset.n) % I.g.length), dessine()))
    );
    $$('[data-w]').forEach(
      b =>
        (b.onclick = () => {
          const w = b.dataset.w;
          C[k].has(w) ? C[k].delete(w) : C[k].add(w);
          ok[k] = 0;
          fxSound('tick');
          dessine();
        })
    );
    $('#ver').onclick = verifie;
  };
  const suivante = () => {
    const q = I.g.findIndex((_, j) => ok[(k + 1 + j) % I.g.length] !== 1);
    if (q < 0) return fin();
    k = (k + 1 + q) % I.g.length;
    dit = I.d;
    dessine();
  };
  const verifie = () => {
    if (ok[k] === 1) return suivante();
    const B = pfBon(I, k),
      tr = [...C[k]].find(w => !B.includes(w)),
      ma = B.find(w => !C[k].has(w));
    if (!tr && !ma) {
      ok[k] = 1;
      fxSound('ok');
      dit = `Exact : ${B.map(w => PF_FIL[w][0].toLowerCase()).join(', ')}.`;
    } else {
      ok[k] = 2;
      err++;
      fxSound('ko');
      dit = tr ? `Un fil de trop. ${pfDit(I, k, tr)}` : `Il manque un fil. ${pfDit(I, k, ma)}`;
    }
    dessine();
  };
  const fin = () => {
    const et = err === 0 ? 3 : err <= 2 ? 2 : 1,
      s = pfS(),
      tot = I.g.reduce((a, _, q) => a + pfBon(I, q).length, 0),
      sw = Object.values(I.pts).some(p => ['i', 'ii', 'v', 'bp'].includes(p[2]));
    s[i] = Math.max(s[i] || 0, et);
    prNote('pose', [0, 0.4, 0.75, 1][et], 0.7);
    paNote([0, 0.55, 0.8, 1][et]);
    bump(true, 14 + et * 4);
    save();
    fxSound('win');
    $('#pdi').textContent = 'Le plan est complet.';
    k = -1;
    dessin();
    $('#pbo').innerHTML =
      `<div class="dx-st">${starsH(et)}</div><table class="pf-r"><tr><th>Gaine</th><th>Fils</th><th>Ø</th></tr>${I.g.map((_, q) => `<tr><td>${esc(nom(q))}</td><td>${pfBon(I, q).length}</td><td>${pfGaine(pfBon(I, q).length, I.s)}</td></tr>`).join('')}</table>
 <p class="note">Les fils remplissent au plus un tiers de la gaine, pour qu’on puisse les tirer et les changer.${sw ? ' Ici, l’appareillage est en plastique isolant : on n’y raccorde pas de terre.' : ''}</p>
 <button class="btn y rn-go pa-nx" id="sui">${i + 1 < PF_N.length ? 'Plan suivant' : 'Terminer'}</button><button class="btn" id="re">Refaire</button>`;
    if (et === 3) fxConfetti($('.dx-st'), 40);
    $('#re').onclick = () => go(() => pfPlan(i, back));
    $('#sui').onclick = () =>
      i + 1 < PF_N.length && (isPro() || i + 1 < 2) ? go(() => pfPlan(i + 1, back)) : go(back);
    return tot;
  };
  dessine();
}
