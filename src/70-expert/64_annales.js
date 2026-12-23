/**
 * Annales d'entraînement : 100 sujets numérotés
 *
 * 40 sujets EP1, 30 sujets EP2, 30 sujets EP3. Les premiers sont rédigés à la main (66_epreuves.js), les suivants
 * sont composés par tirage reproductible : le sujet n° 17 est toujours le même, pour pouvoir le refaire et comparer.
 * Un sujet = un lieu + des montages + un matériel + des circuits + des questions cohérents entre eux.
 */

const AN_N = { ep1: 40, ep2: 30, ep3: 30 };
/** Tirage reproductible (mulberry32). */
function anR(seed) {
  let a = seed >>> 0;
  const r = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.p = L => L[Math.floor(r() * L.length)];
  r.i = (x, y) => x + Math.floor(r() * (y - x + 1));
  r.s = (L, n = L.length) => {
    const A = L.slice();
    for (let i = A.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [A[i], A[j]] = [A[j], A[i]];
    }
    return A.slice(0, n);
  };
  return r;
}

// ---------- matériel propre à chaque montage ----------
const AN_MAT = {
  sa: ['1 interrupteur simple', '1 boîte et 1 socle DCL'],
  da: ['1 interrupteur double', '2 socles DCL'],
  vv: ['2 mécanismes va-et-vient', '1 boîte et 1 socle DCL'],
  perm: ['2 mécanismes va-et-vient', '1 permutateur', '1 boîte et 1 socle DCL'],
  sav: ['1 interrupteur à voyant de localisation', '1 boîte et 1 socle DCL'],
  sa2: ['1 interrupteur simple', '2 socles DCL', 'Bornes de connexion automatiques'],
  tl: ['1 télérupteur modulaire', '2 boutons-poussoirs', '1 boîte et 1 socle DCL'],
  tl3: ['1 télérupteur modulaire', '3 boutons-poussoirs', '2 socles DCL'],
  minu: ['1 minuterie modulaire', '3 boutons-poussoirs', '1 luminaire de circulation'],
  det: ['1 détecteur de mouvement', '1 interrupteur simple', '1 luminaire de circulation'],
  repiq: ['3 prises 2P+T 16 A'],
  etoile: ['3 prises 2P+T 16 A', 'Bornes de connexion automatiques', '1 boîte de dérivation'],
  pc: ['1 interrupteur simple', '1 prise 2P+T 16 A commandée'],
  volet: ['1 inverseur de volet roulant', '1 moteur de volet tubulaire'],
  vmc: ['1 commutateur de VMC', '1 disjoncteur 2 A'],
  ce: ['1 contacteur jour-nuit', '1 disjoncteur 2 A', '1 sortie de câble 20 A'],
  prenf: ['1 prise renforcée pour véhicule', '1 différentiel 30 mA type A'],
  auto: [
    '1 contacteur et son bloc auxiliaire',
    '1 bouton Marche et 1 bouton Arrêt',
    '1 relais thermique',
    '1 voyant de signalisation'
  ],
  deuxpostes: [
    '1 contacteur et son bloc auxiliaire',
    '2 boîtes à boutons Marche/Arrêt',
    '1 relais thermique',
    '1 voyant de signalisation'
  ],
  sig: [
    '1 contacteur et son bloc auxiliaire',
    '1 bouton Marche et 1 bouton Arrêt',
    '1 relais thermique',
    'Voyants vert et rouge'
  ],
  inv: ['2 contacteurs et leurs auxiliaires', '1 boîte à 3 boutons', '1 relais thermique'],
  dd3p: ['1 sectionneur avec cartouches aM', '1 contacteur et son bloc auxiliaire', '1 relais thermique'],
  dd3c: [
    '1 sectionneur avec cartouches aM',
    '1 contacteur et son bloc auxiliaire',
    '1 relais thermique',
    '1 bouton Marche et 1 bouton Arrêt'
  ],
  inv3: ['1 sectionneur avec cartouches aM', '2 contacteurs et leurs auxiliaires', '1 relais thermique'],
  etoile3: ['Barrettes de couplage', 'Cosses et câble moteur'],
  triangle3: ['Barrettes de couplage', 'Cosses et câble moteur']
};
const AN_COM = {
  hab: ['Conducteurs H07V-U', 'Gaine ICTA et boîtes d’encastrement'],
  app: ['Conducteurs H07V-U', 'Tubes IRL, attaches et boîtes étanches'],
  ind: ['Conducteurs H07V-K et embouts', 'Bornes, repères et goulotte de câblage']
};

// ---------- lieux de l'EP1 : [nom, contexte, année, type de matériel, montages possibles, circuits possibles] ----------
const C_HAB = r => [
    [`Éclairage (${r.i(4, 8)} points)`, '1,5', '16'],
    [`Prises séjour (${r.i(9, 12)} prises)`, '2,5', '20'],
    [`Prises chambres (${r.i(5, 8)} prises, câblées en 1,5 mm²)`, '1,5', '16'],
    ['Prises du plan de travail', '2,5', '20'],
    ['Plaque de cuisson monophasée', '6', '32'],
    ['VMC', '1,5', '2'],
    ['Chauffe-eau', '2,5', '20'],
    ['Volets roulants', '1,5', '16'],
    ['Lave-linge', '2,5', '20'],
    ['Lave-vaisselle', '2,5', '20'],
    ['Four', '2,5', '20'],
    ['Sèche-linge', '2,5', '20'],
    [`Radiateurs (${r.p(['4 000', '4 250', '4 500'])} W)`, '2,5', '20']
  ],
  C_PRO = r => [
    [`Éclairage LED (${r.i(4, 8)} points)`, '1,5', '16'],
    [`Prises de travail (${r.i(9, 12)} prises)`, '2,5', '20'],
    [`Prises de service (${r.i(3, 8)} prises, câblées en 1,5 mm²)`, '1,5', '16'],
    ['Prise triphasée 32 A', '6', '32'],
    ['Chauffe-eau', '2,5', '20'],
    ['Rideau motorisé 230 V', '1,5', '16'],
    [`Radiateurs (${r.p(['4 000', '4 500'])} W)`, '2,5', '20'],
    ['Borne 7,4 kW (notice : 10 mm², 40 A)', '10', '40']
  ];
