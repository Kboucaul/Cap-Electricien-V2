/**
 * Générateurs : tableau, norme, dépannage, PV, IRVE, GTB
 *
 * Générateurs : tableau, NF C 15-100, dépannage.
 */

const idNorm = x => [25, 40, 63].find(v => v >= x) || 80;
Object.assign(GENS, {
  idCal() {
    const a = pick([15, 30, 45, 60]);
    const r = idNorm(a);
    return q(
      `Règle de l'amont : l'AGCP est réglé à ${a} A. Quel calibre minimal pour les interrupteurs différentiels ?`,
      [
        r + ' A',
        ...[25, 40, 63, 80]
          .filter(x => x !== r)
          .slice(0, 3)
          .map(x => x + ' A')
      ],
      `In(ID) ≥ ${a} A → calibre normalisé ${r} A.`
    );
  },
  idAval() {
    const lib = [
      ['Convecteurs séjour', 20, 1],
      ['Convecteurs chambres', 16, 1],
      ['Chauffe-eau', 20, 1],
      ['Prise VE', 20, 1],
      ['Plancher chauffant', 25, 1],
      ['Prises séjour', 20, 0.5],
      ['Prises chambres', 16, 0.5],
      ['Éclairage', 16, 0.5],
      ['Éclairage', 10, 0.5],
      ['Lave-linge', 20, 0.5],
      ['Four', 20, 0.5],
      ['Volets', 16, 0.5],
      ['VMC', 2, 0.5],
      ['Plaque', 32, 0.5]
    ];
    const n = ri(3, 6),
      set = shuf(lib).slice(0, n);
    const s = set.reduce((a, [, c, k]) => a + c * k, 0);
    return num(
      `Règle de l'aval. Sous l'ID : ${set.map(([t, c]) => `${t} ${c} A`).join(', ')}. Intensité minimale de l'ID (avant choix du calibre normalisé) ?`,
      s,
      'A',
      0,
      `× 1 pour chauffage, chauffe-eau, VE ; × 0,5 pour les autres : ${set.map(([, c, k]) => `${c}×${String(k).replace('.', ',')}`).join(' + ')} = ${String(s).replace('.', ',')} A → ID ${idNorm(s)} A.`
    );
  },
  modules() {
    const r = ri(1, 4),
      t = r * 13;
    return num(
      `Coffret de ${r} rangée${r > 1 ? 's' : ''} de 13 modules (${t} modules). Combien de modules doivent rester libres au minimum (réserve de 20 %) ?`,
      Math.ceil(t * 0.2),
      'modules',
      0,
      `${t} × 0,2 = ${String(t * 0.2).replace('.', ',')} → on arrondit au-dessus : ${Math.ceil(t * 0.2)}.`
    );
  },
  prisesPiece() {
    const c = pick([
      () => {
        const s = ri(16, 45);
        return [
          `un séjour de ${s} m²`,
          s < 28 ? Math.max(5, Math.ceil(s / 4)) : 7,
          s < 28
            ? `Séjour de moins de 28 m² : 1 prise par tranche de 4 m², avec un minimum de 5. ${s} / 4 = ${fr(s / 4)}, donc ${Math.max(5, Math.ceil(s / 4))} prises.`
            : 'Séjour de 28 m² ou plus : 7 prises au minimum.'
        ];
      },
      () => {
        const s = ri(9, 30);
        return [`une chambre de ${s} m²`, 3, 'Chambre : 3 prises quelle que soit la surface.'];
      },
      () => {
        const s = pick([3, 3.5, 4, 6, 8, 12]);
        return [
          `une cuisine de ${String(s).replace('.', ',')} m²`,
          s > 4 ? 6 : 3,
          s > 4
            ? 'Cuisine > 4 m² : 6 prises dont 4 au-dessus du plan de travail.'
            : 'Cuisine ≤ 4 m² : 3 prises.'
        ];
      },
      () => {
        const s = pick([5, 7, 9]);
        return [`un bureau de ${s} m² (autre pièce)`, 1, 'Autre pièce > 4 m² : 1 prise.'];
      },
      () => [`des WC de 1,5 m²`, 0, 'Les WC sont dispensés.'],
      () => [`l'ETEL (gaine technique)`, 2, "2 prises dans l'ETEL, sur un circuit dédié."]
    ])();
    return num(
      `Combien de prises de courant au minimum dans ${c[0]} (NF C 15-100, logement neuf) ?`,
      c[1],
      'prises',
      0,
      c[2]
    );
  },
  sdbVol() {
    const it = pick([
      ['une prise 2P+T standard', ['hors']],
      ['un interrupteur 230 V', ['hors']],
      ['un spot TBTS 12 V (transformateur hors volumes)', ['0', '1', '2', 'hors']],
      ['un luminaire 230 V classe II IPX4', ['2', 'hors']],
      ['un sèche-serviettes classe II IPX4', ['2', 'hors']],
      ['un chauffe-eau électrique', ['1', '2', 'hors']],
      ['une prise rasoir à transformateur de séparation', ['2', 'hors']],
      ['un lave-linge', ['hors']],
      ['un luminaire 230 V classe I', ['hors']]
    ]);
    const v = pick(['0', '1', '2', 'hors']),
      ok = it[1].includes(v),
      lab = v === 'hors' ? 'hors volume' : 'dans le volume ' + v;
    return vf(
      `Salle de bains : on peut installer ${it[0]} ${lab}.`,
      ok,
      `Autorisé : ${it[1].map(x => (x === 'hors' ? 'hors volume' : 'volume ' + x)).join(', ')}.`
    );
  },
  conformite() {
    const c = pick([
      () => {
        const n = ri(6, 15);
        return [
          `Circuit prises en 2,5 mm² protégé par un disjoncteur 20 A avec ${n} prises.`,
          n <= 12,
          '12 prises max en 20 A / 2,5 mm².'
        ];
      },
      () => {
        const n = ri(4, 11);
        return [
          `Circuit prises en 1,5 mm² protégé par un disjoncteur 16 A avec ${n} prises.`,
          n <= 8,
          '8 prises max en 16 A / 1,5 mm².'
        ];
      },
      () => {
        const n = ri(5, 11);
        return [
          `Circuit éclairage 1,5 mm² / 16 A avec ${n} points lumineux.`,
          n <= 8,
          '8 points lumineux max par circuit.'
        ];
      },
      () => {
        const [s, cal] = pick([
          ['6', 32],
          ['2,5', 32],
          ['4', 32],
          ['6', 40]
        ]);
        return [
          `Plaque de cuisson monophasée : câble ${s} mm², disjoncteur ${cal} A.`,
          s === '6' && cal === 32,
          'Plaque : 6 mm² / 32 A.'
        ];
      },
      () => {
        const n = ri(5, 11);
        return [
          `Un interrupteur différentiel 30 mA protège ${n} circuits.`,
          n <= 8,
          '8 circuits max par ID.'
        ];
      },
      () => {
        const n = ri(4, 9);
        return [
          `Circuit dédié aux prises du plan de travail de la cuisine : ${n} prises.`,
          n <= 6,
          '6 prises max sur ce circuit.'
        ];
      },
      () => {
        const cal = pick([2, 2, 10, 16]);
        return [
          `Circuit VMC protégé par un disjoncteur ${cal} A.`,
          cal === 2,
          'VMC : circuit dédié protégé à 2 A.'
        ];
      },
      () => {
        const t = pick(['A', 'AC', 'F']);
        return [
          `Le lave-linge est protégé par un ID 30 mA de type ${t}.`,
          t !== 'AC',
          'Lave-linge : type A (ou F).'
        ];
      },
      () => {
        const t = pick(['A', 'AC']);
        return [
          `La plaque de cuisson est protégée par un ID 30 mA de type ${t}.`,
          t === 'A',
          'Plaque : type A.'
        ];
      },
      () => {
        const w = pick([3000, 4000, 4500, 5500]);
        return [
          `Circuit chauffage 2,5 mm² / 20 A alimentant ${w} W de convecteurs.`,
          w <= 4500,
          "Jusqu'à 4 500 W environ en 2,5 mm² / 20 A."
        ];
      },
      () => {
        const [s, cal] = pick([
          ['1,5', 16],
          ['1,5', 20],
          ['2,5', 20],
          ['2,5', 25]
        ]);
        return [
          `Circuit en ${s} mm² protégé par un disjoncteur ${cal} A.`,
          (s === '1,5' && cal <= 16) || (s === '2,5' && cal <= 20),
          '1,5 mm² → 16 A max ; 2,5 mm² → 20 A max.'
        ];
      },
      () => {
        const a = pick([
          'le lave-linge et le lave-vaisselle',
          'le four seul',
          'le lave-vaisselle seul',
          'le four et la plaque'
        ]);
        return [
          `Un circuit spécialisé 2,5 mm² / 20 A alimente ${a}.`,
          a.includes('seul'),
          'Un seul appareil par circuit spécialisé.'
        ];
      },
      () => {
        const n = pick([1, 2, 3]);
        return [
          `Un logement T3 neuf possède ${n} interrupteur(s) différentiel(s) 30 mA, dont un type A.`,
          n >= 2,
          'Au moins 2 ID dont 1 type A.'
        ];
      }
    ])();
    return vf(`Conforme à la NF C 15-100 ? ${c[0]}`, c[1], c[2]);
  },
  diagGen() {
    const app = pick([
        'le lave-linge',
        'le four',
        'la bouilloire',
        "le radiateur d'appoint",
        'le congélateur',
        'le sèche-linge'
      ]),
      room = pick(['la cuisine', 'le séjour', 'la chambre 2', 'le garage', 'la buanderie']);
    const c = pick([
      [
        `Le disjoncteur des prises de ${room} saute dès qu'on branche ${app}, et tient sans lui.`,
        "Court-circuit dans l'appareil",
        ['Surcharge du circuit', 'Neutre croisé', 'Défaut de la prise de terre']
      ],
      [
        `L'interrupteur différentiel saute dès qu'on met en marche ${app}, mais pas avec les autres appareils.`,
        "Défaut d'isolement de l'appareil",
        ['Court-circuit sur le câble', 'Surcharge', 'ID défectueux']
      ],
      [
        `Le disjoncteur des prises de ${room} saute au bout de 15 minutes quand ${app} et un radiateur d'appoint fonctionnent ensemble.`,
        'Surcharge du circuit',
        ['Court-circuit', "Défaut d'isolement", 'Neutre croisé']
      ],
      [
        `Les deux interrupteurs différentiels sautent ensemble dès qu'on allume l'éclairage de ${room}.`,
        'Neutre croisé entre deux rangées',
        ['Lampe grillée', 'Surcharge', 'Disjoncteur défectueux']
      ],
      [
        `L'ID de la rangée 1 saute à chaque forte pluie ; le circuit concerné alimente l'éclairage extérieur.`,
        "Défaut d'isolement par humidité sur le circuit extérieur",
        ['Surcharge', 'Dépassement de puissance', 'Court-circuit dans le four']
      ],
      [
        `Toutes les prises après la deuxième prise de ${room} sont coupées, aucun appareil de protection n'a déclenché.`,
        'Connexion desserrée ou coupée au point de repiquage',
        ['Court-circuit', 'ID défectueux', 'Panne du réseau']
      ],
      [
        `Le disjoncteur du circuit de ${room} déclenche immédiatement au réarmement, tous les appareils débranchés.`,
        'Court-circuit sur le câble ou un récepteur fixe',
        ['Surcharge', 'Appareil défectueux', 'Linky en dépassement']
      ],
      [
        `Tout le logement est coupé ; le compteur affiche un dépassement de puissance pendant que le four, ${app} et les convecteurs fonctionnent.`,
        'Dépassement de la puissance souscrite',
        ['Court-circuit général', 'Panne du réseau', "Défaut d'isolement"]
      ],
      [
        `Le client sent un picotement en touchant ${app} ; aucun différentiel ne déclenche.`,
        "Défaut d'isolement de l'appareil avec conducteur de protection coupé",
        ['Surcharge', 'Neutre croisé', 'Électricité statique sans danger']
      ],
      [
        `L'ID saute de temps en temps sans raison, il protège la box, la TV, deux ordinateurs, une console et l'éclairage LED de ${room}.`,
        "Fuites cumulées d'appareils électroniques",
        ['Court-circuit franc', 'Surcharge', 'Dépassement de puissance']
      ],
      [
        `En appuyant sur le bouton test de l'ID, rien ne se passe.`,
        'ID défectueux à remplacer',
        ['Fonctionnement normal', 'Surcharge', 'Court-circuit']
      ]
    ]);
    const DX = {
      "Court-circuit dans l'appareil":
        "Le disjoncteur déclenche tout de suite à cause d'un seul appareil : son déclencheur magnétique a vu un très fort courant, donc un court-circuit dans l'appareil (ou son cordon). Sans lui, le circuit tient.",
      "Défaut d'isolement de l'appareil":
        "C'est l'interrupteur différentiel qui saute, et seulement avec cet appareil : une partie du courant fuit vers la terre par sa carcasse. Le défaut est dans l'appareil, pas dans l'installation.",
      'Surcharge du circuit':
        "Le déclenchement arrive au bout de plusieurs minutes, quand plusieurs gros appareils fonctionnent ensemble : c'est le déclencheur thermique qui protège le câble contre une surcharge.",
      'Neutre croisé entre deux rangées':
        "Deux différentiels qui sautent ensemble : le courant part par la phase d'un circuit et revient par le neutre d'un autre circuit. Chaque différentiel voit un déséquilibre.",
      "Défaut d'isolement par humidité sur le circuit extérieur":
        "Le lien avec la pluie montre une fuite à la terre causée par l'eau, typiquement dans un appareillage extérieur mal étanche.",
      'Connexion desserrée ou coupée au point de repiquage':
        "En repiquage, chaque prise alimente la suivante : si une connexion lâche, toutes les prises situées après sont coupées, sans qu'aucune protection ne déclenche.",
      'Court-circuit sur le câble ou un récepteur fixe':
        "Tout est débranché et le disjoncteur déclenche quand même immédiatement : le défaut est dans l'installation fixe (câble abîmé, boîte, luminaire).",
      'Dépassement de la puissance souscrite':
        "C'est le disjoncteur d'abonné (ou le Linky) qui coupe tout le logement quand trop d'appareils puissants fonctionnent en même temps.",
      "Défaut d'isolement de l'appareil avec conducteur de protection coupé":
        "La carcasse est sous tension mais le courant de défaut ne peut pas partir à la terre : le différentiel ne voit rien tant qu'une personne ne touche pas l'appareil. Danger !",
      "Fuites cumulées d'appareils électroniques":
        'Chaque appareil électronique fuit de quelques mA vers la terre ; additionnées sur un même différentiel, ces fuites approchent les 30 mA et provoquent des déclenchements aléatoires.',
      'ID défectueux à remplacer':
        "Le bouton test simule un défaut de 30 mA : si l'ID ne déclenche pas, il ne protège plus personne et doit être remplacé."
    };
    return q(c[0] + ' Diagnostic le plus probable ?', [c[1], ...c[2]], DX[c[1]] || '');
  },
  mesureGen() {
    const c = pick([
      [230, 230, 0, 'Prise normale'],
      [0, 230, 230, 'Neutre coupé en amont'],
      [230, 0, 0, 'Conducteur de protection coupé ou absent'],
      [0, 0, 0, 'Phase coupée ou circuit non alimenté'],
      [230, 0, 230, 'Phase et neutre inversés à la prise']
    ]);
    return q(
      `Mesures à une prise (appareils branchés sur le circuit) : L-N = ${c[0]} V, L-PE = ${c[1]} V, N-PE = ${c[2]} V. Conclusion ?`,
      [
        c[3],
        ...[
          'Prise normale',
          'Neutre coupé en amont',
          'Conducteur de protection coupé ou absent',
          'Phase coupée ou circuit non alimenté',
          'Phase et neutre inversés à la prise'
        ]
          .filter(x => x !== c[3])
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
      ],
      'Sain : L-N 230, L-PE 230, N-PE ≈ 0.'
    );
  }
});
// ----- Industrie / départ moteur -----
const MOTEURS = [
  [0.75, 1.8],
  [1.1, 2.6],
  [1.5, 3.4],
  [2.2, 4.8],
  [3, 6.5],
  [4, 8.3],
  [5.5, 11],
  [7.5, 14.8],
  [11, 21],
  [15, 28]
];
const AM = [2, 4, 6, 8, 10, 12, 16, 20, 25, 32, 40],
  AC3 = [9, 12, 18, 25, 32, 38, 40, 50],
  TH = [
    [1, 1.6],
    [1.6, 2.5],
    [2.5, 4],
    [4, 6],
    [5.5, 8],
    [7, 10],
    [9, 13],
    [12, 18],
    [16, 24],
    [23, 32]
  ];
