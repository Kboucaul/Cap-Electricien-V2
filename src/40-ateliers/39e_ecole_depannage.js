/**
 * École du dépannage : la méthode, une étape à la fois
 *
 * ECOLE : 14 leçons { id, n, d, i, cours: [[titre, dessin, texte]], ex(hôte, fini), an: [animations] }.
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

/** Des situations de chantier, sans répétition : [situation, bonne réponse, deux fausses, pourquoi]. */
const EC_PIO = {};
const ecSitu = (id, L, q) => (h, fini) => {
  if (!(EC_PIO[id] || []).length) EC_PIO[id] = shuf(L.map((_, i) => i));
  const [t, a, b, c, x] = L[EC_PIO[id].pop()];
  ecChoix(
    h,
    {
      v: `<p class="ec-si">${esc(t)}</p>`,
      q,
      D: [
        [a, 1],
        [b, 0],
        [c, 0]
      ],
      x
    },
    fini
  );
};
const EC_APP = [
  [
    'Avant de toucher les fils d’une boîte, tu veux prouver qu’il n’y a plus de tension.',
    'Un VAT',
    'Un multimètre',
    'Un tournevis testeur',
    'Le VAT se teste avant et après, et ne se trompe pas de position. Lui seul prouve une absence de tension.'
  ],
  [
    'Tu veux savoir combien consomme un radiateur, sans couper le fil.',
    'Une pince ampèremétrique',
    'Un ohmmètre',
    'Un VAT',
    'La pince lit le champ autour d’un seul conducteur. Phase seule, jamais phase et neutre ensemble.'
  ],
  [
    'Un circuit neuf est câblé. L’isolant a-t-il souffert pendant le tirage ?',
    'Un mégohmmètre, sous 500 V',
    'Un ohmmètre ordinaire',
    'Une pince',
    'Un ohmmètre travaille avec quelques volts : il ne voit pas un isolant abîmé. L’essai se fait sous 500 V, hors tension.'
  ],
  [
    'Le différentiel de 30 mA coupe-t-il assez vite ?',
    'Un contrôleur d’installation, en test différentiel',
    'Le bouton T suffit',
    'Un voltmètre',
    'Le bouton T prouve que le mécanisme bouge. L’appareil, lui, mesure le courant et le temps de coupure.'
  ],
  [
    'Le conducteur de terre va-t-il bien du tableau à la prise ?',
    'Un ohmmètre, en continuité, hors tension',
    'Une pince',
    'Un mégohmmètre sous 500 V',
    'On cherche une valeur proche de zéro : c’est un test de continuité.'
  ],
  [
    'La prise de terre du jardin est-elle assez bonne ?',
    'Un mesureur de terre, barrette ouverte',
    'Un voltmètre entre terre et neutre',
    'Un VAT',
    'Il faut un appareil fait pour, et la barrette ouverte pour ne mesurer que ce piquet.'
  ],
  [
    'Le disjoncteur saute le soir, quand tout tourne. Tu soupçonnes une surcharge.',
    'Une pince, appareils en marche',
    'Un mégohmmètre',
    'Un testeur de continuité',
    'On compare le courant réel au calibre. Au-dessus, c’est une surcharge.'
  ],
  [
    'Le moteur triphasé tourne à l’envers après une réparation au tableau.',
    'Un indicateur d’ordre des phases',
    'Un ohmmètre',
    'Une pince',
    'Il affiche 1-2-3 ou 3-2-1. On échange deux phases, et on contrôle de nouveau.'
  ],
  [
    'La résistance du chauffe-eau est-elle coupée ?',
    'Un ohmmètre, circuit coupé',
    'Un voltmètre aux bornes, circuit coupé',
    'Une pince, circuit coupé',
    '230² divisé par la puissance donne la valeur attendue. OL : elle est coupée.'
  ],
  [
    'Il y a 230 V à la prise sans rien brancher, et l’appareil ne marche pas. Tu soupçonnes un mauvais contact.',
    'Un voltmètre, avec l’appareil en marche',
    'Un voltmètre, sans rien brancher',
    'Un VAT',
    'Un mauvais contact ne se voit qu’en charge : la tension s’effondre quand le courant passe.'
  ],
  [
    'Une petite fuite fait tomber le différentiel une fois par semaine.',
    'Une pince de fuite, autour de phase et neutre ensemble',
    'Une pince ordinaire sur la phase',
    'Un ohmmètre',
    'Phase et neutre s’annulent. Ce qui reste, ce sont les milliampères qui partent à la terre.'
  ],
  [
    'Un câble doit être quelque part derrière ce placo. Avant de percer ?',
    'Un détecteur de câbles et de métaux',
    'Un multimètre',
    'Frapper le mur',
    'Il ne remplace pas la règle des verticales, mais il évite de mauvaises surprises.'
  ],
  [
    'La prise RJ45 fonctionne, mais le débit est bas.',
    'Un testeur réseau',
    'Un ohmmètre sur une seule paire',
    'Un VAT',
    'Il contrôle les huit fils, leur ordre et les paires. Une seule paire en défaut, et le débit tombe.'
  ],
  [
    'Un disjoncteur te paraît très chaud, mais tu ne veux rien démonter tout de suite.',
    'Une caméra thermique, tableau en charge',
    'Le dos de la main sur la borne',
    'Un ohmmètre',
    'Elle montre la borne qui chauffe parmi les autres. On coupe ensuite pour resserrer.'
  ]
];
const EC_NEU = [
  [
    'Dans toute la maison, certaines lampes brillent trop fort, d’autres faiblissent. L’installation est en triphasé.',
    'Le neutre général est coupé ou desserré',
    'Une phase est coupée',
    'Les ampoules sont usées',
    'Sans neutre, chaque phase n’a plus ses 230 V : l’une monte, l’autre descend. Urgent : on coupe au disjoncteur général.'
  ],
  [
    'Entre phase et neutre : 0 V. Entre phase et terre : 230 V.',
    'Le neutre est coupé avant cette prise',
    'La phase est coupée',
    'La terre est mauvaise',
    'La phase est bien là, puisque la terre la voit. C’est le retour qui manque.'
  ],
  [
    'Interrupteur fermé, lampe éteinte. 230 V entre le fil bleu de la douille et la terre.',
    'Le neutre est coupé, la phase passe à travers la lampe',
    'C’est normal',
    'Le fil bleu est une terre',
    'Un neutre relié est à presque 0 V de la terre. Ici il est en l’air, et la phase le rejoint à travers l’ampoule. Ce fil bleu est dangereux.'
  ],
  [
    'Deux différentiels tombent ensemble quand tu allumes le couloir.',
    'Le neutre du couloir est repris sous l’autre rangée',
    'Les deux différentiels sont morts',
    'Une surcharge',
    'Le courant part par une rangée et revient par l’autre. Chacune voit une différence.'
  ],
  [
    'Une lampe avec son interrupteur sur le neutre. Lampe éteinte, que trouve-t-on dans la douille ?',
    '230 V par rapport à la terre',
    '0 V partout',
    '12 V',
    'La phase arrive toujours. On coupe la phase, jamais le neutre seul.'
  ],
  [
    'On remplace un disjoncteur unipolaire. Le client demande pourquoi le neuf coupe deux fils.',
    'Pour isoler aussi le neutre',
    'Pour consommer moins',
    'Pour aller plus vite',
    'En coupant phase et neutre, on peut travailler sans surprise venue d’un autre circuit.'
  ],
  [
    'En ouvrant un neutre dans une vieille boîte, tu vois une petite étincelle. Le circuit est pourtant coupé.',
    'Ce neutre sert aussi à un autre circuit',
    'Le disjoncteur est lent',
    'C’est de l’électricité statique',
    'Neutre commun à deux circuits : le courant de l’autre y passe. On referme, on coupe tout, et on sépare les neutres.'
  ],
  [
    'Entre neutre et terre, tu lis 2 V quand le four chauffe, 0 V sinon.',
    'Normal : c’est la chute de tension du neutre',
    'Le neutre est coupé',
    'La terre est à refaire',
    'Un fil qui porte 15 A perd un peu de tension. Quelques volts en charge, c’est attendu.'
  ],
  [
    'Au tableau, un fil bleu est raccordé sur la sortie phase d’un disjoncteur.',
    'À reprendre : le bleu est réservé au neutre',
    'C’est une question de goût',
    'Il suffit de mettre du ruban noir',
    'Quand un neutre existe, le bleu lui est réservé. Le suivant qui ouvrira la boîte y croira.'
  ],
  [
    'Un différentiel neuf tombe dès qu’on branche un appareil, n’importe lequel, même neuf.',
    'Le neutre et la terre se touchent quelque part en aval',
    'Tous les appareils sont en défaut',
    'Le différentiel est trop puissant',
    'Une partie du courant de retour prend la terre. Sans appareil, pas de courant, donc rien ne se voit.'
  ]
];
const EC_MOT = [
  [
    'Il ronfle fort et ne démarre pas.',
    'Couper tout de suite, et contrôler les trois phases',
    'Le lancer à la main',
    'Régler le relais plus haut',
    'Il manque sans doute une phase, ou la machine est bloquée. En quelques minutes, il grille.'
  ],
  [
    'Le relais thermique déclenche après dix minutes de travail.',
    'Mesurer le courant à la pince et le comparer à la plaque',
    'Augmenter le réglage',
    'Remplacer le contacteur',
    'Si le courant dépasse la plaque, la machine force. S’il est normal, le relais est mal réglé ou fatigué.'
  ],
  [
    'Le contacteur colle, mais le moteur ne tourne pas.',
    'Mesurer la tension à la sortie du contacteur, puis du relais',
    'Changer la bobine',
    'Changer le bouton marche',
    'Il colle : la commande est bonne. On cherche dans la puissance : fusible, contact, relais, câble.'
  ],
  [
    'On appuie sur marche, rien ne colle, aucun bruit.',
    'Suivre la tension dans la commande, contact après contact',
    'Changer le moteur',
    'Inverser deux phases',
    'Le contacteur ne reçoit rien. Fusible de commande, arrêt d’urgence, 95-96, S0, S1 : un de ces contacts est ouvert.'
  ],
  [
    'La machine tourne tant qu’on appuie, et s’arrête quand on relâche.',
    'Le contact d’auto-maintien 13-14 ou son fil',
    'Le bouton arrêt',
    'Le relais thermique',
    'La bobine marche, l’arrêt aussi. Il ne manque que le chemin parallèle au bouton.'
  ],
  [
    'Le contacteur bourdonne et vibre.',
    'Saleté sur l’armature, ou tension de bobine trop basse',
    'Moteur trop puissant',
    'Phases dans le désordre',
    'Il ne se ferme pas complètement. Il chauffe, et ses contacts s’abîment.'
  ],
  [
    'Il tourne à l’envers après le changement du câble.',
    'Échanger deux phases',
    'Échanger les trois',
    'Passer en triangle',
    'Deux phases échangées inversent le champ. En décaler trois ne change rien.'
  ],
  [
    'Mégohmmètre entre U1 et la carcasse : 0,02 MΩ.',
    'Isolement détruit : moteur à remplacer ou à rebobiner',
    'Valeur normale',
    'Il faut resserrer les barrettes',
    'Il faut au moins 0,5 MΩ sous 500 V, et un moteur sain en donne beaucoup plus.'
  ],
  [
    'Entre U1 et U2 : 8 Ω. V1 et V2 : 8 Ω. W1 et W2 : OL.',
    'Un enroulement est coupé',
    'Tout va bien',
    'Le couplage est mauvais',
    'Les trois enroulements doivent être identiques. Celui-ci ne conduit plus.'
  ],
  [
    'Plaque : 230/400 V, 6,1/3,5 A. Couplé en étoile sur 400 V. Quel réglage pour le relais ?',
    '3,5 A',
    '6,1 A',
    '9,6 A',
    'En 400 V, on prend le courant qui va avec 400 V.'
  ],
  [
    'Après une coupure de courant, la machine est repartie toute seule.',
    'Danger : la commande doit être à auto-maintien',
    'C’est pratique',
    'Le relais thermique est en cause',
    'Un interrupteur maintenu relance la machine. Avec un auto-maintien, il faut un nouvel appui sur marche.'
  ],
  [
    'Un fusible aM a fondu sur une phase. Que fais-tu ?',
    'Chercher la cause, puis changer les trois',
    'Remplacer celui-là par un plus gros',
    'Mettre du fil de cuivre',
    'Les deux autres ont souffert aussi. Et un court-circuit ne disparaît pas tout seul.'
  ]
];
const EC_CHA = [
  [
    'Pas d’eau chaude. Le disjoncteur du ballon est levé, le contacteur ne colle pas la nuit.',
    'Chercher dans la commande : 2 A, contact du compteur, bobine',
    'Changer la résistance',
    'Vider le ballon',
    'S’il ne colle pas, la puissance n’y est pour rien.'
  ],
  [
    'En marche forcée, l’eau chauffe très bien.',
    'Résistance et thermostat sont bons, la commande est en cause',
    'La résistance est morte',
    'Le ballon est entartré',
    'La marche forcée ferme les contacts à la main : tout ce qui est après fonctionne.'
  ],
  [
    'L’eau est tiède et il n’y en a plus après deux douches.',
    'Résistance entartrée, ou thermostat réglé trop bas',
    'Fuite à la terre',
    'Neutre coupé',
    'Le calcaire isole la résistance. Elle chauffe, mais l’eau en profite mal.'
  ],
  [
    'Le différentiel saute quand le ballon se met à chauffer.',
    'Isolement de la résistance percé',
    'Surcharge du circuit',
    'Thermostat trop chaud',
    'L’eau touche le fil chauffant. On le prouve au mégohmmètre, résistance débranchée.'
  ],
  [
    'Le bouton de sécurité du thermostat est sorti.',
    'L’eau a trop chauffé : trouver pourquoi avant de réarmer',
    'Le réarmer et partir',
    'Le ponter',
    'La sécurité a coupé. Thermostat bloqué fermé ou entartrage : si on réarme sans chercher, ça recommence.'
  ],
  [
    'Ballon de 2 200 W. Tu lis 24 Ω à la résistance.',
    'Elle est bonne',
    'Elle est coupée',
    'Elle est en court-circuit',
    '230² ÷ 2 200 = 24 Ω.'
  ],
  [
    'Tu as remplacé la résistance. Quand remettre le courant ?',
    'Quand l’eau coule sans air à un robinet chaud',
    'Tout de suite',
    'Au bout de cinq minutes',
    'Le ballon doit être plein. À sec, une résistance neuve grille en quelques secondes.'
  ],
  [
    'Deux foyers sur quatre sont froids sur la plaque.',
    'Un fil d’alimentation ou un pont du bornier est desserré',
    'Le disjoncteur est trop gros',
    'Le différentiel est du mauvais type',
    'Beaucoup de plaques séparent leurs foyers en deux groupes. Un groupe sans alimentation : on regarde le bornier.'
  ],
  [
    'Le bornier de la plaque est brun et sent le plastique.',
    'Connexion desserrée : refaire à neuf, au bon couple',
    'Nettoyer et remettre en service',
    'Augmenter le disjoncteur',
    'Un mauvais contact sous 30 A chauffe énormément. Les pièces brûlées ne se réutilisent pas.'
  ],
  [
    'Le 32 A de la plaque tombe après vingt minutes, tous feux au maximum. À la pince : 31 A.',
    'Sous le calibre : disjoncteur fatigué, ou borne qui chauffe',
    'C’est un court-circuit',
    'La plaque fuit à la terre',
    'Le courant est normal. On vérifie le serrage, puis on remplace le disjoncteur.'
  ],
  [
    'Le contacteur jour-nuit est resté sur I. Le client se plaint de quoi ?',
    'D’une facture plus lourde',
    'De l’eau froide',
    'D’un disjoncteur qui saute',
    'En position I, le ballon chauffe jour et nuit. On le remet sur Auto.'
  ],
  [
    'Le four fait tomber le différentiel, mais seulement après dix minutes.',
    'Une résistance du four fuit une fois chaude',
    'Le disjoncteur est trop faible',
    'Le neutre est coupé',
    'L’isolant laisse passer quand il chauffe. On mesure l’isolement juste après l’arrêt.'
  ]
];
const EC_CLI = [
  [
    '« C’est grave ? » demande la cliente. Une borne avait brûlé derrière une prise.',
    '« La borne était desserrée, elle chauffait. Je l’ai refaite, et j’ai vérifié les autres du circuit. »',
    '« Un arc série sur conducteur mal serti. »',
    '« Non, rien du tout. »',
    'Des mots simples, ce qui s’est passé, ce que tu as fait.'
  ],
  [
    'Tu n’as pas trouvé la panne, elle est revenue toute seule.',
    '« Je n’ai pas reproduit le défaut. Notez l’heure et ce qui tourne quand ça recommence. »',
    '« C’est réparé. »',
    '« Vous avez dû vous tromper. »',
    'On ne dit jamais réparé sans preuve. Et le client devient tes yeux.'
  ],
  [
    'Le client veut remettre un 32 A sur ses prises « pour que ça tienne ».',
    '« Le fil du mur chaufferait avant que ça coupe. On va plutôt créer un deuxième circuit. »',
    '« D’accord, c’est vous qui voyez. »',
    '« C’est interdit, point. »',
    'On refuse, on explique le danger, on propose une solution.'
  ],
  [
    'Quelle ligne écris-tu dans le compte rendu ?',
    '« Isolement mesuré : 0,08 MΩ avant, 210 MΩ après remplacement du câble. »',
    '« Problème réglé. »',
    '« Câble pas terrible, changé. »',
    'Une valeur avant, une valeur après : la preuve de ton travail.'
  ],
  [
    'Tu découvres une prise sans terre dans la cuisine, sans rapport avec la panne.',
    'Le signaler par écrit, avec un devis',
    'Ne rien dire, ce n’est pas la demande',
    'La débrancher sans prévenir',
    'Tu as un devoir de conseil. Par écrit, il te protège aussi.'
  ],
  [
    'La cliente touche le frigo et sent un picotement. Elle est au téléphone.',
    '« Ne touchez plus à rien, coupez le disjoncteur général, j’arrive. »',
    '« Débranchez-le vous-même. »',
    '« Mettez des chaussures. »',
    'On met d’abord la personne à l’abri. Le diagnostic vient après.'
  ],
  [
    'Le client te demande de « juste remettre en route », sans payer la recherche.',
    '« Si je relance sans chercher, ça peut brûler cette nuit. Voici ce que je propose. »',
    '« D’accord. »',
    '« Au revoir. »',
    'Remettre sous tension un défaut connu, c’est ta responsabilité.'
  ],
  [
    'Fin d’intervention. Que montres-tu au client ?',
    'Le bouton T du différentiel, et comment l’essayer',
    'Comment démonter une prise',
    'Rien, il n’y connaît rien',
    'Un essai régulier du bouton T : un geste simple, qui sauve.'
  ],
  [
    'Il te demande combien va coûter le dépannage, avant que tu viennes.',
    '« Le déplacement et le diagnostic coûtent tant. Ensuite, un devis avant de réparer. »',
    '« On verra sur place. »',
    '« Pas cher. »',
    'Le prix du déplacement et du diagnostic s’annonce avant. Le devis est dû en dépannage.'
  ],
  [
    'Le client a « un peu regardé » avant toi. Comment lui demander ?',
    '« Montrez-moi ce que vous avez touché, ça va nous faire gagner du temps. »',
    '« Qui a fait n’importe quoi ? »',
    'Ne pas demander',
    'Sans reproche, il dira tout. Et c’est souvent là que se cache la panne.'
  ]
];
/** Chasser une fuite : on ouvre la ligne boîte après boîte, et le mégohmmètre dit de quel côté elle se trouve. */
function ecFuite(h, fini) {
  const N = 8,
    k = ri(1, N),
    bon = pick([180, 240, 320, 410]),
    mau = pick(['0,03', '0,08', '0,12']);
  let a = 1,
    b = N,
    n = 0;
  const ideal = 3,
    dess = msg => {
      h.innerHTML = `<h3 class="ec-q">Le circuit fuit : ${mau} MΩ. Huit tronçons, un seul est abîmé.</h3>
 <p class="muted">Circuit consigné, appareils débranchés. Touche une boîte : tu sépares la ligne en deux et tu mesures côté tableau.</p>
 <div class="ec-tr">${Array.from({ length: N }, (_, i) => `<span class="${i + 1 < a || i + 1 > b ? 'ok' : ''}"><i></i>${i + 1}</span>${i < N - 1 ? `<button data-b="${i + 1}" aria-label="Boîte entre les tronçons ${i + 1} et ${i + 2}"${i + 1 < a || i + 1 >= b ? ' disabled' : ''}></button>` : ''}`).join('')}</div>
 ${msg || ''}<p class="ec-tx">${n} mesure${n > 1 ? 's' : ''}. ${b - a + 1 > 1 ? `Encore ${b - a + 1} tronçons suspects.` : ''}</p>`;
      h.querySelectorAll('[data-b]').forEach(
        z =>
          (z.onclick = () => {
            const m = +z.dataset.b,
              ici = k <= m;
            n++;
            fxSound('tick');
            if (ici) b = m;
            else a = m + 1;
            const t = `<div class="ec-lcd"><small>Tronçons 1 à ${m}, 500 V</small><div><b>${ici ? mau : bon}</b><i>MΩ</i></div></div>`;
            dess(t);
            if (a === b)
              fini(
                n <= ideal,
                n <= ideal
                  ? `Tronçon ${k}, en ${n} mesure${n > 1 ? 's' : ''}. En coupant par la moitié, huit tronçons se règlent en trois mesures.`
                  : `Tronçon ${k}, mais en ${n} mesures. En coupant chaque fois au milieu, trois suffisent.`
              );
          })
      );
    };
  dess();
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
  },
  {
    id: 'appareil',
    n: 'Quel appareil sortir ?',
    d: 'chaque question a son instrument',
    i: 'meter',
    an: ['mesurer', 'vat', 'isolement'],
    cours: [
      [
        'Une question, un appareil',
        () =>
          ecMot([
            ['shield', '#c2352b', 'Y a-t-il du danger ?', 'le VAT, testé avant et après'],
            ['bolt', '#0f6ea8', 'Combien ça tire ?', 'la pince, autour d’un seul fil'],
            ['meter', '#b87400', 'Est-ce que ça passe ?', 'l’ohmmètre, hors tension'],
            ['lock', '#7a3fb0', 'L’isolant est-il sain ?', 'le mégohmmètre, sous 500 V']
          ]),
        'Avant de sortir un appareil, dis la question à voix haute. L’appareil vient tout seul.'
      ]
    ],
    ex: ecSitu('app', EC_APP, 'Que sors-tu de la caisse ?')
  },
  {
    id: 'fuite',
    n: 'Chasser une fuite',
    d: 'trois mesures au mégohmmètre, huit tronçons',
    i: 'drop',
    an: ['isolement', 'fuite', 'moitie'],
    cours: [
      [
        'On ouvre, on mesure d’un côté',
        () =>
          ecMot([
            ['lock', '#c2352b', 'Consigne et débranche', 'aucun appareil sur la ligne'],
            ['scis', '#0f6ea8', 'Ouvre une boîte au milieu', 'la ligne est coupée en deux'],
            ['meter', '#2f7d46', 'Mesure côté tableau', 'bon ? la fuite est de l’autre côté']
          ]),
        'Comme pour une coupure, on élimine la moitié à chaque fois. Seul l’appareil change : 0,5 MΩ au moins, sous 500 V.'
      ]
    ],
    ex: ecFuite
  },
  {
    id: 'neutre',
    n: 'Les tours du neutre',
    d: 'coupé, partagé, inversé : il trompe tout le monde',
    i: 'zin',
    an: ['neutre', 'neutrecoupe', 'deuxdiff'],
    cours: [
      [
        'Un neutre n’est inoffensif que s’il est relié',
        () =>
          ecMot([
            ['okc', '#2f7d46', 'Neutre relié', 'presque 0 V avec la terre'],
            ['bolt', '#c2352b', 'Neutre coupé', 'la phase revient à travers l’appareil'],
            ['shield', '#b87400', 'Neutre partagé', 'les différentiels tombent sans fuite']
          ]),
        'C’est le fil le plus sous-estimé. On le mesure, on le coupe avec la phase, et on ne le mélange jamais.'
      ]
    ],
    ex: ecSitu('neu', EC_NEU, 'Ta conclusion ?')
  },
  {
    id: 'moteur',
    n: 'Le moteur qui refuse',
    d: 'commande ou puissance ?',
    i: 'motor',
    an: ['contacteur', 'thermique', 'etoiletri'],
    cours: [
      [
        'Le contacteur te répond',
        () =>
          ecMot([
            ['okc', '#2f7d46', 'Il colle', 'la commande est bonne, cherche la puissance'],
            ['x', '#c2352b', 'Il ne colle pas', 'cherche la commande, contact après contact']
          ]),
        'Une seule question coupe le problème en deux. Écoute le « clac » avant de sortir le multimètre.'
      ]
    ],
    ex: ecSitu('mot', EC_MOT, 'Que fais-tu, ou que conclus-tu ?')
  },
  {
    id: 'chaud',
    n: 'Eau chaude et cuisson',
    d: 'les gros appareils et leurs pannes préférées',
    i: 'flame',
    an: ['ballon', 'journuit', 'plaque'],
    cours: [
      [
        'Le ballon en trois étages',
        () =>
          ecMot([
            ['clock', '#0f6ea8', 'La commande', 'compteur, disjoncteur 2 A, bobine'],
            ['bolt', '#b87400', 'La puissance', 'disjoncteur 20 A, contacts'],
            ['flame', '#c2352b', 'Le ballon', 'thermostat, sécurité, résistance']
          ]),
        'La marche forcée est ton meilleur outil : si l’eau chauffe, les deux derniers étages sont bons.'
      ]
    ],
    ex: ecSitu('cha', EC_CHA, 'Ton diagnostic ?')
  },
  {
    id: 'client',
    n: 'Expliquer au client',
    d: 'des mots simples, des preuves, un écrit',
    i: 'user',
    an: ['sixetapes'],
    cours: [
      [
        'Trois phrases suffisent',
        () =>
          ecMot([
            ['search', '#0f6ea8', 'Ce que j’ai trouvé', 'une borne desserrée, brûlée'],
            ['wrench', '#2f7d46', 'Ce que j’ai fait', 'refaite, et mesurée'],
            ['eye', '#b87400', 'Ce qu’il faut surveiller', 'ou prévoir, avec un devis']
          ]),
        'Un client qui a compris rappelle le même électricien. Et une mesure écrite vaut mieux qu’une promesse.'
      ]
    ],
    ex: ecSitu('cli', EC_CLI, 'Que dis-tu, ou que fais-tu ?')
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
      `<h2 class="ec-n">${t}</h2>${v()}<p class="ec-tx">${x}</p>${p === l.cours.length - 1 ? anRow(ANIMS.filter(a => l.an.includes(a.id))) + flRow(FILM_ECOLE[l.id]) : ''}<button class="btn y rn-go" id="sui">${p === l.cours.length - 1 ? 'À toi' : 'Suite'}</button>`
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
    paNote(ok / EC_NB);
    prNote({ appareil: 'mes', mesure: 'mes', fuite: 'mes', client: 'cli' }[l.id] || 'dep', ok / EC_NB, 0.7);
    save();
    cadre(
      100,
      `<div class="ec-fin"><div class="dx-st">${starsH(et)}</div><h2>${et === 3 ? 'Sans faute' : et ? 'Leçon réussie' : 'À refaire'}</h2><p>${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} sur ${EC_NB}.</p>${
        et && nx
          ? `<button class="btn y rn-go pa-nx" id="sui">Leçon suivante : ${nx.n.toLowerCase()}</button>`
          : et
            ? `<button class="btn y rn-go pa-nx" id="sui">Chez un client, avec le chef</button>`
            : ''
      }<button class="btn${et ? '' : ' y rn-go'}" id="re">Refaire cette leçon</button><button class="btn pa-nx" id="fi">Toutes les leçons</button></div>`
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
