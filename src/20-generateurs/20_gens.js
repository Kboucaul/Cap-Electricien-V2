/**
 * Générateurs de calculs
 *
 * Exercices de calcul générés à l'infini (GENS), avec correction détaillée.
 */

const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const rd = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const fr = (x, d = 2) => String(rd(x, d)).replace('.', ',');
const GENS = {
  ohm() {
    const k = ri(0, 2);
    if (k === 0) {
      const R = pick([10, 15, 22, 33, 47, 56, 68, 82, 100, 120, 150, 220, 230, 330, 470]),
        I = pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2]);
      return num(
        `Une résistance de ${R} Ω est traversée par ${fr(I)} A. Calcule la tension U à ses bornes.`,
        R * I,
        'V',
        0.01,
        `U = R × I = ${R} × ${fr(I)} = ${fr(R * I)} V.`
      );
    }
    if (k === 1) {
      const U = pick([5, 9, 12, 24, 48, 110, 230]),
        R = pick([5, 10, 12, 20, 24, 40, 46, 50, 60, 80, 100, 115]);
      return num(
        `Un récepteur de ${R} Ω est alimenté sous ${U} V. Calcule le courant I.`,
        U / R,
        'A',
        0.02,
        `I = U / R = ${U} / ${R} ≈ ${fr(U / R)} A.`
      );
    }
    const U = pick([12, 24, 48, 230, 400]),
      I = pick([0.5, 1, 2, 2.5, 4, 5, 8, 10, 16]);
    return num(
      `Sous ${U} V, un appareil absorbe ${fr(I)} A. Calcule sa résistance R.`,
      U / I,
      'Ω',
      0.02,
      `R = U / I = ${U} / ${fr(I)} = ${fr(U / I)} Ω.`
    );
  },
  serie() {
    const a = ri(1, 9) * 10,
      b = ri(1, 9) * 10,
      c = ri(1, 9) * 5;
    return num(
      `Trois résistances de ${a} Ω, ${b} Ω et ${c} Ω sont en série. Résistance équivalente ?`,
      a + b + c,
      'Ω',
      0.001,
      `En série on additionne : ${a} + ${b} + ${c} = ${a + b + c} Ω.`
    );
  },
  para() {
    const a = pick([10, 12, 15, 20, 30, 40, 47, 50, 60, 80, 100, 120, 150, 220]),
      b = pick([10, 12, 15, 20, 30, 40, 47, 50, 60, 80, 100, 120, 150, 220]);
    const r = (a * b) / (a + b);
    return num(
      `Deux résistances de ${a} Ω et ${b} Ω sont en parallèle. Résistance équivalente ?`,
      r,
      'Ω',
      0.02,
      `Réq = (R1 × R2)/(R1 + R2) = ${a * b} / ${a + b} ≈ ${fr(r)} Ω.`
    );
  },
  conv() {
    const c = pick([
      [
        () => {
          const v = pick([30, 300, 500, 10, 75]);
          return [`Convertis ${v} mA en A.`, v / 1000, 'A', `${v} ÷ 1 000 = ${fr(v / 1000, 3)} A.`];
        }
      ],
      [
        () => {
          const v = pick([2.2, 4.7, 10, 1.5]);
          return [`Convertis ${fr(v)} kΩ en Ω.`, v * 1000, 'Ω', `${fr(v)} × 1 000 = ${v * 1000} Ω.`];
        }
      ],
      [
        () => {
          const v = pick([3.5, 2.3, 7.36, 0.75]);
          return [`Convertis ${fr(v)} kW en W.`, v * 1000, 'W', `× 1 000.`];
        }
      ],
      [
        () => {
          const v = pick([1500, 2500, 800]);
          return [`Convertis ${v} W en kW.`, v / 1000, 'kW', `÷ 1 000.`];
        }
      ],
      [
        () => {
          const v = pick([0.5, 2, 20]);
          return [`Convertis ${fr(v)} MΩ en Ω.`, v * 1e6, 'Ω', `× 1 000 000.`];
        }
      ]
    ])[0]();
    return num(c[0], c[1], c[2], 0.001, c[3]);
  },
  resistivite() {
    const L = pick([10, 15, 20, 25, 30, 40, 50, 75, 100]),
      S = pick([1.5, 2.5, 4, 6, 10]);
    const r = (0.017 * 2 * L) / S;
    return num(
      `Câble cuivre de ${L} m (aller + retour = ${2 * L} m), section ${fr(S)} mm², ρ = 0,017 Ω·mm²/m. Résistance totale ?`,
      r,
      'Ω',
      0.03,
      `R = ρ × L / S = 0,017 × ${2 * L} / ${fr(S)} ≈ ${fr(r, 3)} Ω.`
    );
  },
  pui() {
    const U = pick([12, 24, 48, 230]),
      I = pick([0.5, 1, 1.5, 2, 3, 4.5, 6, 8, 10, 13, 16]);
    return num(
      `Un appareil sous ${U} V absorbe ${fr(I)} A (cos φ = 1). Puissance ?`,
      U * I,
      'W',
      0.01,
      `P = U × I = ${U} × ${fr(I)} = ${fr(U * I)} W.`
    );
  },
  courantP() {
    const [n, P] = pick([
      ['un four', 3000],
      ['un lave-linge', 2200],
      ['un radiateur', 1500],
      ['un chauffe-eau', 2400],
      ['une plaque', 6900],
      ['une bouilloire', 2000]
    ]);
    return num(
      `Quel courant absorbe ${n} de ${P} W sous 230 V ?`,
      P / 230,
      'A',
      0.02,
      `I = P / U = ${P} / 230 ≈ ${fr(P / 230, 1)} A.`
    );
  },
  energie() {
    const P = pick([10, 60, 100, 500, 750, 1000, 1500, 2000, 2400, 3000]),
      h = pick([1, 2, 3, 4, 5, 6, 8, 10]),
      m = pick([0, 15, 30, 45]);
    const t = h + m / 60;
    return num(
      `Un appareil de ${P} W fonctionne ${h} h${m ? ' ' + m + ' min' : ''}. Énergie consommée en kWh ?`,
      (P * t) / 1000,
      'kWh',
      0.02,
      `E = P × t = ${fr(P / 1000, 3)} kW × ${fr(t)} h = ${fr((P * t) / 1000, 3)} kWh.${m ? ' (30 min = 0,5 h !)' : ''}`
    );
  },
  cout() {
    const E = pick([90, 120, 180, 250, 320, 380, 450, 600, 750]),
      p = pick([0.2, 0.22, 0.25, 0.27, 0.3]);
    return num(
      `Un logement consomme ${E} kWh dans le mois, le kWh coûte ${fr(p)} €. Coût de l'énergie ?`,
      E * p,
      '€',
      0.01,
      `${E} × ${fr(p)} = ${fr(E * p)} €.`
    );
  },
  rendement() {
    const Pa = pick([500, 800, 1000, 1500, 2000, 2500, 4000, 5000]),
      eta = pick([0.7, 0.75, 0.8, 0.85, 0.9, 0.95]);
    const Pu = Pa * eta;
    return num(
      `Un moteur absorbe ${Pa} W et fournit ${Pu} W mécaniques. Rendement en % ?`,
      eta * 100,
      '%',
      0.01,
      `η = Pu / Pa = ${Pu} / ${Pa} = ${fr(eta)} soit ${eta * 100} %.`
    );
  },
  joule() {
    const R = pick([0.05, 0.1, 0.2, 0.3, 0.5, 1]),
      I = pick([5, 10, 16, 20, 25, 32]);
    return num(
      `Un câble de résistance ${fr(R)} Ω est parcouru par ${I} A. Pertes par effet Joule ?`,
      R * I * I,
      'W',
      0.01,
      `P = R × I² = ${fr(R)} × ${I}² = ${fr(R * I * I)} W.`
    );
  },
  crete() {
    const U = pick([6, 12, 24, 48, 110, 127, 230, 400]);
    return num(
      `Une tension sinusoïdale vaut ${U} V efficaces. Valeur maximale ?`,
      U * Math.SQRT2,
      'V',
      0.02,
      `Umax = U × √2 = ${U} × 1,414 ≈ ${fr(U * Math.SQRT2, 1)} V.`
    );
  },
  periode() {
    const f = pick([20, 25, 40, 50, 60, 100, 125, 200, 250, 400, 500, 1000]);
    return num(
      `Un signal a une fréquence de ${f} Hz. Sa période en millisecondes ?`,
      1000 / f,
      'ms',
      0.02,
      `T = 1 / f = 1 / ${f} s = ${fr(1000 / f)} ms.`
    );
  },
  cosphi() {
    const U = 230,
      I = pick([2, 3, 4, 5, 6, 8, 10, 12]),
      c = pick([0.6, 0.7, 0.75, 0.8, 0.85, 0.9]);
    return num(
      `Un moteur monophasé absorbe ${I} A sous 230 V avec cos φ = ${fr(c)}. Puissance active ?`,
      U * I * c,
      'W',
      0.02,
      `P = U × I × cos φ = 230 × ${I} × ${fr(c)} = ${fr(U * I * c)} W.`
    );
  },
  tri() {
    const I = pick([3, 5, 6, 8, 10, 12, 16, 20, 25]),
      c = pick([0.75, 0.8, 0.82, 0.85, 0.88]);
    const P = 400 * I * Math.sqrt(3) * c;
    return num(
      `Moteur triphasé 400 V, I = ${I} A, cos φ = ${fr(c)}. Puissance active ?`,
      P,
      'W',
      0.02,
      `P = U × I × √3 × cos φ = 400 × ${I} × 1,732 × ${fr(c)} ≈ ${Math.round(P)} W.`
    );
  },
  triV() {
    const V = pick([127, 230, 400]);
    return num(
      `En triphasé, la tension simple vaut ${V} V. Tension composée ?`,
      V * Math.sqrt(3),
      'V',
      0.02,
      `U = V × √3 = ${V} × 1,732 ≈ ${Math.round(V * Math.sqrt(3))} V.`
    );
  },
  contin() {
    const L = pick([10, 12, 15, 18, 20, 25, 30, 35, 40]),
      S = pick([1.5, 2.5, 4]);
    const r = (0.017 * 2 * L) / S;
    return num(
      `Contrôle de continuité : câble ${fr(S)} mm² de ${L} m (aller-retour ${2 * L} m). Valeur théorique ? (ρ = 0,017)`,
      r,
      'Ω',
      0.04,
      `R = 0,017 × ${2 * L} / ${fr(S)} ≈ ${fr(r, 2)} Ω. Une valeur de plusieurs ohms signalerait un mauvais contact.`
    );
  },
  isolR() {
    const v = pick([0.08, 0.3, 0.45, 0.6, 2, 45, 250]);
    const ok = v >= 0.5;
    return q(
      `Mesure d'isolement sous 500 V d'un circuit 230 V : ${fr(v)} MΩ. Conclusion ?`,
      ok
        ? [
            'Conforme (≥ 0,5 MΩ)',
            "Non conforme, défaut d'isolement",
            'Il faut refaire la mesure sous tension',
            'La mesure est impossible'
          ]
        : [
            "Non conforme, défaut d'isolement",
            'Conforme (≥ 0,5 MΩ)',
            'Il faut refaire la mesure sous tension',
            'Conforme car > 0'
          ],
      'Le minimum réglementaire est 0,5 MΩ sous 500 V continu.'
    );
  },
  echelle() {
    const e = pick([10, 20, 25, 50, 100]),
      d = pick([1.5, 2, 3, 4.5, 5, 6, 7.5, 8, 12]);
    return num(
      `Sur un plan au 1/${e}, une longueur mesure ${fr(d)} cm. Longueur réelle en mètres ?`,
      (d * e) / 100,
      'm',
      0.01,
      `${fr(d)} × ${e} = ${fr(d * e)} cm = ${fr((d * e) / 100)} m.`
    );
  },
  calibreDj() {
    const [s, c] = pick([
      ['1,5', '16 A'],
      ['2,5', '20 A'],
      ['4', '25 A'],
      ['6', '32 A']
    ]);
    return q(
      `Quel est le calibre maximal du disjoncteur protégeant un circuit en ${s} mm² cuivre (logement) ?`,
      [
        c,
        ...['10 A', '16 A', '20 A', '25 A', '32 A', '40 A']
          .filter(x => x !== c)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
      ],
      'Retiens : 1,5 → 16 A ; 2,5 → 20 A ; 4 → 25 A ; 6 → 32 A.'
    );
  },
  chute() {
    const L = pick([10, 15, 20, 25, 30, 35, 40, 50]),
      S = pick([1.5, 2.5, 4]),
      I = pick([6, 8, 10, 13, 16]);
    const du = (2 * 0.0225 * L * I) / S;
    return num(
      `Monophasé : câble ${fr(S)} mm² de ${L} m, I = ${I} A, cos φ = 1, ρ = 0,0225. Chute de tension en % de 230 V ?`,
      (du / 230) * 100,
      '%',
      0.03,
      `ΔU = 2 × 0,0225 × ${L} × ${I} / ${fr(S)} = ${fr(du)} V ; ${fr(du)} / 230 × 100 ≈ ${fr(du / 2.3, 1)} %. Limite : 3 % éclairage, 5 % autres.`
    );
  },
  sectionChoix() {
    const [a, c] = pick([
      ['un lave-linge', '2,5 mm² – 20 A, circuit dédié'],
      ['une plaque de cuisson 7 kW', '6 mm² – 32 A, circuit dédié'],
      ['6 points lumineux', '1,5 mm² – 16 A'],
      ['un four', '2,5 mm² – 20 A, circuit dédié'],
      ["10 prises d'un séjour et d'une chambre", '2,5 mm² – 20 A'],
      ['une VMC', '1,5 mm² – 2 A'],
      ['un chauffe-eau 3 000 W', '2,5 mm² – 20 A, circuit dédié']
    ]);
    const all = [
      '2,5 mm² – 20 A, circuit dédié',
      '6 mm² – 32 A, circuit dédié',
      '1,5 mm² – 16 A',
      '2,5 mm² – 20 A',
      '1,5 mm² – 2 A',
      '4 mm² – 40 A'
    ];
    return q(
      `Quel circuit pour ${a} ?`,
      [
        c,
        ...all
          .filter(x => x !== c)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
      ],
      {
        'un lave-linge':
          'Gros appareil électroménager : un circuit spécialisé par appareil, en 2,5 mm² protégé par 20 A.',
        'une plaque de cuisson 7 kW':
          '7 kW en monophasé ≈ 32 A : circuit spécialisé en 6 mm² protégé par 32 A.',
        '6 points lumineux': 'Éclairage : 1,5 mm² protégé par 16 A, 8 points lumineux maximum par circuit.',
        'un four': 'Le four a son circuit spécialisé en 2,5 mm² protégé par 20 A.',
        "10 prises d'un séjour et d'une chambre":
          'Plus de 8 prises : il faut du 2,5 mm² protégé par 20 A (12 prises maximum).',
        'une VMC': 'La VMC a un circuit dédié protégé à 2 A (1,5 mm²).',
        'un chauffe-eau 3 000 W':
          '3 000 W ≈ 13 A : circuit dédié en 2,5 mm² protégé par 20 A, souvent via un contacteur jour/nuit.'
      }[a] || ''
    );
  },
  nbId() {
    const n = ri(6, 26);
    const r = Math.max(2, Math.ceil(n / 8));
    return num(
      `Un logement compte ${n} circuits. Combien d'interrupteurs différentiels 30 mA au minimum ?`,
      r,
      'ID',
      0,
      `8 circuits max par ID et au moins 2 ID : max(2, ${n}/8 arrondi au-dessus) = ${r}.`
    );
  },
  prisesCircuit() {
    const n = ri(9, 40);
    const r = Math.ceil(n / 12);
    return num(
      `Il faut alimenter ${n} prises (hors cuisine) en circuits 20 A / 2,5 mm². Combien de circuits au minimum ?`,
      r,
      'circuits',
      0,
      `12 prises max par circuit : ${n} / 12 arrondi au-dessus = ${r}.`
    );
  },
  vitesse() {
    const p = ri(1, 4),
      f = 50;
    return num(
      `Moteur asynchrone à ${p} paire${p > 1 ? 's' : ''} de pôles en ${f} Hz. Vitesse de synchronisme en tr/min ?`,
      (60 * f) / p,
      'tr/min',
      0.001,
      `ns = f / p = ${f}/${p} tr/s × 60 = ${(60 * f) / p} tr/min.`
    );
  },
  thermique() {
    const Pu = pick([1.5, 2.2, 3, 4, 5.5]),
      eta = pick([0.8, 0.85]),
      c = pick([0.8, 0.85]);
    const I = (Pu * 1000) / (eta * Math.sqrt(3) * 400 * c);
    return num(
      `Moteur triphasé 400 V : Pu = ${fr(Pu)} kW, η = ${fr(eta)}, cos φ = ${fr(c)}. Calcule le courant absorbé (réglage du relais thermique).`,
      I,
      'A',
      0.03,
      `Pa = Pu / η = ${fr((Pu * 1000) / eta, 0)} W ; I = Pa / (√3 × U × cos φ) ≈ ${fr(I, 1)} A.`
    );
  },
  contact() {
    const U = pick([25, 50, 100, 230, 400]),
      R = pick([500, 1000, 1500, 2000, 5000]);
    const I = (U / R) * 1000;
    return num(
      `Une personne de résistance ${R} Ω touche une masse sous ${U} V. Courant traversant (en mA) ?`,
      I,
      'mA',
      0.01,
      `I = U / R = ${U} / ${R} = ${fr(I / 1000, 3)} A = ${fr(I, 1)} mA. ${I >= 30 ? 'Au-delà de 30 mA : danger vital !' : I >= 10 ? 'Au-delà de 10 mA : non-lâcher.' : ''}`
    );
  },
  pv() {
    const k = pick([1.5, 3, 4.5, 6, 9, 12]),
      y = pick([900, 1000, 1100, 1200, 1300, 1400]);
    return num(
      `Une installation photovoltaïque de ${fr(k)} kWc produit ${y} kWh par kWc et par an. Production annuelle ?`,
      k * y,
      'kWh',
      0.01,
      `${fr(k)} × ${y} = ${fr(k * y, 0)} kWh/an.`
    );
  },
  eco() {
    const n = pick([6, 10, 20]),
      a = pick([50, 60]),
      b = pick([6, 7, 8]),
      h = pick([1000, 1500, 2000]);
    const e = ((n * (a - b) * h) / 1000) * 0.25;
    return num(
      `On remplace ${n} lampes de ${a} W par des LED de ${b} W, allumées ${h} h par an. Économie annuelle à 0,25 €/kWh ?`,
      e,
      '€',
      0.02,
      `Économie = ${n} × (${a} − ${b}) W × ${h} h = ${fr((n * (a - b) * h) / 1000, 1)} kWh × 0,25 = ${fr(e)} €.`
    );
  },
  bruit() {
    const v = pick([75, 82, 88]);
    const a =
      v < 80
        ? 'Aucune obligation particulière'
        : v < 85
          ? 'Protections mises à disposition (port conseillé)'
          : 'Port des protections auditives obligatoire';
    return q(
      `Le niveau sonore sur le chantier est de ${v} dB(A). Que prévoit la réglementation ?`,
      [
        a,
        ...[
          'Aucune obligation particulière',
          'Protections mises à disposition (port conseillé)',
          'Port des protections auditives obligatoire',
          'Arrêt immédiat du chantier'
        ].filter(x => x !== a)
      ],
      'Seuils : 80 dB(A) mise à disposition, 85 dB(A) port obligatoire, 87 dB(A) valeur limite.'
    );
  },
  pct() {
    const v = pick([80, 120, 200, 250, 480, 650, 1200, 2500]),
      p = pick([5.5, 10, 15, 20, 25]);
    const up = Math.random() < 0.5;
    return num(
      up
        ? `Un devis de ${v} € HT avec TVA à ${fr(p)} %. Prix TTC ?`
        : `Un article à ${v} € bénéficie d'une remise de ${fr(p)} %. Nouveau prix ?`,
      up ? v * (1 + p / 100) : v * (1 - p / 100),
      '€',
      0.005,
      up
        ? `${v} × ${fr(1 + p / 100, 3)} = ${fr(v * (1 + p / 100))} €.`
        : `${v} × ${fr(1 - p / 100, 3)} = ${fr(v * (1 - p / 100))} €.`
    );
  },
  regle3() {
    const a = pick([5, 10, 20, 25, 50]),
      pa = pick([4, 6.5, 8, 12, 18, 30]),
      b = pick([15, 30, 35, 40, 60, 75, 100, 150]);
    return num(
      `${a} m de câble coûtent ${fr(pa)} €. Combien coûtent ${b} m ?`,
      (pa * b) / a,
      '€',
      0.01,
      `${b} × ${fr(pa)} / ${a} = ${fr((pa * b) / a)} €.`
    );
  },
  aire() {
    const k = ri(0, 2);
    if (k === 0) {
      const L = pick([3.5, 4, 5.2, 6]),
        l = pick([2.5, 3, 3.6]);
      return num(
        `Aire d'une pièce de ${fr(L)} m × ${fr(l)} m ?`,
        L * l,
        'm²',
        0.01,
        `${fr(L)} × ${fr(l)} = ${fr(L * l)} m².`
      );
    }
    if (k === 1) {
      const d = pick([1.38, 1.78, 2.76]);
      const s = (Math.PI * d * d) / 4;
      return num(
        `Un conducteur rond a un diamètre de ${fr(d)} mm. Calcule sa section (π × d² / 4).`,
        s,
        'mm²',
        0.03,
        `S = 3,14 × ${fr(d)}² / 4 ≈ ${fr(s, 1)} mm².`
      );
    }
    const b = pick([3, 4, 6]),
      h = pick([2, 2.5, 5]);
    return num(
      `Aire d'un triangle de base ${b} m et de hauteur ${fr(h)} m ?`,
      (b * h) / 2,
      'm²',
      0.01,
      `b × h / 2 = ${fr((b * h) / 2)} m².`
    );
  },
  pytha() {
    const [a, b] = pick([
      [3, 4],
      [6, 8],
      [2.4, 3.2],
      [5, 12],
      [1.5, 2],
      [0.9, 1.2],
      [1.2, 1.6],
      [1.8, 2.4],
      [2.1, 2.8],
      [0.6, 0.8],
      [1, 2.4]
    ]);
    return num(
      `Une échelle s'appuie contre un mur : pied à ${fr(a)} m du mur, sommet à ${fr(b)} m de haut. Longueur de l'échelle ?`,
      Math.hypot(a, b),
      'm',
      0.01,
      `√(${fr(a)}² + ${fr(b)}²) = ${fr(Math.hypot(a, b))} m.`
    );
  },
  convL() {
    const c = pick([
      ['1 h 45 min', 1.75, 'h'],
      ['2 h 15 min', 2.25, 'h'],
      ['45 min', 0.75, 'h'],
      ['90 min', 1.5, 'h'],
      ['2,5 m²', 25000, 'cm²'],
      ['3 500 mm', 3.5, 'm'],
      ['0,2 m³', 200, 'L']
    ]);
    return num(`Convertis ${c[0]} en ${c[2]}.`, c[1], c[2], 0.001, `${c[0]} = ${fr(c[1], 3)} ${c[2]}.`);
  },
  poids() {
    const m = pick([2, 3, 5, 8, 12, 15, 20, 25, 30, 40, 50]);
    return num(
      `Quel est le poids d'un touret de câble de ${m} kg (g = 9,8 N/kg) ?`,
      m * 9.8,
      'N',
      0.01,
      `P = m × g = ${m} × 9,8 = ${fr(m * 9.8, 1)} N.`
    );
  },
  moy() {
    const a = [ri(8, 16), ri(8, 16), ri(8, 16), ri(8, 16)];
    const m = a.reduce((x, y) => x + y) / 4;
    return num(`Notes : ${a.join(' ; ')}. Moyenne ?`, m, '', 0.001, `(${a.join(' + ')}) / 4 = ${fr(m)}.`);
  }
};