const IZ = [
  ['1,5', 16],
  ['2,5', 21],
  ['4', 28],
  ['6', 36],
  ['10', 50]
];
const thR = i => TH.find(([a, b]) => i >= a && i <= b);
Object.assign(GENS, {
  iMoteur() {
    const [p, i] = pick(MOTEURS);
    return num(
      `Repère de chantier : environ combien d'ampères absorbe un moteur asynchrone de ${String(p).replace('.', ',')} kW en 400 V triphasé ? (règle des 2 A/kW, arrondi)`,
      p * 2,
      'A',
      0.25,
      `≈ 2 A par kW : ${String(p * 2).replace('.', ',')} A. La plaque indique environ ${String(i).replace('.', ',')} A.`
    );
  },
  aMcal() {
    const [p, i] = pick(MOTEURS);
    const r = AM.find(x => x >= i);
    return q(
      `Moteur ${String(p).replace('.', ',')} kW, In = ${String(i).replace('.', ',')} A en 400 V. Quel calibre de fusibles aM ?`,
      [
        r + ' A',
        ...shuf(AM.filter(x => x !== r))
          .slice(0, 3)
          .map(x => x + ' A')
      ],
      `Calibre aM normalisé juste au-dessus de In : ${r} A.`
    );
  },
  ac3() {
    const [p, i] = pick(MOTEURS);
    const r = AC3.find(x => x >= i);
    return q(
      `Moteur à cage ${String(p).replace('.', ',')} kW, In = ${String(i).replace('.', ',')} A en 400 V. Quel contacteur (calibre AC-3) au minimum ?`,
      [
        r + ' A',
        ...shuf(AC3.filter(x => x !== r))
          .slice(0, 3)
          .map(x => x + ' A')
      ],
      `Calibre AC-3 ≥ In : ${r} A.`
    );
  },
  thermiqueRange() {
    const [p, i] = pick(MOTEURS);
    const plq = pick(['230/400', '400/690']);
    const In = plq === '230/400' ? i : i;
    const r = thR(In);
    const lab = x => `${String(x[0]).replace('.', ',')} – ${String(x[1]).replace('.', ',')} A`;
    return q(
      `Plaque : ${String(p).replace('.', ',')} kW · ${plq} V · ${plq === '230/400' ? `${String(Math.round(i * 1.732 * 10) / 10).replace('.', ',')} / ${String(i).replace('.', ',')} A` : `${String(i).replace('.', ',')} / ${String(Math.round((i / 1.732) * 10) / 10).replace('.', ',')} A`}. Réseau 400 V. Quelle plage de relais thermique choisir ?`,
      [
        lab(r),
        ...shuf(TH.filter(x => x !== r))
          .slice(0, 3)
          .map(lab)
      ],
      `Sur 400 V, l'In à retenir est ${String(i).replace('.', ',')} A (couplage ${plq === '230/400' ? 'étoile' : 'triangle'}). On règle le relais sur cette valeur.`
    );
  },
  cosRel() {
    const P = pick([50, 80, 100, 150]),
      c1 = pick([0.7, 0.75, 0.8]);
    const I1 = (P * 1000) / (Math.sqrt(3) * 400 * c1),
      I2 = (P * 1000) / (Math.sqrt(3) * 400 * 0.93);
    return num(
      `Une usine consomme ${P} kW en 400 V avec cos φ = ${String(c1).replace('.', ',')}. De combien d'ampères le courant de ligne baisse-t-il si on remonte le cos φ à 0,93 ?`,
      I1 - I2,
      'A',
      0.03,
      `I = P / (√3 × U × cos φ) : ${Math.round(I1)} A → ${Math.round(I2)} A, soit environ ${Math.round(I1 - I2)} A de moins.`
    );
  },
  dimSection() {
    const [n, I, lim] = pick([
      ['prises du garage (20 A)', 20, 5],
      ['éclairage du jardin (10 A)', 10, 3],
      ["éclairage de l'allée (16 A)", 16, 3],
      ['atelier (prises 20 A)', 20, 5],
      ['pompe de puits (16 A)', 16, 5]
    ]);
    const L = pick([20, 30, 40, 50, 60]);
    const minS = I > 20 ? 4 : I > 16 ? 2.5 : 1.5;
    const sections = [1.5, 2.5, 4, 6, 10];
    const du = s => ((2 * 0.0225 * L * I) / s / 230) * 100;
    const r = sections.find(s => s >= minS && du(s) <= lim);
    const f = x => String(x).replace('.', ',');
    return q(
      `Liaison de ${L} m (monophasé 230 V, cos φ = 1) pour ${n}. Chute de tension max ${lim} %. Quelle section minimale ?`,
      [
        f(r) + ' mm²',
        ...sections
          .filter(s => s !== r)
          .slice(0, 3)
          .map(s => f(s) + ' mm²')
      ],
      `ΔU % = 2 × 0,0225 × ${L} × ${I} / S / 230 × 100 → ${sections
        .filter(s => s >= minS)
        .map(s => `${f(s)} mm² : ${f(Math.round(du(s) * 10) / 10)} %`)
        .join(' ; ')}. La plus petite section qui respecte ${lim} % (et le calibre) : ${f(r)} mm².`
    );
  }
});