const AN_L1 = [
  [
    'Maison individuelle',
    'Une maison neuve de 95 m² de plain-pied. Tu équipes la cellule qui représente l’entrée, le couloir et la buanderie.',
    2026,
    'hab',
    ['sa', 'tl', 'ce', 'vv', 'volet', 'da'],
    C_HAB
  ],
  [
    'Appartement T3',
    'Rénovation d’un T3 vide au 3e étage, avec ascenseur en panne. Pose encastrée en cloison.',
    1968,
    'hab',
    ['vv', 'repiq', 'da', 'vmc', 'sav', 'perm'],
    C_HAB
  ],
  [
    'Combles aménagés',
    'Un couple transforme ses combles en deux chambres. Isolation en cours, passage par l’escalier unique de la famille.',
    1983,
    'hab',
    ['vv', 'pc', 'volet', 'sav', 'etoile'],
    C_HAB
  ],
  [
    'Garage et carport',
    'Extension de garage en parpaings, pose apparente. Le client roule en électrique.',
    2015,
    'app',
    ['prenf', 'det', 'sa2', 'repiq'],
    C_PRO
  ],
  [
    'Entrepôt : porte motorisée',
    'Porte d’entrepôt commandée depuis deux boîtes à boutons, une dedans et une au quai. Alimentation 3 × 400 V + N.',
    2004,
    'ind',
    ['deuxpostes', 'inv', 'inv3', 'sig'],
    C_PRO
  ],
  [
    'Atelier de mécanique',
    'Départ moteur d’un compresseur et éclairage. Alimentation 3 × 400 V + N, sol gras.',
    1996,
    'ind',
    ['auto', 'dd3p', 'dd3c', 'etoile3', 'sig'],
    C_PRO
  ],
  [
    'Station de lavage',
    'Pompe triphasée et local technique humide. Matériel étanche, commande en 24 V sur le site réel.',
    2010,
    'ind',
    ['dd3c', 'triangle3', 'auto', 'deuxpostes'],
    C_PRO
  ],
  [
    'Hall d’immeuble',
    'Rénovation du hall et de l’escalier d’une résidence habitée. Pose apparente.',
    1979,
    'app',
    ['minu', 'tl3', 'det', 'sa2'],
    C_PRO
  ],
  [
    'Petit commerce',
    'Une fleuriste ouvre dans huit jours. Boutique, réserve et vitrine.',
    1990,
    'app',
    ['da', 'repiq', 'volet', 'det', 'tl'],
    C_PRO
  ],
  [
    'Gîte rural',
    'Ancienne grange transformée en gîte de 4 couchages, chauffe-eau en heures creuses.',
    1948,
    'hab',
    ['ce', 'perm', 'tl', 'vmc', 'etoile'],
    C_HAB
  ],
  [
    'École : salle d’arts',
    'Travaux pendant les vacances scolaires. Réception prévue la veille de la rentrée.',
    1986,
    'app',
    ['tl3', 'da', 'etoile', 'volet'],
    C_PRO
  ],
  [
    'Scierie',
    'Convoyeur à deux sens de marche. Poussières, bruit, circulation de chariots.',
    2001,
    'ind',
    ['inv', 'inv3', 'dd3p', 'sig'],
    C_PRO
  ],
  [
    'Studio pour senior',
    'Adaptation d’un logement : commandes accessibles et chemin lumineux la nuit.',
    1999,
    'hab',
    ['perm', 'det', 'tl', 'volet', 'sav'],
    C_HAB
  ]
];
/** Questions de dossier de l'EP1, dépendantes du sujet. */
const AN_Q1 = {
  plan(r) {
    const e = r.p([50, 100]),
      c = r.i(32, 118) / 10;
    return num(
      `Sur le plan au 1/${e}, un mur mesure ${fr(c)} cm. Longueur réelle ?`,
      rd((c * e) / 100, 2),
      'm',
      0.01,
      `${fr(c)} × ${e} = ${fr(c * e, 0)} cm = ${fr((c * e) / 100)} m.`
    );
  },
  cable(r) {
    const a = r.i(12, 40) / 2,
      b = r.i(8, 30) / 2,
      m = r.p([10, 15, 20]),
      t = (a + b) * (1 + m / 100);
    return num(
      `Deux lignes de ${fr(a)} m et ${fr(b)} m, avec ${m} % de marge. Longueur de câble à sortir du stock ?`,
      rd(t, 2),
      'm',
      0.01,
      `(${fr(a)} + ${fr(b)}) × ${fr(1 + m / 100)} = ${fr(t)} m.`
    );
  },
  chute(r) {
    const L = r.i(12, 45),
      I = r.p([10, 16, 20]),
      S = r.p([1.5, 2.5]),
      d = (2 * 0.023 * L * I) / S;
    return num(
      `Circuit monophasé de ${L} m en ${fr(S)} mm² cuivre, ${I} A. Chute de tension (ρ = 0,023) ?`,
      rd(d, 2),
      'V',
      0.03,
      `ΔU = 2 × 0,023 × ${L} × ${I} / ${fr(S)} = ${fr(d)} V, soit ${fr((d / 230) * 100)} %.`
    );
  },
  courant(r) {
    const P = r.p([1840, 2300, 3450, 3680, 4140, 4600]);
    return num(
      `Un appareil de ${P} W est prévu en 230 V (cos φ = 1). Courant absorbé ?`,
      rd(P / 230, 2),
      'A',
      0.01,
      `I = P / U = ${P} / 230 = ${fr(P / 230)} A.`
    );
  },
  annee(r, L) {
    return L[2] < 1997
      ? q(
          `Le bâtiment date de ${L[2]}. Que demandes-tu avant de percer ?`,
          [
            'Le repérage amiante avant travaux',
            'Le diagnostic de performance énergétique',
            'Le carnet d’entretien du bâtiment',
            'Le visa du Consuel de l’époque'
          ],
          'Permis antérieur au 1er juillet 1997 : le donneur d’ordre doit fournir le repérage amiante.'
        )
      : q(
          `Le bâtiment date de ${L[2]}. Quel contrôle fais-tu tout de même avant de percer ?`,
          [
            'Chercher les câbles et tuyaux dans la paroi',
            'Demander un diagnostic plomb à la mairie',
            'Mesurer la prise de terre du voisin',
            'Attendre la visite du Consuel'
          ],
          'Un détecteur et le plan des réseaux évitent de percer un câble ou une canalisation.'
        );
  },
  plaque(r) {
    const M = r.p([
      ['1,5 kW', '5,9/3,4', '3,4'],
      ['2,2 kW', '8,3/4,8', '4,8'],
      ['3 kW', '11/6,4', '6,4'],
      ['4 kW', '14,2/8,2', '8,2']
    ]);
    const d = M[1].split('/')[0];
    return q(
      `Plaque : ${M[0]}, 230/400 V, ${M[1]} A. Réseau 3 × 400 V. Couplage et réglage du thermique ?`,
      [`Étoile, ${M[2]} A`, `Triangle, ${d} A`, `Étoile, ${d} A`, `Triangle, ${M[2]} A`],
      `Un enroulement supporte 230 V : étoile sur un réseau 400 V, et on règle au courant correspondant, ${M[2]} A.`
    );
  }
};
/** Compose une série sans doublon à partir de domaines de la banque d'expert. */
const anX = (r, doms, n) =>
  r
    .s(
      XPB.filter(d => doms.includes(d.id)).flatMap(d => d.ex.filter(e => ['qcm', 'num', 'vf'].includes(e.k))),
      n
    )
    .map(({ id, ...e }) => e);

