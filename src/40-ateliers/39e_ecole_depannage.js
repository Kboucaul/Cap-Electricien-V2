/**
 * École du dépannage : la méthode, une étape à la fois
 *
 * ECOLE : 8 leçons { id, n, d, i, cours: [[titre, dessin, texte]], ex(hôte, fini), an: [animations] }.
 * Un exercice est fabriqué à chaque fois ; il appelle fini(juste, explication). État : S.ecole = { id: étoiles }.
 * Les situations viennent du simulateur (23_sim.js), des appels du Diagnostic express, ou d'un calcul fait ici.
 */
const EC_NB = 6;
/** Un tableau de poche. o : { cpt, gen, r: [[id, levé, [[nom, calibre, levé]]]] } ; tap(clé) si on peut manipuler. */
function ecTab(o) {
  const m = (cle, on, cal, nom, id) =>
    `<${o.tap ? 'button' : 'span'} class="sos-m${id ? ' id' : ''}${on ? '' : ' off'}" data-m="${cle}"><small>${cal}</small><i></i><b>${nom}</b>${id ? '<em>T</em>' : ''}</${o.tap ? 'button' : 'span'}>`;
  return `<div class="sos-tb ec-tb">${
    o.cpt
      ? `<div class="sos-r1 ec-r1"><span class="sos-cp${o.noir ? ' noir' : ''}"><small>Compteur</small><b>${esc(o.cpt)}</b></span>${m('gen', o.gen !== 0, '45 A', 'Général')}</div>`
      : ''
  }${o.r
    .map(
      ([id, on, C]) =>
        `<div class="sos-r">${m(id, on, '30 mA', id, 1)}<div>${C.map(([n, cal, l]) => m(n, l, cal + ' A', n)).join('')}</div></div>`
    )
    .join('')}</div>`;
}
/** Un afficheur de multimètre */
const ecLcd = (v, u, ou) =>
  `<div class="ec-lcd"><small>${esc(ou)}</small><div><b>${esc(v)}</b><i>${esc(u)}</i></div></div>`;
/** Question à choix : D = [[texte, juste]] */
function ecChoix(h, { v = '', q, D, x, ordre }, fini) {
  const L = ordre ? D : shuf(D);
  h.innerHTML = `${v}<h3 class="ec-q">${q}</h3><div class="ec-ch">${L.map((d, i) => `<button data-i="${i}">${esc(d[0])}</button>`).join('')}</div>`;
  h.querySelectorAll('[data-i]').forEach(
    b =>
      (b.onclick = () => {
        const ok = !!L[+b.dataset.i][1];
        h.querySelectorAll('[data-i]').forEach((z, i) => {
          z.disabled = true;
          z.classList.add(L[i][1] ? 'ok' : z === b ? 'ko' : 'off');
        });
        fini(ok, typeof x === 'function' ? x(L[+b.dataset.i]) : x);
      })
  );
}
/** Remettre dans l'ordre : on touche les étapes une par une. */
function ecOrdre(h, q, L, x, fini) {
  let n = 0,
    err = 0;
  h.innerHTML = `<h3 class="ec-q">${q}</h3><p class="muted">Touche les étapes dans l’ordre.</p><div class="ec-ch">${shuf(
    L.map((t, i) => [t, i])
  )
    .map(([t, i]) => `<button data-i="${i}"><i></i><span>${esc(t)}</span></button>`)
    .join('')}</div>`;
  h.querySelector('.ec-ch').classList.add('num');
  h.querySelectorAll('[data-i]').forEach(
    b =>
      (b.onclick = () => {
        if (+b.dataset.i !== n) {
          err++;
          fxSound('ko');
          b.classList.remove('non');
          void b.offsetWidth;
          b.classList.add('non');
          return;
        }
        b.disabled = true;
        b.classList.add('ok');
        b.querySelector('i').textContent = ++n;
        fxSound('tick');
        if (n === L.length) fini(err < 2, (err ? `${err} erreur${err > 1 ? 's' : ''} en route. ` : '') + x);
      })
  );
}