// --- IP, efficacité lumineuse, calibre de multimètre ---
const IP1 = [
  'non protégé contre les corps solides',
  'protégé contre les corps solides > 50 mm (le dos de la main)',
  'protégé contre les corps solides > 12,5 mm (les doigts)',
  'protégé contre les corps solides > 2,5 mm (outils)',
  'protégé contre les corps solides > 1 mm (fils)',
  'protégé contre les poussières (pas de dépôt nuisible)',
  'totalement étanche aux poussières'
];
const IP2 = [
  "non protégé contre l'eau",
  "protégé contre les chutes verticales de gouttes d'eau",
  "protégé contre les gouttes d'eau jusqu'à 15° de la verticale",
  "protégé contre la pluie (jusqu'à 60° de la verticale)",
  "protégé contre les projections d'eau de toutes directions",
  "protégé contre les jets d'eau à la lance",
  'protégé contre les paquets de mer / jets puissants',
  "protégé contre l'immersion temporaire",
  "protégé contre l'immersion prolongée"
];
Object.assign(GENS, {
  ipCode() {
    const a = ri(1, 6),
      b = ri(0, 8),
      first = Math.random() < 0.5;
    if (first)
      return q(
        `Indice de protection IP${a}${b} : que signifie le premier chiffre « ${a} » ?`,
        [IP1[a], ...shuf(IP1.filter((_, k) => k !== a)).slice(0, 3)],
        `1er chiffre = corps solides (0 à 6), 2e chiffre = eau (0 à 8). IP${a}${b} : ${IP1[a]}, ${IP2[b]}.`
      );
    return q(
      `Indice de protection IP${a}${b} : que signifie le deuxième chiffre « ${b} » ?`,
      [IP2[b], ...shuf(IP2.filter((_, k) => k !== b)).slice(0, 3)],
      `1er chiffre = corps solides (0 à 6), 2e chiffre = eau (0 à 8). IP${a}${b} : ${IP1[a]}, ${IP2[b]}.`
    );
  },
  lumen() {
    const [P, eff] = pick([
      [5, 100],
      [7, 100],
      [9, 90],
      [10, 100],
      [12, 100],
      [15, 80],
      [60, 12],
      [40, 12],
      [20, 60],
      [36, 90],
      [18, 75],
      [11, 80]
    ]);
    const lm = P * eff;
    return Math.random() < 0.5
      ? num(
          `Une lampe de ${P} W produit ${lm.toLocaleString('fr-FR')} lm. Quelle est son efficacité lumineuse ?`,
          eff,
          'lm/W',
          0.02,
          `Efficacité = flux / puissance = ${lm} ÷ ${P} = ${eff} lm/W.${eff <= 15 ? ' Valeur typique d’une lampe à incandescence.' : eff >= 80 ? ' Valeur typique d’une LED.' : ''}`
        )
      : num(
          `Une lampe a une efficacité de ${eff} lm/W et consomme ${P} W. Quel flux lumineux produit-elle ?`,
          lm,
          'lm',
          0.02,
          `Flux = efficacité × puissance = ${eff} × ${P} = ${lm} lm.`
        );
  },
  calibreMulti() {
    const cal = [
      [0.2, '200 mV'],
      [2, '2 V'],
      [20, '20 V'],
      [200, '200 V'],
      [600, '600 V']
    ];
    const [v, what] = pick([
      [1.5, 'une pile AA (1,5 V)'],
      [9, 'une pile 9 V'],
      [12, 'une batterie de 12 V'],
      [24, 'une alimentation 24 V'],
      [230, 'une prise 230 V'],
      [400, 'deux phases (400 V)'],
      [0.1, 'un capteur qui délivre environ 100 mV'],
      [3.6, 'une batterie lithium 3,6 V'],
      [48, 'un bus 48 V continu'],
      [5, 'un chargeur USB 5 V']
    ]);
    const ok = cal.find(c => c[0] > v);
    return q(
      `Multimètre à calibres manuels (200 mV, 2 V, 20 V, 200 V, 600 V). Pour mesurer ${what}, quel calibre choisir ?`,
      [
        ok[1],
        ...cal
          .filter(c => c !== ok)
          .map(c => c[1])
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
      ],
      `On prend le plus petit calibre supérieur à la valeur attendue : ${ok[1]}. Trop petit = « 1 » ou « OL » à l'écran ; trop grand = mesure peu précise. Dans le doute, on commence par le plus grand calibre.`
    );
  }
});