function an1(n) {
  const r = anR(1000 + n * 7919),
    L = AN_L1[(n - 1) % AN_L1.length],
    ind = L[3] === 'ind',
    v = Math.floor((n - 1) / AN_L1.length), // passage n° v dans ce lieu : d'autres montages
    W = anR(500 + ((n - 1) % AN_L1.length)).s(L[4]),
    wire = Array.from({ length: n % 3 === 0 && !ind ? 3 : 2 }, (_, i) => W[(v + i) % W.length]),
    need = [...new Set([...AN_COM[L[3]], ...wire.flatMap(w => AN_MAT[w])])],
    // leurres : matériel d'autres montages, jamais un quasi-doublon du nécessaire
    key = s => s.replace(/^\d+ /, '').split(' ')[0].toLowerCase().replace(/s$/, ''),
    has = new Set(need.map(key)),
    seen = new Set(),
    bad = r
      .s([...new Set(Object.values(AN_MAT).flat())])
      .filter(m => {
        const k = key(m);
        if (has.has(k) || seen.has(k) || ['borne', 'boîte'].includes(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, 4);
  const Q = AN_Q1,
    f = ind ? ['plaque', 'cable'] : r.s(['plan', 'cable', 'chute', 'courant'], 2);
  return {
    n: L[0],
    ctx: L[1] + (ind ? '' : ' Alimentation monophasée 230 V, schéma TT.'),
    sub: wire.map(w => CIRCUITS[w].t).join(' · '),
    wire,
    circ: r.s(L[5](r), 6),
    mat: [...need.map(m => [m, 1]), ...bad.map(m => [m, 0])],
    ex: [Q.annee(r, L), ...f.map(k => Q[k](r, L)), ...anX(r, ind ? ['mot', 'hab'] : ['cab', 'log', 'hab'], 3)]
  };
}

// ---------- EP2 : appareils à régler. Chacun donne sa notice et deux questions ----------
const AN_REG = {
  horloge(r) {
    const a = r.i(6, 9),
      b = r.i(17, 22),
      j = r.p([5, 6, 7]);
    return [
      'Horloge',
      `marche de ${a} h à ${b} h, ${j} jours sur 7. Réserve de marche 100 h.`,
      [
        num(
          `Horloge de ${a} h à ${b} h, ${j} jours sur 7. Durée de marche par semaine ?`,
          (b - a) * j,
          'h',
          0,
          `(${b} − ${a}) × ${j} = ${(b - a) * j} h.`
        ),
        q(
          'À quoi sert la réserve de marche d’une horloge ?',
          [
            'À garder l’heure et le programme pendant une coupure',
            'À prolonger l’allumage après la fin du programme',
            'À alimenter les lampes pendant une coupure',
            'À décaler le programme en été'
          ],
          'Sans elle, chaque coupure dérègle l’installation.'
        )
      ]
    ];
  },
  detecteur(r) {
    const t = r.p([1, 2, 3, 5]);
    return [
      'Détecteur de présence',
      `LUX de 5 à 2 000 lux ; TIME de 5 s à 10 min ; portée de 2 à 8 m. Demande : ${t} min d’éclairage, uniquement quand il fait sombre.`,
      [
        q(
          'La lumière doit rester éteinte en plein jour. Tu agis sur :',
          [
            'LUX, en baissant le seuil',
            'LUX, en le mettant au maximum',
            'TIME, en le mettant au minimum',
            'La portée, en la réduisant'
          ],
          'Avec un seuil bas, il ne commande l’éclairage que s’il fait sombre.'
        ),
        num(
          `Durée demandée : ${t} min. Combien de secondes à programmer ?`,
          t * 60,
          's',
          0,
          `${t} × 60 = ${t * 60} s.`
        )
      ]
    ];
  },
  thermique(r) {
    const M = r.p([
      ['5,9/3,4', '3,4', '5,9', '2,5 à 4 A', '4 à 6 A'],
      ['8,3/4,8', '4,8', '8,3', '4 à 6 A', '7 à 10 A'],
      ['11/6,4', '6,4', '11', '5,5 à 8 A', '9 à 13 A']
    ]);
    return [
      'Relais thermique',
      `moteur 230/400 V, ${M[0]} A, réseau 3 × 400 V.`,
      [
        q(
          `Moteur 230/400 V, ${M[0]} A sur 400 V. Réglage du relais ?`,
          [
            `${M[1]} A`,
            `${M[2]} A`,
            `${fr(rd(+M[1].replace(',', '.') * 1.45, 1))} A`,
            `${fr(rd(+M[1].replace(',', '.') * 0.7, 1))} A`
          ],
          'Le courant de la plaque pour la tension du réseau.'
        ),
        q(
          'Quelle plage de relais convient à ce moteur ?',
          [M[3], M[4], '0,4 à 0,63 A', '30 à 40 A'],
          'Le courant nominal doit se trouver à l’intérieur de la plage de réglage.'
        )
      ]
    ];
  },
  crepus() {
    return [
      'Interrupteur crépusculaire',
      'seuil de 2 à 200 lux, retard de 60 s, capteur extérieur.',
      [
        q(
          'Où places-tu le capteur crépusculaire ?',
          [
            'Dehors, à l’abri de la lampe qu’il commande',
            'Dehors, juste sous la lampe commandée',
            'Dans le tableau, près de l’appareil',
            'À l’intérieur, derrière une vitre teintée'
          ],
          'S’il voit sa propre lampe, il l’éteint, puis la rallume sans fin.'
        ),
        q(
          'L’enseigne s’allume trop tôt, alors qu’il fait encore jour. Tu :',
          [
            'Baisses le seuil en lux',
            'Augmentes le seuil en lux',
            'Augmentes le calibre du disjoncteur',
            'Réduis le retard à 0 s'
          ],
          'Un seuil plus bas attend qu’il fasse plus sombre.'
        )
      ]
    ];
  },
  minuterie(r) {
    const e = r.i(3, 6),
      s = r.p([20, 25, 30]);
    return [
      'Minuterie d’escalier',
      `réglage de 30 s à 7 min. ${e} étages, environ ${s} s par étage à pied.`,
      [
        num(
          `${e} étages, ${s} s par étage, plus 30 s de marge. Durée à régler, en secondes ?`,
          e * s + 30,
          's',
          0,
          `${e} × ${s} + 30 = ${e * s + 30} s.`
        ),
        q(
          'Pourquoi un préavis d’extinction est-il utile dans un escalier ?',
          [
            'Il prévient avant le noir, pour éviter une chute',
            'Il réduit l’usure du disjoncteur',
            'Il compte le nombre de passages',
            'Il rallume seul à chaque étage'
          ],
          'La lumière baisse ou clignote : on a le temps d’appuyer à nouveau.'
        )
      ]
    ];
  },
  volet(r) {
    const h = r.p([2.1, 2.4]);
    return [
      'Volet roulant',
      `hauteur ${fr(h)} m, vitesse 0,1 m/s, deux fins de course.`,
      [
        num(
          `Volet de ${fr(h)} m à 0,1 m/s. Temps de fermeture ?`,
          h * 10,
          's',
          0.02,
          `${fr(h)} / 0,1 = ${fr(h * 10)} s.`
        ),
        q(
          'Le volet force en haut et le moteur chauffe. Que règles-tu ?',
          [
            'La fin de course haute',
            'La fin de course basse',
            'Le calibre du disjoncteur',
            'Le condensateur'
          ],
          'Il doit s’arrêter juste avant la butée. Le thermique du moteur n’est qu’un secours.'
        )
      ]
    ];
  },
  journuit(r) {
    const P = r.p([1800, 2400, 3000]);
    return [
      'Chauffe-eau',
      `${P} W, contacteur jour-nuit, heures creuses de 22 h 30 à 6 h 30.`,
      [
        num(
          `Chauffe-eau de ${P} W : courant attendu à la pince en 230 V ?`,
          rd(P / 230, 1),
          'A',
          0.03,
          `${P} / 230 = ${fr(P / 230, 1)} A.`
        ),
        q(
          'Pour essayer le chauffe-eau à 10 h du matin, tu mets le contacteur sur :',
          [
            'I, puis tu le remets sur Auto',
            'Auto, et tu attends dix minutes',
            'O, puis tu le remets sur I',
            'I, et tu le laisses ainsi'
          ],
          'Oublié sur I, il chaufferait en heures pleines.'
        )
      ]
    ];
  },
  borne() {
    return [
      'Borne de recharge',
      '7,4 kW, courant réglable de 6 à 32 A, abonnement du client 9 kVA.',
      [
        q(
          'Client à 9 kVA, sans gestion d’énergie. Quel réglage de courant est raisonnable ?',
          [
            '16 A, pour garder de la puissance à la maison',
            '32 A, car la borne le permet',
            '40 A, pour charger plus vite',
            '6 A au maximum, dans tous les cas'
          ],
          '32 A prendraient déjà 7,4 kW sur 9. 16 A laissent plus de 5 kVA au logement.'
        ),
        q(
          'Le véhicule refuse de charger et la borne affiche un défaut de terre. Tu contrôles d’abord :',
          [
            'La continuité du PE et la prise de terre',
            'Le calibre du disjoncteur de borne',
            'La version du logiciel du véhicule',
            'La longueur du câble de charge'
          ],
          'La plupart des bornes et véhicules vérifient la terre avant de fermer le contacteur.'
        )
      ]
    ];
  },
  parafoudre() {
    return [
      'Parafoudre',
      'type 2, voyant vert ou rouge, disjoncteur associé conseillé par le fabricant.',
      [
        q(
          'Le voyant du parafoudre est rouge. Tu notes :',
          [
            'Réserve : cartouche à remplacer',
            'Conforme : il a bien fonctionné',
            'Conforme : le rouge signale la tension',
            'Réserve : prise de terre à refaire'
          ],
          'Il a rempli son rôle ou il est en fin de vie : il ne protège plus.'
        ),
        q(
          'Avant la mesure d’isolement, que fais-tu du parafoudre ?',
          [
            'Je le débranche ou je retire sa cartouche',
            'Je le laisse, il protège l’appareil',
            'Je le relie au neutre',
            'Je le remplace par un neuf'
          ],
          'Il conduirait sous la tension d’essai et fausserait la mesure.'
        )
      ]
    ];
  },
  delesteur(r) {
    const A = r.p([30, 45, 60]);
    return [
      'Délesteur',
      `abonnement réglé à ${A} A, chauffage en circuit non prioritaire.`,
      [
        q(
          `Abonnement ${A} A. Sur quelle valeur règles-tu le délesteur ?`,
          [`${A} A`, `${A * 2} A`, `${A + 15} A`, '500 mA'],
          'Il doit agir avant que l’appareil général ne coupe.'
        ),
        q(
          'Quel circuit places-tu en non prioritaire ?',
          [
            'Le chauffage des chambres',
            'La VMC du logement',
            'Le congélateur',
            'L’éclairage des circulations'
          ],
          'On coupe ce qui peut attendre quelques minutes sans danger ni perte.'
        )
      ]
    ];
  }
};
const AN_RES = [
  er(
    'Le circuit d’éclairage en 1,5 mm² est protégé par un disjoncteur {20|16} A.',
    '1,5 mm² : 16 A au maximum.'
  ),
  er(
    'La plaque de cuisson monophasée est alimentée en {2,5|6} mm² sous 32 A.',
    '32 A demandent 6 mm² en cuivre.'
  ),
  er('Le conducteur neutre du circuit prises est {vert-jaune|bleu}.', 'Bleu clair pour le neutre.'),
  er(
    'L’isolement mesuré sur le circuit du four est de {0,2|20} MΩ et la case « conforme » est cochée.',
    'Il faut au moins 0,5 MΩ.'
  ),
  er('La prise de terre mesure {180|48} Ω avec un appareil général 500 mA.', '100 Ω au maximum.'),
  er(
    'Le lave-linge est protégé par un différentiel 30 mA de type {AC|A}.',
    'Type A pour le lave-linge, la plaque et la recharge d’un véhicule.'
  ),
  er('Le circuit de prises en 2,5 mm² sous 20 A compte {15|12} prises.', '12 prises au maximum.'),
  er(
    'Les poussoirs du télérupteur sont câblés en {série|parallèle}.',
    'En parallèle : chacun doit pouvoir donner l’impulsion.'
  ),
  er(
    'L’interrupteur de la salle de bains coupe {le neutre|la phase}.',
    'Une commande unipolaire coupe toujours la phase.'
  ),
  er('Le temps de coupure du différentiel à 30 mA est de {450|45} ms.', '300 ms au maximum.'),
  er('La VMC est protégée par un disjoncteur de {20|2} A.', 'Circuit VMC : 2 A, sauf cas particulier.'),
  er(
    'Les câbles RJ45 passent dans {le même conduit|un conduit séparé} que le 230 V.',
    'Courants forts et faibles séparés.'
  ),
  er(
    'Le bouton d’arrêt du compresseur est un contact {à fermeture|à ouverture}.',
    'À ouverture : un fil coupé arrête la machine.'
  ),
  er('L’axe des commandes d’éclairage est à {1,75|1,10} m du sol.', 'Entre 0,90 et 1,30 m.')
];
const AN_LV = [
  q(
    'Une réserve est corrigée. Que manque-t-il pour la lever ?',
    [
      'Un nouveau contrôle, noté et signé',
      'Un appel téléphonique au client',
      'Une photo du chantier terminé',
      'Une nouvelle attestation du fabricant'
    ],
    'Corriger ne suffit pas : on prouve par la mesure ou l’essai.'
  ),
  q(
    'Une réserve dépend d’un autre corps de métier. Tu :',
    [
      'La notes, préviens ton responsable et le lot concerné',
      'La corriges toi-même pour gagner du temps',
      'L’effaces, car elle ne te concerne pas',
      'Attends la visite suivante sans rien dire'
    ],
    'Chaque réserve a un responsable et une date.'
  ),
  q(
    'Le client refuse de signer tant qu’une plaque rayée n’est pas changée. Tu :',
    [
      'Notes la réserve avec un délai de remplacement',
      'Lui expliques que cela ne compte pas',
      'Signes à sa place pour finir le dossier',
      'Coupes le courant en attendant sa signature'
    ],
    'Une réserve d’aspect se note et se traite comme les autres.'
  )
];
const AN_NUM = [
  q(
    'Tu dois retrouver le couple de serrage d’un disjoncteur. Meilleure source ?',
    [
      'La fiche technique du fabricant',
      'Une vidéo de bricolage récente',
      'Le souvenir d’un collègue',
      'La notice d’une autre marque'
    ],
    'La valeur dépend du modèle exact.'
  ),
  q(
    'Une application de réglage demande l’accès aux contacts du téléphone. Tu :',
    [
      'Refuses, car ce n’est pas nécessaire au réglage',
      'Acceptes, sinon le réglage sera faux',
      'Donnes le téléphone du client à la place',
      'Désactives le code du téléphone'
    ],
    'On ne donne que les autorisations utiles.'
  ),
  q(
    'Le client veut un objet connecté sur son Wi-Fi. Qui saisit le mot de passe ?',
    [
      'Le client lui-même',
      'Toi, après l’avoir noté sur la fiche',
      'Le fabricant, par téléphone',
      'Ton responsable, par courriel'
    ],
    'Tu n’as pas à connaître ni à garder ses codes.'
  ),
  q(
    'Un document reçu s’appelle « schema_v1 », un autre « schema_v3_valide ». Tu travailles avec :',
    [
      'Le v3 validé, après confirmation de la version',
      'Le v1, car c’est l’original',
      'Les deux, en choisissant selon les pages',
      'Le plus léger des deux fichiers'
    ],
    'Travailler sur un ancien indice de plan est une erreur classique.'
  ),
  q(
    '« Residual current » dans une notice en anglais veut dire :',
    [
      'Courant différentiel résiduel',
      'Courant de court-circuit',
      'Courant de démarrage',
      'Courant admissible'
    ],
    'Residual current device (RCD) = dispositif différentiel.'
  ),
  q(
    '« Wiring diagram » dans une notice en anglais veut dire :',
    ['Schéma de câblage', 'Liste du matériel', 'Consignes de sécurité', 'Tableau des réglages'],
    'Wire = fil, diagram = schéma.'
  ),
  q(
    'Tu enregistres les mesures d’un contrôleur connecté. Quel nom de fichier choisir ?',
    [
      'Chantier, date et indice du document',
      'Un nom court comme « mesures »',
      'Ton prénom et l’heure',
      'Le nom proposé par défaut'
    ],
    'On doit retrouver le document dans deux ans.'
  ),
  q(
    'Le client demande une copie du procès-verbal avec les valeurs. Tu lui envoies :',
    [
      'Le fichier final, non modifiable, à son adresse',
      'Le tableur de travail, avec tous tes chantiers',
      'Une capture d’écran sur un réseau social',
      'Les valeurs dans un message vocal'
    ],
    'Un PDF daté fait foi et ne montre que son dossier.'
  ),
  q(
    'Le module connecté propose une mise à jour pendant la mise en service. Tu :',
    [
      'La fais sur le site du fabricant, puis refais les essais',
      'La refuses définitivement',
      'La lances juste avant de partir, sans essai',
      'Demandes au client de la faire dans un an'
    ],
    'Une mise à jour peut changer des réglages : on contrôle après.'
  ),
  q(
    'Tu trouves deux valeurs différentes, sur un forum et dans la notice. Tu suis :',
    [
      'La notice du fabricant',
      'Le forum, car il est plus récent',
      'La moyenne des deux valeurs',
      'La plus petite, par prudence'
    ],
    'On cherche la source qui engage le fabricant.'
  )
];
const AN_L2 = [
  [
    'Pharmacie',
    'Officine rénovée, ouverture lundi.',
    ['horloge', 'detecteur', 'volet', 'parafoudre', 'crepus']
  ],
  [
    'Maison neuve',
    'Livraison d’une maison tout électrique.',
    ['journuit', 'delesteur', 'volet', 'borne', 'parafoudre', 'detecteur']
  ],
  [
    'Résidence de 12 logements',
    'Parties communes, locaux vélos et parking.',
    ['minuterie', 'detecteur', 'crepus', 'parafoudre', 'horloge']
  ],
  [
    'Garage automobile',
    'Compresseur, éclairage extérieur et borne de recharge.',
    ['thermique', 'borne', 'crepus', 'horloge', 'parafoudre']
  ],
  [
    'Restaurant',
    'Cuisine, salle et terrasse, inspection avant ouverture.',
    ['horloge', 'thermique', 'detecteur', 'crepus', 'volet']
  ],
  [
    'Crèche municipale',
    'Bâtiment neuf, commission de sécurité dans la semaine.',
    ['detecteur', 'volet', 'horloge', 'journuit', 'minuterie']
  ],
  [
    'Exploitation agricole',
    'Pompe, hangar et logement attenant.',
    ['thermique', 'crepus', 'delesteur', 'parafoudre', 'journuit']
  ],
  [
    'Bureaux de 200 m²',
    'Plateau rénové, locataire déjà désigné.',
    ['detecteur', 'horloge', 'volet', 'parafoudre', 'borne']
  ],
  [
    'Salle de sport',
    'Ventilation motorisée, vestiaires, enseigne.',
    ['thermique', 'minuterie', 'horloge', 'detecteur', 'crepus']
  ]
];
function an2(n) {
  const r = anR(2000 + n * 6151),
    L = AN_L2[(n - 1) % AN_L2.length],
    R = r.s(L[2], 3).map(k => AN_REG[k](r));
  return {
    n: L[0],
    ctx: L[1] + ' L’installation est terminée : contrôle, règle, essaie et lève les réserves.',
    sub: R.map(x => x[0]).join(' · '),
    not: R.map(x => `${x[0]} : ${x[1]}`).join(' — '),
    reg: R.flatMap(x => x[2]),
    res: [...r.s(AN_RES, 3), r.p(AN_LV)],
    num: r.s(AN_NUM, 4)
  };
}

// ---------- EP3 : pièces à remplacer. [nom, question, bonne, 3 mauvaises, pourquoi] ----------
const AN_DEV = [
  [
    'Télérupteur 16 A, bobine 230 V ~',
    'L’ancien : télérupteur 16 A, 1 contact, bobine 230 V ~.',
    '16 A, 1 contact, bobine 230 V ~',
    ['16 A, 1 contact, bobine 12 V ~', '10 A, 1 contact, bobine 24 V ~', '16 A, minuterie, bobine 230 V ~'],
    'Même fonction, même tension de bobine, courant au moins égal.'
  ],
  [
    'Disjoncteur C20 phase + neutre',
    'L’ancien : C20, 1P+N, 4 500 A, circuit en 2,5 mm².',
    'C20, 1P+N, 6 000 A',
    ['C32, 1P+N, 4 500 A', 'D20, 1P+N, 3 000 A', 'C20, 1P seul, 4 500 A'],
    'Même calibre et même courbe ; un pouvoir de coupure supérieur est accepté.'
  ],
  [
    'Interrupteur différentiel 40 A 30 mA type A',
    'L’ancien : 2P, 40 A, 30 mA, type A.',
    '2P, 63 A, 30 mA, type A',
    ['2P, 40 A, 30 mA, type AC', '2P, 40 A, 300 mA, type A', '2P, 25 A, 30 mA, type A'],
    'Sensibilité et type au moins équivalents, courant assigné égal ou supérieur.'
  ],
  [
    'Contacteur AC-3 9 A, bobine 230 V ~',
    'L’ancien : AC-3 9 A, bobine 230 V ~, 1 NO.',
    'AC-3 12 A, bobine 230 V ~, 1 NO',
    ['AC-3 9 A, bobine 24 V ~, 1 NO', 'AC-1 9 A, bobine 230 V ~, 1 NO', 'AC-3 9 A, bobine 230 V ~, 1 NC'],
    'Catégorie moteur, bobine et contact auxiliaire doivent correspondre.'
  ],
  [
    'Relais thermique, moteur 4,8 A',
    'Le moteur absorbe 4,8 A. L’ancien relais : plage 4 à 6 A.',
    'Plage 4 à 6 A, réglé à 4,8 A',
    ['Plage 7 à 10 A, réglé à 7 A', 'Plage 4 à 6 A, réglé à 6 A', 'Plage 2,5 à 4 A, réglé à 4 A'],
    'Le courant du moteur est dans la plage et le réglage est au courant nominal.'
  ],
  [
    'Minuterie d’escalier',
    'L’ancienne : minuterie 16 A, 230 V, câblage 4 fils.',
    '16 A, 230 V, câblage 3 ou 4 fils',
    ['16 A, 24 V, câblage 4 fils', '16 A, 230 V, télérupteur', '16 A, 230 V, câblage 3 fils seulement'],
    'Même tension, et compatible avec le câblage déjà en place.'
  ],
  [
    'Cartouche fusible aM 6 A',
    'L’ancienne : cartouche 10 × 38, aM, 6 A.',
    '10 × 38, aM, 6 A',
    ['10 × 38, gG, 20 A', '14 × 51, aM, 6 A', '10 × 38, aM, 16 A'],
    'Même taille, même type, même calibre : jamais plus gros pour « que ça tienne ».'
  ],
  [
    'Prise 2P+T 16 A de cuisine',
    'L’ancienne a chauffé. Circuit en 2,5 mm² sous 20 A.',
    '2P+T 16 A à éclips, neuve, bornes contrôlées',
    [
      '2P 16 A sans terre, plus simple à poser',
      '2P+T 32 A, pour qu’elle ne chauffe plus',
      'La même, nettoyée et resserrée'
    ],
    'Une prise qui a chauffé ne se réutilise pas, et la terre reste obligatoire.'
  ],
  [
    'Cartouche de parafoudre type 2',
    'Le voyant est rouge.',
    'Cartouche de même marque et même référence',
    [
      'Cartouche d’une autre marque au même calibre',
      'Fusible gG de même taille',
      'Aucune : le disjoncteur suffit'
    ],
    'La cartouche est propre à son socle.'
  ],
  [
    'Transformateur de spots 12 V',
    'L’ancien : 230/12 V, 60 VA, spots de la salle de bains.',
    'Transformateur de sécurité 230/12 V, 60 VA',
    [
      'Autotransformateur 230/12 V, 60 VA',
      'Transformateur de sécurité 230/24 V, 60 VA',
      'Transformateur de sécurité 230/12 V, 20 VA'
    ],
    'TBTS : transformateur de sécurité, même tension, puissance suffisante.'
  ]
];
const AN_CLI = [
  q(
    'Le client demande combien de temps le courant sera coupé. Tu réponds :',
    [
      'Une durée réaliste et les circuits concernés',
      '« Le temps qu’il faudra »',
      '« Cinq minutes », pour le rassurer',
      '« Tout l’immeuble, toute la journée »'
    ],
    'Il peut alors s’organiser : congélateur, ordinateur, chauffage.'
  ),
  q(
    '« C’est la faute de l’ancien électricien ? »',
    [
      '« Je vous explique la cause et ce que j’ai corrigé. »',
      '« Oui, il a très mal travaillé. »',
      '« Ils font tous cela dans le quartier. »',
      '« Je ne peux rien vous dire du tout. »'
    ],
    'On reste factuel, sans critiquer un confrère.'
  ),
  q(
    'Le client veut garder l’ancienne pièce « au cas où ». Tu lui dis :',
    [
      'Qu’elle est défectueuse et doit partir au recyclage',
      'Qu’il pourra la remonter en dépannage',
      'Qu’il peut la revendre à bas prix',
      'Qu’elle va dans la poubelle ordinaire'
    ],
    'Réutiliser une pièce en défaut est dangereux.'
  ),
  q(
    'Tu découvres un second défaut, dangereux. Tu :',
    [
      'L’expliques, mets en sécurité et proposes un devis',
      'Le répares sans le dire et le factures',
      'Ne dis rien pour ne pas l’inquiéter',
      'Le notes pour toi, sans l’informer'
    ],
    'Devoir de conseil et accord avant travaux.'
  ),
  q(
    '« Je peux réenclencher moi-même si ça saute ? »',
    [
      '« Une fois, après avoir débranché. Si ça recoupe, appelez-moi. »',
      '« Oui, autant de fois qu’il faut. »',
      '« Oui, en tenant la manette levée. »',
      '« Non, ne touchez jamais au tableau. »'
    ],
    'Une consigne claire, sûre et utile.'
  ),
  q(
    'La cliente âgée n’a pas bien entendu tes explications. Tu :',
    [
      'Répètes calmement, montres et laisses une note écrite',
      'Parles plus vite avec des mots techniques',
      'Expliques seulement à son voisin',
      'Laisses la notice en anglais'
    ],
    'On s’assure que la personne a compris, sans la presser.'
  ),
  q(
    '« Vous me faites une facture sans la mentionner à votre patron ? »',
    [
      '« Non, l’intervention est déclarée, avec facture et garantie. »',
      '« D’accord, si c’est en liquide. »',
      '« On verra cela à la fin. »',
      '« Oui, mais pas d’assurance alors. »'
    ],
    'Sans déclaration : ni garantie, ni assurance.'
  ),
  q(
    'Que montres-tu en premier après une réparation au tableau ?',
    [
      'L’appareil remplacé, son rôle et comment couper',
      'Le schéma développé de l’installation',
      'La liste des outils utilisés',
      'Le chapitre de la norme concerné'
    ],
    'L’utile d’abord : reconnaître et couper.'
  ),
  q(
    '« Ma box s’est éteinte pendant les travaux, elle est cassée ? »',
    [
      '« Je vérifie avec vous qu’elle redémarre avant de partir. »',
      '« Ce n’est pas mon domaine. »',
      '« Il faut en acheter une autre. »',
      '« Elle s’était sûrement éteinte avant. »'
    ],
    'On contrôle les conséquences de sa coupure.'
  ),
  q(
    'Le client est absent à la fin de l’intervention. Tu :',
    [
      'Laisses une fiche claire et tu l’appelles',
      'Pars sans rien laisser',
      'Laisses un message sans nom sur le tableau',
      'Demandes au voisin de signer pour lui'
    ],
    'Trace écrite et contact direct.'
  )
];
const AN_ORD = [
  ord(
    'Remets l’intervention dans l’ordre.',
    [
      'Écouter le client et constater',
      'Mesurer pour localiser',
      'Consigner et vérifier l’absence de tension',
      'Remplacer la pièce',
      'Déconsigner et essayer',
      'Remplir le carnet et expliquer'
    ],
    'Diagnostic, remplacement, essai, trace, explication.'
  ),
  ord(
    'Remets le remplacement dans l’ordre.',
    [
      'Relever les caractéristiques de l’ancien appareil',
      'Vérifier que le neuf est équivalent',
      'Consigner et vérifier l’absence de tension',
      'Repérer les conducteurs et déposer',
      'Poser, raccorder et contrôler les serrages',
      'Déconsigner et essayer'
    ],
    'On vérifie la pièce avant de démonter : sinon le client reste sans courant.'
  ),
  ord(
    'Remets la visite préventive dans l’ordre.',
    [
      'Lire le carnet des visites précédentes',
      'Contrôler à la vue et à la caméra thermique, en service',
      'Consigner et vérifier l’absence de tension',
      'Dépoussiérer et contrôler les serrages',
      'Remettre en service et tester les différentiels',
      'Noter les résultats et les suites'
    ],
    'Les points chauds se voient en service, les serrages se font consignés.'
  )
];
const AN_L3 = [
  [
    'Maison de retraite',
    'Panne d’éclairage dans un couloir. Les résidents circulent : préviens et sécurise.',
    ['tl3', 'vv', 'det', 'tl'],
    [0, 1, 2, 7]
  ],
  [
    'Pavillon familial',
    'Une famille avec deux enfants, un appel ce matin.',
    ['volet', 'da', 'ce', 'perm', 'pc', 'vmc'],
    [0, 1, 2, 7, 8, 9]
  ],
  [
    'Immeuble de bureaux',
    'L’escalier est dans le noir, l’accueil attend des visiteurs.',
    ['minu', 'sa2', 'det', 'deuxcirc'],
    [1, 2, 5, 8]
  ],
  [
    'Usine de boissons',
    'Le convoyeur est à l’arrêt et la production attend. Le chef d’atelier est présent.',
    ['inv', 'dd3c', 'sig', 'inv3'],
    [3, 4, 6]
  ],
  [
    'Station de pompage',
    'La pompe ne démarre plus. Local humide et isolé : tu préviens ton responsable.',
    ['auto', 'dd3p', 'deuxpostes', 'triangle3'],
    [3, 4, 6, 8]
  ],
  [
    'Salon de coiffure',
    'Des prises ne fonctionnent plus, la première cliente arrive dans une heure.',
    ['repiq', 'etoile', 'prise', 'da'],
    [1, 2, 7]
  ],
  [
    'Copropriété',
    'L’éclairage du hall ne répond plus à tous les boutons.',
    ['tl3', 'minu', 'perm', 'tl'],
    [0, 1, 5]
  ],
  [
    'Atelier de menuiserie',
    'L’aspiration ne se maintient plus en marche.',
    ['auto', 'dd3c', 'sig'],
    [3, 4, 6]
  ],
  [
    'Chambre d’hôtes',
    'Trois signalements des clients du week-end.',
    ['vv', 'ce', 'sav', 'vmc', 'volet'],
    [0, 1, 2, 7, 9]
  ]
];
function an3(n) {
  const r = anR(3000 + n * 4481),
    L = AN_L3[(n - 1) % AN_L3.length],
    v = Math.floor((n - 1) / AN_L3.length),
    [d, qd, ok, ko, x] = AN_DEV[L[3][v % L[3].length]],
    ind = CIRCUITS[L[2][0]].cat !== 'Habitat',
    pan = [L[2][v % L[2].length]];
  return {
    n: L[0],
    ctx: L[1],
    sub: `${CIRCUITS[pan[0]].t} · pièce : ${d}`,
    pan,
    dev: d,
    ex: [
      q(`${qd} Quel remplaçant choisis-tu ?`, [ok, ...ko], x),
      r.p(AN_ORD),
      ...anX(r, ind ? ['mes', 'mot'] : ['mes', 'ren'], 2)
    ],
    cli: r.s(AN_CLI, 4)
  };
}

/** Sujet n° n (à partir de 1) d'une épreuve : rédigé à la main d'abord, composé ensuite. */
function anSujet(k, n) {
  const M = { ep1: EP1, ep2: EP2, ep3: EP3 }[k];
  if (n <= M.length) {
    const s = M[n - 1];
    return {
      ...s,
      no: n,
      sub: s.wire ? s.wire.map(w => CIRCUITS[w].t).join(' · ') : s.dev || 'Réglages, notices et réserves'
    };
  }
  return { ...{ ep1: an1, ep2: an2, ep3: an3 }[k](n), no: n };
}