// ---------- les exercices ----------
/** Leçon 1 : qu'est-ce qui est tombé ? */
function ecLire(h, fini) {
  const T = [
      [
        'ID1',
        1,
        [
          ['C1', 16, 1],
          ['C2', 20, 1],
          ['C3', 20, 1],
          ['C4', 20, 1]
        ]
      ],
      [
        'ID2',
        1,
        [
          ['C5', 16, 1],
          ['C6', 20, 1],
          ['C7', 32, 1],
          ['C8', 20, 1]
        ]
      ]
    ],
    R = [
      ['Trop de courant sur un circuit', 'disj'],
      ['Une fuite vers la terre sur un circuit', 'id'],
      ['Le neutre revient par la mauvaise rangée', 'deux'],
      ['Une coupure, un contact ou un appareil', 'rien'],
      ['Trop de puissance pour l’abonnement', 'cpt'],
      ['Le courant n’arrive plus de la rue', 'noir']
    ],
    X = {
      disj: 'Un petit disjoncteur est baissé : son circuit a demandé trop de courant. Surcharge ou court-circuit, il faut encore le savoir.',
      id: 'Un différentiel est baissé, et ses disjoncteurs sont levés : du courant part vers la terre sur un des circuits de sa rangée.',
      deux: 'Une fuite ordinaire fait tomber un seul différentiel. Deux ensemble, c’est souvent un neutre raccordé sous la mauvaise rangée.',
      rien: 'Rien n’est tombé : il n’y a ni court-circuit, ni grosse fuite. On cherche un fil débranché, un mauvais contact ou un appareil en panne.',
      cpt: 'Le compteur l’écrit lui-même. On arrête les gros appareils, puis on relève.',
      noir: 'Compteur éteint alors que le disjoncteur général est levé : le courant n’arrive pas jusqu’à lui. On demande aux voisins, puis on appelle Enedis.'
    },
    k = pick(['disj', 'disj', 'id', 'id', 'deux', 'rien', 'cpt', 'noir']);
  let cpt = 'heures pleines',
    dit = pick(['« Une partie de la maison est coupée. »', '« J’ai un souci depuis ce matin. »']);
  if (k === 'disj') pick(pick(T)[2])[2] = 0;
  if (k === 'id') pick(T)[1] = 0;
  if (k === 'deux') T[0][1] = T[1][1] = 0;
  if (k === 'rien')
    dit = pick([
      '« La prise du salon est morte. »',
      '« Le plafonnier ne s’allume plus. »',
      '« Je n’ai plus d’eau chaude. »'
    ]);
  if (k === 'cpt') ((cpt = 'PUISSANCE DÉPASSÉE'), (dit = '« Tout s’est coupé pendant que je cuisinais. »'));
  if (k === 'noir') ((cpt = 'écran éteint'), (dit = '« Plus rien ne marche, nulle part ! »'));
  const bon = R.find(r => r[1] === k),
    D = [bon, ...shuf(R.filter(r => r !== bon && !(k === 'deux' && r[1] === 'id'))).slice(0, 3)].map(r => [
      r[0],
      r === bon
    ]);
  ecChoix(
    h,
    {
      v: `<p class="ec-dit">${dit}</p>` + ecTab({ cpt, noir: k === 'noir', r: T }),
      q: 'Quel genre de panne cherches-tu ?',
      D,
      x: X[k]
    },
    fini
  );
}
/** Leçon 2 : tout de suite, ou au bout d'un moment ? */
const EC_AP = [
  ['Bouilloire', 2200],
  ['Radiateur', 2000],
  ['Sèche-cheveux', 1800],
  ['Aspirateur', 1600],
  ['Micro-ondes', 1200],
  ['Grille-pain', 900],
  ['Fer à repasser', 2200],
  ['Téléviseur', 120],
  ['Lampadaire', 20],
  ['Ordinateur', 200]
];
function ecTemps(h, fini) {
  const D = ['Court-circuit', 'Surcharge', 'Disjoncteur fatigué'],
    k = ri(0, 2),
    cal = pick([16, 20]);
  let L,
    P,
    n = 0;
  do {
    L = shuf(EC_AP).slice(0, k === 1 ? ri(3, 4) : ri(1, 2));
    P = L.reduce((s, a) => s + a[1], 0);
  } while (n++ < 200 && (k === 1 ? P / 230 < cal * 1.25 : P / 230 > cal * 0.75));
  const I = rd(P / 230, 1),
    quand =
      k === 0
        ? pick(['tout de suite, avec un claquement sec', 'à la seconde où on appuie sur le bouton'])
        : pick(['au bout de dix minutes', 'au bout d’un quart d’heure']),
    v = `<div class="ec-fi"><p>Le disjoncteur <b>${cal} A</b> coupe <b>${quand}</b>.</p><ul>${L.map(a => `<li><span>${a[0]}</span><b>${dNum(a[1])} W</b></li>`).join('')}</ul></div>`;
  ecChoix(
    h,
    {
      v,
      q: 'Qu’est-ce que c’est ?',
      D: D.map((d, i) => [d, i === k]),
      ordre: 1,
      x:
        k === 0
          ? `Immédiat et sec : c’est un court-circuit, la partie magnétique a réagi. Les appareils ne demandent que ${fr(I)} A.`
          : `${dNum(P)} W ÷ 230 V = ${fr(I)} A, pour un calibre de ${cal} A. ${k === 1 ? 'C’est au-dessus : il coupe parce que ça chauffe. C’est une surcharge.' : 'C’est en dessous : il n’aurait pas dû couper. On soupçonne le disjoncteur lui-même.'}`
    },
    fini
  );
}
/** Leçon 3 : la question qui fait avancer (appels du Diagnostic express) */
function ecQuestion(h, fini) {
  const def = Object.fromEntries(DQ.map(([k, , d]) => [k, d])),
    ok = k => DQ.some(q => q[0] === k) && k !== 'quoi',
    V = shuf(DSC.filter(x => DCASES[x.ci].lvl <= 2 && !['mot', 'cmd', 'gtb'].includes(DCASES[x.ci].fam)));
  const sc = V.find(x => Object.keys(DCASES[x.ci].a).filter(ok).length),
    c = DCASES[sc.ci],
    u = pick(Object.keys(c.a).filter(ok)),
    N = shuf(
      DQ.map(q => q[0]).filter(
        k => ok(k) && !c.a[k] && !['age', 'quand', 'depuis', 'zone', 'appareil', 'tableau'].includes(k)
      )
    ).slice(0, 2),
    nom = pick(CLIENTS),
    q = k => DQS[k] || DQ.find(z => z[0] === k)[1],
    rep = k => c.a[k] || def[k];
  ecChoix(
    h,
    {
      v: `<div class="ec-cl">${pnjSvg(nom, 0)}<p>${esc(sc.call)}</p></div>`,
      q: 'Tu ne peux poser qu’une question. Laquelle ?',
      D: [u, ...N].map(k => [q(k), k === u, k]),
      x: d =>
        `« ${q(u)} » Il répond : « ${rep(u)} » ${d[1] ? 'C’est ce qui fait avancer.' : `Ta question donnait seulement : « ${rep(d[2])} »`} La panne était : ${c.diag.toLowerCase()}.`
    },
    fini
  );
}
/** Leçon 4 : trouver le circuit qui fait tomber le différentiel, en manipulant */
function ecIsole(h, fini) {
  const st = newSim({ k: pick(['fuite_app', 'fuite_app', 'npe', 'cefuite', 'fuite_ext']) }),
    id = st.H.ids.find(i => !st.ids[i.id]).id,
    C = st.H.C.filter(c => c.idr === id);
  let coups = 0,
    vu = 0, // un circuit a été pris sur le fait
    baisse = 0,
    der = `${id} est tombé. Un de ses circuits laisse fuir du courant. Lequel ?`;
  const A = simActs(st, {
    val: () => '',
    close: () => {},
    after: msgs => {
      coups++;
      const haut = C.filter(c => st.brk[c.id]);
      if (!haut.length) baisse = 1;
      if (msgs.length) {
        fxSound('ko');
        if (haut.length === 1 || baisse) vu = 1;
        der = `${id} retombe !${haut.length > 2 && !baisse ? ` Trop de circuits sont levés pour savoir lequel.` : ''}`;
      } else {
        fxSound('tick');
        der = !haut.length
          ? st.ids[id]
            ? `${id} tient, à vide. Remonte les circuits un par un.`
            : 'Tout est baissé. Relève le différentiel.'
          : st.ids[id]
            ? 'Rien ne tombe.'
            : `${id} est encore baissé : les circuits du dessous ne sont pas alimentés.`;
      }
      dessine();
    }
  });
  const dessine = () => {
    h.innerHTML = `${ecTab({ tap: 1, r: [[id, st.ids[id], C.map(c => [c.id, c.cal, st.brk[c.id]])]] })}<p class="ec-etat" aria-live="polite">${der}</p>
 <p class="ec-lg">${C.map(c => `<span><b>${c.id}</b> ${esc(c.n.replace(/ \(.*/, ''))}</span>`).join('')}</p>
 <h3 class="ec-q">Quel circuit est en cause ?</h3><div class="ec-ch rang">${C.map(c => `<button data-r="${c.id}"${vu ? '' : ' disabled'}>${c.id}</button>`).join('')}</div>${vu ? '' : '<p class="muted">Touche les manettes. Tu pourras répondre quand tu l’auras pris sur le fait.</p>'}`;
    h.querySelectorAll('[data-m]').forEach(
      b => (b.onclick = () => A.doA((b.dataset.m === id ? 'idr:' : 'brk:') + b.dataset.m))
    );
    h.querySelectorAll('[data-r]').forEach(
      b =>
        (b.onclick = () => {
          const ok = b.dataset.r === st.t.c || (st.F.k === 'cefuite' && b.dataset.r === 'C10');
          h.querySelectorAll('button').forEach(z => (z.disabled = true));
          b.classList.add(ok ? 'ok' : 'ko');
          const bon = st.t.c || 'C10';
          fini(
            ok,
            `${ok ? `Oui, en ${coups} manœuvres.` : `C’était ${bon}.`} La méthode la plus sûre : tout baisser, relever le différentiel, puis relever les disjoncteurs un par un. Celui qui le fait tomber est le coupable.`
          );
        })
    );
  };
  dessine();
}
/** Leçon 5 : où s'arrête la tension ? */
function ecMoitie(h, fini) {
  const n = ri(6, 9),
    k = ri(1, n - 1), // première prise morte
    N = Math.random() < 0.5, // c'est le neutre qui manque
    M = {};
  let prise = null;
  const lit = i => (i < k ? ['230', '230', '0'] : N ? ['0', '230', '230'] : ['0', '0', '0']),
    dessine = () => {
      const c = Object.keys(M).length;
      h.innerHTML = `<p class="ec-dit">« Des prises ne marchent plus, mais rien n’a sauté. »</p><div class="ec-li"><span class="dep">${ic('tab')}</span>${Array.from({ length: n }, (_, i) => `<button data-p="${i}" class="${M[i] ? (i < k ? 'ok' : 'ko') : ''}"><b>${i + 1}</b>${M[i] ? `<small>${lit(i)[0]} V</small>` : ic('plug')}</button>`).join('')}</div>
 <div class="ec-lcd trois">${prise == null ? '<small>Touche une prise pour y mettre ton multimètre.</small>' : `<small>Prise ${prise + 1}</small><div>${['L-N', 'L-terre', 'N-terre'].map((q, j) => `<span><i>${q}</i><b>${lit(prise)[j]}</b></span>`).join('')}</div>`}</div>
 <h3 class="ec-q">La coupure est juste avant la prise…</h3><div class="ec-ch rang">${Array.from({ length: n - 1 }, (_, i) => `<button data-r="${i + 1}"${c < 2 ? ' disabled' : ''}>${i + 2}</button>`).join('')}</div><p class="muted">${c} mesure${c > 1 ? 's' : ''}. En coupant la ligne en deux à chaque fois, 3 ou 4 suffisent.</p>`;
      h.querySelectorAll('[data-p]').forEach(
        b =>
          (b.onclick = () => {
            prise = +b.dataset.p;
            M[prise] = 1;
            fxSound('tick');
            dessine();
          })
      );
      h.querySelectorAll('[data-r]').forEach(
        b =>
          (b.onclick = () => {
            const ok = +b.dataset.r === k;
            if (!ok)
              return (
                h.querySelectorAll('button').forEach(z => (z.disabled = true)),
                b.classList.add('ko'),
                fini(false, `Elle est avant la prise ${k + 1} : la ${k} a 230 V, la ${k + 1} n’en a plus.`)
              );
            fxSound('ok');
            ecChoix(
              h,
              {
                v: `<div class="ec-lcd trois"><small>Prise ${k + 1}, la première morte</small><div>${['L-N', 'L-terre', 'N-terre'].map((q, j) => `<span><i>${q}</i><b>${lit(k)[j]}</b></span>`).join('')}</div></div>`,
                q: 'Et quel fil est coupé ?',
                D: [
                  ['La phase', !N],
                  ['Le neutre', N]
                ],
                ordre: 1,
                x: `Trouvé en ${c} mesure${c > 1 ? 's' : ''}${c > 4 ? ' (4 suffisaient)' : ''}. ${N ? '230 V entre phase et terre : la phase est là. C’est le neutre qui manque.' : '0 V entre phase et terre : la phase n’arrive plus.'}`
              },
              fini
            );
          })
      );
    };
  dessine();
}
/** Leçon 6 : [où on mesure, valeur, unité, ce que ça veut dire, autres lectures, pourquoi] */
const EC_MES = [
  [
    'Prise sous tension, entre phase et neutre',
    '231',
    'V',
    'Tout est normal',
    ['La phase est coupée', 'Il y a une surcharge'],
    'Le réseau est à 230 V, avec une marge de plus ou moins 10 % : de 207 à 253 V.'
  ],
  [
    'Prise : 0 V entre L et N. Et entre L et la terre…',
    '230',
    'V',
    'Le neutre est coupé',
    ['La phase est coupée', 'La terre est coupée'],
    'La phase arrive, puisqu’on la voit par rapport à la terre. C’est le retour qui manque.'
  ],
  [
    'Prise : 0 V entre L et N. Et entre L et la terre…',
    '0',
    'V',
    'La phase est coupée',
    ['Le neutre est coupé', 'Il y a une fuite à la terre'],
    'Aucune tension, ni avec le neutre, ni avec la terre : la phase n’arrive pas.'
  ],
  [
    'Prise : 230 V entre L et N. Et entre L et la terre…',
    '64',
    'V instable',
    'La terre n’arrive pas à la prise',
    ['La phase est coupée', 'Le disjoncteur est fatigué'],
    'Une valeur basse qui bouge : le fil de terre n’est relié à rien. Avec une bonne terre, on lirait 230 V.'
  ],
  [
    'Circuit consigné, appareils débranchés, entre phase et neutre',
    '0,2',
    'Ω',
    'Court-circuit dans le câble',
    ['Le câble est bon', 'Le neutre est coupé'],
    'Presque zéro : les deux fils se touchent quelque part.'
  ],
  [
    'Circuit consigné, appareils débranchés, entre phase et neutre',
    'OL',
    '',
    'Pas de court-circuit',
    ['La phase est coupée', 'Court-circuit franc'],
    'OL veut dire « trop grand pour être mesuré ». Entre deux fils qui ne se touchent pas, c’est ce qu’on veut.'
  ],
  [
    'Circuit consigné, bouilloire de 2 200 W restée branchée',
    '24',
    'Ω',
    'C’est la résistance de la bouilloire',
    ['Court-circuit dans le câble', 'Défaut d’isolement'],
    '230² ÷ 2 200 = 24 Ω. D’où la règle : on débranche tout avant de mesurer.'
  ],
  [
    'Isolement sous 500 V, entre les conducteurs et la terre',
    '0,08',
    'MΩ',
    'Défaut d’isolement',
    ['Isolement correct', 'La terre est coupée'],
    'Il faut au moins 0,5 MΩ. À 0,08, le courant fuit vers la terre.'
  ],
  [
    'Isolement sous 500 V, entre les conducteurs et la terre',
    '> 200',
    'MΩ',
    'La ligne est saine',
    ['Défaut d’isolement', 'Court-circuit'],
    'Très grand, c’est très bien : le minimum est 0,5 MΩ.'
  ],
  [
    'Isolement entre neutre et terre',
    '0',
    'MΩ',
    'Le neutre touche la terre',
    ['Tout est normal', 'La phase est coupée'],
    'Dès qu’un appareil marche, une partie du courant rentre par la terre et le différentiel tombe.'
  ],
  [
    'Continuité de la terre, du tableau à la prise',
    '0,4',
    'Ω',
    'La terre arrive bien',
    ['La terre est coupée', 'Court-circuit entre phase et terre'],
    'Un fil continu a une résistance très faible. Ici, le chemin vers la terre est bon.'
  ],
  [
    'Continuité de la terre, du tableau à la prise',
    'OL',
    '',
    'Le fil de terre est coupé',
    ['La terre est excellente', 'Tout est normal'],
    'OL sur un fil, c’est une coupure. Danger : un défaut ne ferait plus rien déclencher.'
  ],
  [
    'Pince sur la phase d’un circuit protégé en 20 A',
    '26',
    'A',
    'Surcharge',
    ['Courant normal', 'Court-circuit'],
    '26 A pour un calibre de 20 : il finira par couper. Un court-circuit, lui, aurait coupé aussitôt.'
  ],
  [
    'Pince sur un circuit protégé en 16 A, qui coupe sans arrêt',
    '6',
    'A',
    'Le disjoncteur est fatigué',
    ['Surcharge', 'Court-circuit'],
    '6 A, c’est bien en dessous de 16. Il ne devrait pas couper.'
  ],
  [
    'Pince de fuite sur toute une rangée protégée en 30 mA',
    '21',
    'mA',
    'Trop de petites fuites : il peut tomber',
    ['Aucun risque de déclenchement', 'Court-circuit'],
    'Un 30 mA a le droit de déclencher à partir de 15 mA.'
  ],
  [
    'Contrôleur sur un différentiel de 30 mA',
    '22 mA',
    'en 24 ms',
    'Il protège bien',
    ['Il est à remplacer', 'Il est trop sensible'],
    'Il doit couper entre 15 et 30 mA, en moins de 300 ms.'
  ],
  [
    'Contrôleur sur un différentiel de 30 mA : on monte jusqu’à 30 mA',
    'rien',
    '',
    'Il est à remplacer tout de suite',
    ['Il protège bien', 'Il n’y a pas de fuite, tout va bien'],
    'Il n’a pas coupé avec un vrai courant de défaut : plus personne n’est protégé.'
  ],
  [
    'Bobine d’un télérupteur, pendant l’appui. Aucun clac.',
    '230',
    'V',
    'La bobine est morte',
    ['Le poussoir est cassé', 'La lampe est grillée'],
    'L’ordre arrive, et rien ne bouge : c’est la bobine.'
  ],
  [
    'Bobine d’un télérupteur, pendant l’appui. Aucun clac.',
    '0',
    'V',
    'L’ordre n’arrive pas : poussoir ou fil',
    ['La bobine est morte', 'La lampe est grillée'],
    'La bobine ne reçoit rien, elle ne peut pas claquer. On remonte vers le poussoir.'
  ],
  [
    'Bornes d’un chauffe-eau : 230 V. Et à la pince…',
    '0',
    'A',
    'Le défaut est dans le ballon',
    ['Le contacteur est ouvert', 'Le disjoncteur est tombé'],
    'La tension arrive et rien ne passe : thermostat de sécurité ouvert, ou résistance coupée.'
  ],
  [
    'Résistance d’un chauffe-eau de 2 400 W, hors tension',
    '22',
    'Ω',
    'La résistance est bonne',
    ['Elle est coupée', 'Elle est en court-circuit'],
    '230² ÷ 2 400 = 22 Ω. C’est la valeur attendue.'
  ],
  [
    'Résistance d’un chauffe-eau de 2 400 W, hors tension',
    'OL',
    '',
    'La résistance est coupée',
    ['La résistance est bonne', 'L’isolement est mauvais'],
    'Aucun chemin pour le courant : elle ne chauffera plus.'
  ],
  [
    'Une cartouche fusible, sortie de son support',
    'OL',
    '',
    'Le fusible a fondu',
    ['Le fusible est bon', 'Le fusible est trop gros'],
    'Un fusible bon donne presque 0 Ω. OL, son fil est coupé.'
  ],
  [
    'Prise de terre d’une maison, au contrôleur',
    '38',
    'Ω',
    'Valeur correcte',
    ['Trop élevée, dangereuse', 'La terre est coupée'],
    'Avec un disjoncteur général de 500 mA, il faut 100 Ω au maximum. En dessous de 50 Ω, c’est bien.'
  ],
  [
    'Voltmètre entre deux phases d’une arrivée triphasée',
    '402',
    'V',
    'Tout est normal',
    ['Il y a une surtension', 'Le neutre est coupé'],
    '400 V entre deux phases, 230 V entre une phase et le neutre.'
  ],
  [
    'VAT sur une borne : aucun voyant. Mais tu ne l’as pas testé avant.',
    '—',
    '',
    'Tu ne peux rien conclure',
    ['Il n’y a plus de tension', 'La phase est coupée'],
    'Un VAT en panne n’affiche rien non plus. On le teste avant et après, à chaque fois.'
  ]
];
let ecSac = [];
function ecMesure(h, fini) {
  if (!ecSac.length) ecSac = shuf(EC_MES);
  const [ou, v, u, ok, D, x] = ecSac.pop();
  ecChoix(
    h,
    { v: ecLcd(v, u, ou), q: 'Qu’est-ce que ça veut dire ?', D: [[ok, 1], ...D.map(d => [d, 0])], x },
    fini
  );
}
/** Leçon 7 : une lampe refuse de s'allumer, l'interrupteur est fermé */
const EC_LA = [
  ['Le fil jusqu’à l’interrupteur', 'entre 1 et 2'],
  ['L’interrupteur', 'entre 2 et 3'],
  ['Le fil jusqu’à la lampe', 'entre 3 et 4'],
  ['La lampe', 'entre 4 et 5'],
  ['Le neutre', 'entre 5 et le tableau']
];
let ecLaD = -1;
function ecLampe(h, fini) {
  let b;
  do b = ri(0, 4);
  while (b === ecLaD);
  ecLaD = b;
  const M = {},
    // le neutre du tableau sert de référence : tout ce qui est avant la coupure est à 230 V
    u = i => (i <= b ? 230 : 0),
    P = [
      [66, 52],
      [150, 52],
      [214, 52],
      [306, 84],
      [306, 146]
    ];
  let der = 'Fil noir sur la barrette de neutre du tableau. Touche un point avec le fil rouge.';
  const dessine = () => {
    const c = Object.keys(M).length,
      W = (d, i) =>
        `<path d="${d}" fill="none" stroke="${i > 4 ? '#2f8fdc' : i ? '#e08a1f' : '#d8402f'}" stroke-width="5" stroke-linejoin="round"/>`;
    h.innerHTML = `<svg class="ec-sc" viewBox="0 0 360 206" role="img" aria-label="Schéma d’un simple allumage">
 <rect x="6" y="28" width="46" height="150" rx="9" fill="#cfd7e7"/><rect x="13" y="38" width="32" height="30" rx="4" fill="#fff"/><rect x="20" y="42" width="18" height="11" rx="2" fill="#1f55c8"/><rect x="13" y="146" width="32" height="20" rx="4" fill="#2f8fdc"/><text x="29" y="94" text-anchor="middle">Tab.</text>
 ${W('M45 52H150', 0)}${W('M214 52H306V84', 1)}${W('M306 146V156H45', 5)}
 <circle cx="150" cy="52" r="6" fill="#14204a"/><path d="M150 52L212 49" stroke="#14204a" stroke-width="6" stroke-linecap="round"/><circle cx="214" cy="52" r="6" fill="#14204a"/><text x="182" y="30" text-anchor="middle">Interrupteur fermé</text>
 <circle cx="306" cy="115" r="24" fill="#fff" stroke="#14204a" stroke-width="4"/><path d="M289 98l34 34M323 98l-34 34" stroke="#14204a" stroke-width="4"/>
 ${P.map(([x, y], i) => `<g data-p="${i}" role="button" tabindex="0" aria-label="Point ${i + 1}"><circle cx="${x}" cy="${y}" r="24" fill="transparent"/><circle cx="${x}" cy="${y}" r="15" fill="${M[i] ? (u(i) ? '#2f9d57' : '#c2352b') : '#ffcf1a'}" stroke="#14204a" stroke-width="2.5"/><text x="${x}" y="${y + 5.5}" text-anchor="middle" class="n${M[i] ? ' b' : ''}">${i + 1}</text>${M[i] ? `<text x="${x + (i > 2 ? -22 : 0)}" y="${y + (i > 2 ? 6 : 36)}" text-anchor="${i > 2 ? 'end' : 'middle'}" class="v">${u(i)} V</text>` : ''}</g>`).join('')}</svg>
 <p class="ec-etat" aria-live="polite">${der}</p><h3 class="ec-q">Qu’est-ce qui est coupé ?</h3><div class="ec-ch">${EC_LA.map(([n, o], i) => `<button data-r="${i}"${c < 2 ? ' disabled' : ''}>${n} <small>${o}</small></button>`).join('')}</div>`;
    h.querySelectorAll('[data-p]').forEach(
      g =>
        (g.onclick = () => {
          const i = +g.dataset.p;
          M[i] = 1;
          der = u(i)
            ? `Point ${i + 1} : 230 V. La phase arrive jusqu’ici.`
            : `Point ${i + 1} : 0 V. La coupure est avant.`;
          fxSound('tick');
          dessine();
        })
    );
    h.querySelectorAll('[data-r]').forEach(
      z =>
        (z.onclick = () => {
          const ok = +z.dataset.r === b;
          h.querySelectorAll('.ec-ch button').forEach((q, i) => {
            q.disabled = true;
            q.classList.add(i === b ? 'ok' : q === z ? 'ko' : 'off');
          });
          fini(
            ok,
            b === 4
              ? 'Le point 5 est encore à 230 V, après la lampe : la phase a traversé son filament et ne trouve pas de sortie. C’est le neutre. Attention, dans ce cas la douille reste dangereuse.'
              : `230 V au point ${b + 1}, 0 V au point ${b + 2} : ça s’arrête entre les deux. ${c > 3 ? 'En commençant au milieu, deux ou trois mesures suffisent.' : 'Bien visé.'}`
          );
        })
    );
  };
  dessine();
}
/** Leçon 8 : réparer, contrôler, remettre en service */
const EC_ORD = [
  [
    'Tu dois travailler sur un circuit. Dans quel ordre ?',
    [
      'Séparer : ouvrir le disjoncteur',
      'Condamner : cadenas et pancarte',
      'Identifier : c’est bien ce circuit',
      'Vérifier l’absence de tension',
      'Réparer'
    ],
    'Séparer, condamner, identifier, vérifier : ce sont les étapes de la consignation.'
  ],
  [
    'Comment vérifier l’absence de tension ?',
    [
      'Tester le VAT sur une source connue',
      'Vérifier entre tous les conducteurs, et la terre',
      'Retester le VAT',
      'Commencer le travail'
    ],
    'Le test d’avant et le test d’après prouvent que l’appareil marchait pendant la mesure.'
  ],
  [
    'La réparation est faite. Et ensuite ?',
    [
      'Refermer les boîtes et l’appareillage',
      'Contrôler hors tension : terre et isolement',
      'Retirer le cadenas et la pancarte',
      'Remettre sous tension',
      'Essayer, avec le bouton T du différentiel',
      'Expliquer au client et noter l’intervention'
    ],
    'On contrôle hors tension avant de remettre le courant, jamais l’inverse.'
  ],
  [
    'Un différentiel est tombé. Dans quel ordre chercher ?',
    [
      'Baisser tous les disjoncteurs de sa rangée',
      'Relever le différentiel',
      'Relever les disjoncteurs un par un',
      'Débrancher les appareils du circuit fautif',
      'Les rebrancher un par un'
    ],
    'On va du plus grand au plus petit : la rangée, le circuit, puis l’appareil.'
  ],
  [
    'La méthode de dépannage, dans l’ordre',
    [
      'Écouter le client',
      'Observer sans rien toucher',
      'Isoler la partie en défaut',
      'Mesurer pour prouver',
      'Réparer et contrôler'
    ],
    'On ne démonte rien avant d’avoir isolé et mesuré.'
  ]
];
const EC_TX = {
  [TRAPS[0]]: 'Avec un calibre plus gros, le câble n’est plus protégé : il peut chauffer jusqu’au feu.',
  [TRAPS[1]]: 'À chaque essai, tu remets le défaut sous tension. Il s’aggrave, et peut mettre le feu.',
  [TRAPS[2]]: 'À 300 mA, un différentiel ne protège plus les personnes.',
  [TRAPS[3]]: 'Sans terre, la carcasse resterait sous tension sans que rien ne coupe.'
};
let ecN8 = 0;
function ecRepare(h, fini) {
  if (ecN8++ % 2 === 0) {
    const [q, L, x] = EC_ORD[Math.floor(ecN8 / 2) % EC_ORD.length];
    return ecOrdre(h, q, L, x, fini);
  }
  const F = pick(FAULTS),
    tr = pick(TRAPS),
    au = pick(FAULTS.filter(f => f.fix !== F.fix && f.fam !== F.fam)).fix;
  ecChoix(
    h,
    {
      v: `<div class="ec-fi"><p>Tu as trouvé : <b>${esc(F.name)}</b>.</p></div>`,
      q: 'Comment tu répares ?',
      D: [
        [F.fix, 1],
        [tr, 0],
        [au, 0]
      ],
      x: d =>
        d[1]
          ? `Et surtout pas « ${tr.toLowerCase()} » : ${EC_TX[tr].charAt(0).toLowerCase() + EC_TX[tr].slice(1)}`
          : d[0] === tr
            ? EC_TX[tr]
            : `Ce remède répare autre chose. Ici : ${F.fix.charAt(0).toLowerCase() + F.fix.slice(1)}.`
    },
    fini
  );
}

// ---------- les leçons ----------
const ecMot = L =>
  `<div class="ec-mo">${L.map(([i, c, t, x]) => `<div style="--q:${c}"><i>${ic(i)}</i><span><b>${t}</b><small>${x}</small></span></div>`).join('')}</div>`;
const ECOLE = [
  {
    id: 'lire',
    n: 'Lire le tableau',
    d: 'ce qui est tombé dit déjà quoi chercher',
    i: 'tab',
    an: ['troiscauses', 'tableau'],
    cours: [
      [
        'Chaque appareil a son message',
        () =>
          ecMot([
            ['bolt', '#c2352b', 'Un disjoncteur est tombé', 'trop de courant sur son circuit'],
            ['shield', '#b87400', 'Un différentiel est tombé', 'du courant fuit vers la terre'],
            ['search', '#0f6ea8', 'Rien n’est tombé', 'une coupure, un contact, un appareil']
          ]),
        'Avant de démonter quoi que ce soit, regarde la position des manettes.'
      ],
      [
        'Et si tout est coupé ?',
        () =>
          ecMot([
            ['meter', '#c2352b', 'Il écrit « puissance dépassée »', 'trop d’appareils en même temps'],
            ['house', '#4b5a78', 'Il est éteint', 'le courant n’arrive plus de la rue']
          ]),
        'Regarde l’écran du compteur, puis demande si les voisins ont du courant.'
      ]
    ],
    ex: ecLire
  },
  {
    id: 'temps',
    n: 'Tout de suite, ou plus tard ?',
    d: 'court-circuit, surcharge ou disjoncteur fatigué',
    i: 'clock',
    an: ['disjoncteur', 'courbes'],
    cours: [
      [
        'Un disjoncteur a deux façons de couper',
        () =>
          ecMot([
            ['bolt', '#c2352b', 'Tout de suite', 'court-circuit : la partie magnétique réagit'],
            ['flame', '#b87400', 'Au bout d’un moment', 'surcharge : la partie thermique chauffe']
          ]),
        'Demande toujours au client : « ça coupe tout de suite, ou après un moment ? »'
      ],
      [
        'Fais le calcul',
        () => `<div class="ec-fo"><b>I = P ÷ U</b><span>4 200 W ÷ 230 V = 18,3 A</span></div>`,
        'Additionne les watts des appareils en marche et divise par 230. Au-dessus du calibre, c’est une surcharge. Bien en dessous, c’est le disjoncteur qui est suspect.'
      ]
    ],
    ex: ecTemps
  },
  {
    id: 'quest',
    n: 'La bonne question',
    d: 'faire parler le client sans perdre de temps',
    i: 'user',
    an: ['sixetapes'],
    cours: [
      [
        'Quatre questions qui marchent presque toujours',
        () =>
          ecMot([
            ['clock', '#0f6ea8', 'Quand ?', 'à une heure, sous la pluie, en allumant…'],
            ['bolt', '#c2352b', 'Que faisiez-vous ?', 'l’appareil en marche est le premier suspect'],
            ['wrench', '#2f7d46', 'Qu’est-ce qui a changé ?', 'travaux, appareil neuf, prise refaite'],
            ['eye', '#7a3fb0', 'Une odeur, un picotement ?', 'là, c’est urgent']
          ]),
        'Le client ne connaît pas l’électricité, mais il a tout vu. Demande-lui des faits, pas la cause.'
      ]
    ],
    ex: ecQuestion
  },
  {
    id: 'isole',
    n: 'Isoler par élimination',
    d: 'trouver le circuit qui fait tomber le différentiel',
    i: 'hand',
    an: ['fuite', 'differentiel'],
    cours: [
      [
        'Du plus grand au plus petit',
        () =>
          ecMot([
            ['tab', '#0f6ea8', '1. Baisse toute la rangée', 'on repart de zéro'],
            ['shield', '#b87400', '2. Relève le différentiel', 's’il tient, il est bon'],
            ['hand', '#2f7d46', '3. Relève un par un', 'celui qui fait tomber est le coupable']
          ]),
        'S’il retombe avec tout baissé, aucun circuit n’est en cause : c’est lui, ou ce qu’il y a avant lui.'
      ],
      [
        'Puis l’appareil',
        () =>
          ecMot([
            ['plug', '#7a3fb0', 'Débranche tout sur ce circuit', 'ça tient ? le câble est bon'],
            ['plug', '#c2352b', 'Rebranche un par un', 'le dernier branché est suspect']
          ]),
        'La même idée marche partout : on enlève la moitié du problème à chaque essai.'
      ]
    ],
    ex: ecIsole
  },
  {
    id: 'moitie',
    n: 'Où s’arrête la tension ?',
    d: 'couper la ligne en deux avec un voltmètre',
    i: 'search',
    an: ['moitie', 'prisemorte'],
    cours: [
      [
        'Commence au milieu',
        () =>
          `<div class="ec-li demo">${[1, 1, 1, 0, 0, 0].map((x, i) => `<span class="${x ? 'ok' : 'ko'}"><b>${i + 1}</b><small>${x ? 230 : 0} V</small></span>`).join('')}</div>`,
        'Les prises d’un circuit se suivent. Si celle du milieu est bonne, la coupure est après. Sinon, elle est avant. À chaque mesure, tu élimines la moitié.'
      ],
      [
        'Trois mesures par prise',
        () =>
          ecMot([
            ['meter', '#0f6ea8', 'Phase et neutre', '0 V ? il manque un des deux'],
            ['meter', '#c2352b', 'Phase et terre', '230 V ? la phase est là'],
            ['meter', '#2f8fdc', 'Neutre et terre', '230 V ? le neutre est coupé']
          ]),
        'La terre sert de témoin : elle te dit lequel des deux fils manque.'
      ]
    ],
    ex: ecMoitie
  },
  {
    id: 'mesure',
    n: 'Faire parler une mesure',
    d: 'un chiffre, une conclusion',
    i: 'meter',
    an: ['mesurer', 'isolement', 'vat'],
    cours: [
      [
        'Sous tension ou hors tension ?',
        () =>
          ecMot([
            ['bolt', '#c2352b', 'Volts et ampères', 'sous tension, avec tes gants'],
            ['lock', '#2f7d46', 'Ohms et isolement', 'circuit consigné, appareils débranchés']
          ]),
        'Un ohmmètre sur un circuit sous tension donne n’importe quoi, et peut griller.'
      ],
      [
        'Trois valeurs à connaître',
        () =>
          ecMot([
            ['meter', '#0f6ea8', 'Presque 0 Ω', 'les deux points se touchent'],
            ['meter', '#4b5a78', 'OL', 'aucun passage : c’est coupé'],
            ['shield', '#b87400', '0,5 MΩ', 'le minimum pour l’isolement']
          ]),
        'Un chiffre n’est ni bon ni mauvais tout seul. Demande-toi d’abord ce que tu devrais lire.'
      ]
    ],
    ex: ecMesure
  },
  {
    id: 'lampe',
    n: 'La lampe qui refuse',
    d: 'suivre la phase, borne après borne',
    i: 'bulb',
    an: ['lampemorte', 'simple'],
    cours: [
      [
        'Suis le courant',
        () =>
          ecMot([
            ['tab', '#c2352b', 'Tableau', 'la phase part d’ici'],
            ['hand', '#b87400', 'Interrupteur', 'elle entre, elle doit ressortir'],
            ['bulb', '#0f6ea8', 'Lampe', 'elle revient par le neutre']
          ]),
        'Un fil du multimètre reste sur le neutre du tableau, l’autre avance de point en point. Là où 230 V devient 0 V, tu as trouvé.'
      ]
    ],
    ex: ecLampe
  },
  {
    id: 'repare',
    n: 'Réparer et remettre en service',
    d: 'dans le bon ordre, sans bricolage',
    i: 'okc',
    an: ['consigne', 'modesve'],
    cours: [
      [
        'Jamais sans consigner',
        () =>
          ecMot([
            ['lock', '#c2352b', 'Avant', 'séparer, condamner, identifier, vérifier'],
            ['meter', '#0f6ea8', 'Après, hors tension', 'continuité de la terre, isolement'],
            ['okc', '#2f7d46', 'Puis sous tension', 'essai, bouton T, explication au client']
          ]),
        'Quatre faux remèdes reviennent souvent. Aucun ne répare, et tous sont dangereux.'
      ]
    ],
    ex: ecRepare
  }
];
const ecS = () => S.ecole || (S.ecole = {});
function ecoleHome(back = home) {
  carnetAtelier('depannage');
  const s = ecS(),
    nx = ECOLE.findIndex(l => !s[l.id]),
    lib = i => isPro() || i < 2;
  app.innerHTML = `<div class="wrap ec-h"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ec-hero">${CHEF_SVG}<div><h2>École du dépannage</h2><p>La méthode du chef, en ${ECOLE.length} leçons. Une idée, puis ${EC_NB} exercices qui changent à chaque fois.</p></div></header>
 <button class="btn y rn-go" id="go">${ic('play')} ${nx < 0 ? 'Refaire une leçon au hasard' : nx ? `Continuer : ${ECOLE[nx].n.toLowerCase()}` : 'Commencer'}</button>
 <ol class="ec-l">${ECOLE.map((l, i) => `<li><button data-l="${i}" class="${i === nx ? 'on' : ''}"><i>${s[l.id] ? '✓' : i + 1}</i><span><b>${l.n}</b><small>${l.d}</small></span>${lib(i) ? starsH(s[l.id] || 0) : ic('lock')}</button></li>`).join('')}</ol>
 <button class="sos-ec" id="so">${ic('wrench')}<span><b>SOS Dépannage</b><small>Mets la méthode en pratique chez un client, avec le chef</small></span></button></div>`;
  $('#bk').onclick = () => go(back);
  const va = i =>
    lib(i)
      ? go(() => ecLecon(i, () => ecoleHome(back)))
      : go(() => proScreen(() => ecoleHome(back), 'la suite de l’école du dépannage'));
  $('#go').onclick = () => va(nx < 0 ? ri(0, ECOLE.length - 1) : nx);
  $('#so').onclick = () => go(() => sosHome(() => ecoleHome(back)));
  $$('[data-l]').forEach(b => (b.onclick = () => va(+b.dataset.l)));
}
function ecLecon(i, back) {
  const l = ECOLE[i],
    s = ecS();
  let p = 0,
    k = 0,
    ok = 0;
  const cadre = (pc, h) => {
    app.innerHTML = `<div class="wrap ec"><header class="ec-t"><button class="dx-x" id="quit" aria-label="Quitter la leçon">${ic('x')}</button><span><i style="width:${pc}%"></i></span></header>${h}</div>`;
    $('#quit').onclick = () => go(back);
    scrollTo(0, 0);
  };
  const cours = () => {
    const [t, v, x] = l.cours[p];
    cadre(
      (p / (l.cours.length + EC_NB)) * 100,
      `<h2 class="ec-n">${t}</h2>${v()}<p class="ec-tx">${x}</p>${p === l.cours.length - 1 ? anRow(ANIMS.filter(a => l.an.includes(a.id))) : ''}<button class="btn y rn-go" id="sui">${p === l.cours.length - 1 ? 'À toi' : 'Suite'}</button>`
    );
    $('#sui').onclick = () => (++p < l.cours.length ? cours() : exo());
  };
  const exo = () => {
    cadre(
      ((l.cours.length + k) / (l.cours.length + EC_NB)) * 100,
      '<div id="ecx"></div><div id="ecf" aria-live="polite"></div>'
    );
    l.ex($('#ecx'), (juste, x) => {
      k++;
      if (juste) ok++;
      bump(juste, juste ? 6 : 1);
      fxSound(juste ? 'ok' : 'ko');
      $('#ecf').innerHTML =
        `<div class="fb ${juste ? 'ok' : 'ko'}"><b>${juste ? pick(['Exact.', 'Bien vu.', 'C’est ça.']) : 'Pas tout à fait.'}</b> ${esc(x)}</div><button class="btn y rn-go" id="sui">${k < EC_NB ? 'Suivant' : 'Voir mon résultat'}</button>`;
      $('#sui').onclick = () => (k < EC_NB ? exo() : fin());
      $('#sui').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };
  const fin = () => {
    const et = ok >= EC_NB ? 3 : ok >= EC_NB - 2 ? 2 : ok >= EC_NB / 2 ? 1 : 0,
      nx = ECOLE[i + 1];
    s[l.id] = Math.max(s[l.id] || 0, et);
    save();
    cadre(
      100,
      `<div class="ec-fin"><div class="dx-st">${starsH(et)}</div><h2>${et === 3 ? 'Sans faute' : et ? 'Leçon réussie' : 'À refaire'}</h2><p>${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} sur ${EC_NB}.</p>${
        et && nx
          ? `<button class="btn y rn-go" id="sui">Leçon suivante : ${nx.n.toLowerCase()}</button>`
          : et
            ? `<button class="btn y rn-go" id="sui">Chez un client, avec le chef</button>`
            : ''
      }<button class="btn${et ? '' : ' y rn-go'}" id="re">Refaire cette leçon</button><button class="btn" id="fi">Toutes les leçons</button></div>`
    );
    if (et === 3) fxConfetti($('.dx-st'), 50);
    if ($('#sui'))
      $('#sui').onclick = () =>
        nx
          ? isPro() || i + 1 < 2
            ? go(() => ecLecon(i + 1, back))
            : go(() => proScreen(back, 'la suite de l’école du dépannage'))
          : go(() => ((sosS().aide = 1), sosRun(sosNew(null), back)));
    $('#re').onclick = () => go(() => ecLecon(i, back));
    $('#fi').onclick = () => go(back);
  };
  cours();
}