// --- photovoltaïque, IRVE, GTB ---
Object.assign(GENS, {
  pvVoc() {
    const n = ri(8, 16),
      voc = pick([37.5, 38.2, 40.1, 41.4, 44.6, 49.5]),
      c = pick([0.27, 0.28, 0.29, 0.3, 0.32]);
    const v = +(n * voc * (1 + (c / 100) * 35)).toFixed(1);
    return num(
      `Chaîne de ${n} modules, Voc = ${fr(voc)} V à 25 °C, coefficient de Voc = −${fr(c)} %/°C. Tension à vide de la chaîne à −10 °C ?`,
      v,
      'V',
      0.02,
      `À −10 °C, il fait 35 °C de moins qu'en STC : la tension monte de ${fr(c)} × 35 = ${fr(c * 35, 1)} %. ${n} × ${fr(voc)} × ${fr(1 + (c / 100) * 35, 4)} ≈ ${fr(v)} V.`
    );
  },
  pvNb() {
    const um = pick([500, 550, 600, 800, 1000]),
      voc = pick([37.5, 40.1, 41.4, 44.6, 49.5]),
      c = 0.3,
      vf = voc * (1 + (c / 100) * 35),
      n = Math.floor(um / vf);
    return num(
      `Onduleur : tension d'entrée maximale ${um} V. Modules : Voc = ${fr(voc)} V à 25 °C, +10,5 % à −10 °C. Combien de modules au maximum dans une chaîne ?`,
      n,
      'modules',
      0,
      `Voc à −10 °C = ${fr(voc)} × 1,105 ≈ ${fr(vf, 1)} V. ${um} ÷ ${fr(vf, 1)} = ${fr(um / vf, 2)} → ${n} modules (on arrondit toujours en dessous).`
    );
  },
  pvAuto() {
    const P = pick([3000, 3600, 4200, 4500, 5400, 6000]),
      a = pick([0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7]),
      A = Math.round(P * a),
      C = pick([5000, 6000, 7000, 8000]);
    return Math.random() < 0.5
      ? num(
          `L'installation a produit ${P.toLocaleString('fr-FR')} kWh, dont ${A.toLocaleString('fr-FR')} kWh consommés sur place. Taux d'autoconsommation ?`,
          Math.round(a * 100),
          '%',
          0.02,
          `${A} ÷ ${P} = ${fr(a, 2)} → ${Math.round(a * 100)} %.`
        )
      : num(
          `Le foyer consomme ${C.toLocaleString('fr-FR')} kWh par an, dont ${A.toLocaleString('fr-FR')} kWh viennent de ses panneaux. Taux d'autoproduction ?`,
          +((A / C) * 100).toFixed(1),
          '%',
          0.02,
          `Autoproduction = autoconsommé ÷ consommé = ${A} ÷ ${C} ≈ ${fr((A / C) * 100, 1)} %.`
        );
  },
  pvProd2() {
    const n = ri(6, 20),
      wc = pick([375, 400, 425, 450, 500]),
      pr = pick([1000, 1100, 1200, 1300, 1400]),
      kwc = (n * wc) / 1000,
      e = Math.round(kwc * pr);
    return num(
      `${n} modules de ${wc} Wc, productible ${pr.toLocaleString('fr-FR')} kWh/kWc/an. Production annuelle ?`,
      e,
      'kWh',
      0.02,
      `Puissance : ${n} × ${wc} = ${fr(kwc, 2)} kWc ; ${fr(kwc, 2)} × ${pr} ≈ ${e.toLocaleString('fr-FR')} kWh.`
    );
  },
  pvStr() {
    const s = ri(6, 12),
      p = ri(1, 3),
      vm = pick([31.2, 33.6, 34.5, 37.1]),
      im = pick([10.4, 11.2, 12.1, 13.4]);
    const k = ri(0, 2);
    if (k === 0)
      return num(
        `${p} chaîne${p > 1 ? 's' : ''} de ${s} modules en parallèle. Vmpp d'un module = ${fr(vm)} V. Tension de fonctionnement du champ ?`,
        +(s * vm).toFixed(1),
        'V',
        0.01,
        `En série les tensions s'additionnent : ${s} × ${fr(vm)} = ${fr(s * vm, 1)} V. Le parallèle ne change pas la tension.`
      );
    if (k === 1)
      return num(
        `${p} chaîne${p > 1 ? 's' : ''} de ${s} modules en parallèle. Impp d'un module = ${fr(im)} A. Courant du champ ?`,
        +(p * im).toFixed(1),
        'A',
        0.01,
        `En parallèle les courants s'additionnent : ${p} × ${fr(im)} = ${fr(p * im, 1)} A.`
      );
    return num(
      `${p} chaîne${p > 1 ? 's' : ''} de ${s} modules (Vmpp ${fr(vm)} V, Impp ${fr(im)} A). Puissance du champ ?`,
      Math.round(s * vm * p * im),
      'W',
      0.02,
      `U = ${s} × ${fr(vm)} = ${fr(s * vm, 1)} V ; I = ${p} × ${fr(im)} = ${fr(p * im, 1)} A ; P = U × I ≈ ${Math.round(s * vm * p * im)} W.`
    );
  },
  irveTemps() {
    const cap = pick([40, 50, 60, 75, 82]),
      a = pick([10, 20, 30]),
      b = pick([80, 90, 100]),
      P = pick([3.7, 7.4, 11, 22]);
    const E = (cap * (b - a)) / 100,
      Ee = E / 0.9,
      h = +(Ee / P).toFixed(1);
    return num(
      `Batterie de ${cap} kWh, recharge de ${a} % à ${b} % sur ${fr(P)} kW, avec 10 % de pertes. Durée (en heures) ?`,
      h,
      'h',
      0.04,
      `Énergie batterie : ${cap} × ${fr((b - a) / 100, 2)} = ${fr(E, 1)} kWh ; avec pertes : ${fr(E, 1)} ÷ 0,9 = ${fr(Ee, 1)} kWh ; ${fr(Ee, 1)} ÷ ${fr(P)} ≈ ${fr(h, 1)} h.`
    );
  },
  irveI() {
    const [P, tri] = pick([
        [3.7, 0],
        [7.4, 0],
        [11, 1],
        [22, 1],
        [4.6, 0]
      ]),
      I = tri ? (P * 1000) / (Math.sqrt(3) * 400) : (P * 1000) / 230;
    return num(
      `Quel courant appelle une recharge de ${fr(P)} kW en ${tri ? 'triphasé 400 V' : 'monophasé 230 V'} (cos φ = 1) ?`,
      +I.toFixed(1),
      'A',
      0.03,
      tri
        ? `I = P ÷ (√3 × U) = ${P * 1000} ÷ (1,732 × 400) ≈ ${fr(I, 1)} A par phase.`
        : `I = P ÷ U = ${P * 1000} ÷ 230 ≈ ${fr(I, 1)} A.`
    );
  },
  irveCout() {
    const km = pick([8000, 10000, 12000, 15000, 20000]),
      c = pick([15, 16, 17, 18, 20]),
      pr = pick([0.2, 0.21, 0.25, 0.27]);
    const e = (km / 100) * c,
      cost = Math.round(e * pr);
    return num(
      `On roule ${km.toLocaleString('fr-FR')} km par an, la voiture consomme ${c} kWh/100 km, le kWh coûte ${fr(pr)} €. Coût annuel de la recharge ?`,
      cost,
      '€',
      0.02,
      `Énergie : ${km / 100} × ${c} = ${e.toLocaleString('fr-FR')} kWh ; × ${fr(pr)} € ≈ ${cost} €.`
    );
  },
  irvePwm() {
    const d = pick([10, 16, 20, 25, 30, 40, 50, 53]),
      I = +(d * 0.6).toFixed(1);
    return Math.random() < 0.5
      ? num(
          `La borne envoie un signal PWM à ${d} % sur le fil CP. Courant maximal autorisé ?`,
          I,
          'A',
          0.02,
          `Courant = rapport cyclique × 0,6 = ${d} × 0,6 = ${fr(I, 1)} A.`
        )
      : num(
          `La borne veut autoriser ${fr(I, 1)} A. Quel rapport cyclique PWM sur le fil CP ?`,
          d,
          '%',
          0.03,
          `Rapport cyclique = courant ÷ 0,6 = ${fr(I, 1)} ÷ 0,6 = ${d} %.`
        );
  },
  irveSec() {
    const L = [
      q(
        'Prise renforcée pour la voiture : protection et section ?',
        [
          'Disjoncteur 20 A, 2,5 mm²',
          'Disjoncteur 16 A, 1,5 mm²',
          'Disjoncteur 32 A, 2,5 mm²',
          'Disjoncteur 10 A, 1,5 mm²'
        ],
        'La prise renforcée charge à 16 A pendant des heures : circuit dédié 2,5 mm² protégé par 20 A.'
      ),
      q(
        'Wallbox 7,4 kW à 15 m du tableau : protection et section les plus courantes ?',
        [
          'Disjoncteur 32 A, 6 mm²',
          'Disjoncteur 32 A, 2,5 mm²',
          'Disjoncteur 20 A, 1,5 mm²',
          'Disjoncteur 16 A, 10 mm²'
        ],
        "32 A en 6 mm² ; 10 mm² si la longueur l'impose."
      ),
      q(
        'La borne intègre la détection 6 mA DC. Quel différentiel 30 mA ?',
        ['Type A', 'Type AC', 'Aucun', 'Type B obligatoirement'],
        'Avec détection DC dans la borne, un type A suffit.'
      ),
      q(
        "La borne n'intègre PAS la détection des fuites continues. Quel différentiel 30 mA ?",
        ['Type B', 'Type AC', 'Type A', 'Aucun'],
        'Sans détection des fuites continues dans la borne, seul un différentiel de type B voit ces fuites ; un type A pourrait être aveuglé.'
      ),
      q(
        "Pourquoi une borne de 7,4 kW peut faire sauter le disjoncteur d'abonné le soir ?",
        [
          'La puissance souscrite est dépassée',
          'Le câble est trop gros',
          'La borne est en courant continu',
          "Le Linky n'aime pas les voitures"
        ],
        'On délestera ou on pilotera la charge.'
      )
    ];
    return pick(L);
  },
  daliL() {
    const n = ri(40, 400),
      l = Math.ceil(n / 64);
    return num(
      `Un plateau de bureaux compte ${n} luminaires DALI. Combien de lignes DALI au minimum (64 adresses par ligne) ?`,
      l,
      'lignes',
      0,
      `${n} ÷ 64 = ${fr(n / 64, 2)} → ${l} ligne${l > 1 ? 's' : ''}.`
    );
  },
  knxAdr() {
    const z = ri(1, 9),
      l = ri(1, 9),
      p = ri(1, 60),
      k = ri(0, 2),
      lab = ['la zone', 'la ligne', 'le numéro du participant'][k],
      ans = [z, l, p][k];
    const opts = [...new Set([ans, z, l, p, ans + 1, Math.max(1, ans - 1)])].slice(0, 4).map(String);
    return q(
      `Adresse physique KNX ${z}.${l}.${p} : quel est ${lab} ?`,
      [String(ans), ...opts.filter(x => x !== String(ans))].slice(0, 4),
      `Adresse physique = zone.ligne.participant : zone ${z}, ligne ${l}, participant ${p}.`
    );
  },
  gtbEco() {
    const n = ri(10, 80),
      w = pick([18, 24, 36, 40, 58]),
      h = pick([1, 2, 3, 4]),
      j = pick([220, 230, 250]),
      e = Math.round((n * w * h * j) / 1000);
    return num(
      `${n} luminaires de ${w} W restent allumés ${h} h de trop par jour, ${j} jours par an. Combien de kWh la détection de présence peut-elle économiser ?`,
      e,
      'kWh',
      0.02,
      `${n} × ${w} = ${n * w} W = ${fr((n * w) / 1000, 2)} kW ; × ${h} h × ${j} j ≈ ${e.toLocaleString('fr-FR')} kWh.`
    );
  },
  co2() {
    const [v, a] = pick([
      [420, 0],
      [650, 0],
      [780, 0],
      [1100, 1],
      [1300, 1],
      [1600, 2],
      [2100, 2]
    ]);
    const A = [
      "Rien : l'air est bon",
      'Augmenter la ventilation',
      'Air très confiné : ventiler fortement ou aérer'
    ];
    return q(
      `Une sonde de salle de réunion mesure ${v} ppm de CO2. Que doit faire la GTB ?`,
      [A[a], ...A.filter((_, i) => i !== a), 'Couper le chauffage'],
      "Repères : environ 420 ppm dehors ; au-delà d'environ 1 000 ppm l'air devient confiné ; au-delà de 1 500 ppm il faut vraiment renouveler l'air."
    );
  }
});
