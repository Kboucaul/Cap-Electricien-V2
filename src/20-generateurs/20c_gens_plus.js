/**
 * Générateurs de calculs (suite) : plus de variété
 *
 * Nouveaux calculs pour les jeux « Calculs », « Tout mélangé » et « Calculs à l'infini » :
 * plusieurs formulations, unités (mA, kΩ, kW…), contextes et inconnues différentes (U, I, R, P…).
 * Ils sont rangés dans m.gens2 pour ne pas changer l'ordre fixe de l'Ascension (qui lit m.gens).
 */

// valeurs « réalistes » de résistances (série E12)
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
const rE12 = (min = 10, max = 1000) =>
  pick(E12.flatMap(v => [v / 10, v, v * 10, v * 100]).filter(v => v >= min && v <= max));
const frx = (x, d = 2) => fr(x, d);
// « 47 Ω, 56 Ω et 39 Ω »
const lst = (a, u) => a.slice(0, -1).map(v => v + ' ' + u).join(', ') + ' et ' + a[a.length - 1] + ' ' + u;

Object.assign(GENS, {
  // ---------- loi d'Ohm : unités, contextes, inconnues ----------
  ohmPlus() {
    const k = ri(0, 6);
    if (k === 0) {
      const R = rE12(100, 4700),
        ImA = pick([2, 5, 8, 10, 12, 15, 20, 25, 30, 40]);
      return num(
        `Une résistance de ${R >= 1000 ? frx(R / 1000) + ' kΩ' : R + ' Ω'} est traversée par ${ImA} mA. Tension à ses bornes ?`,
        (R * ImA) / 1000,
        'V',
        0.02,
        `Attention aux unités : ${ImA} mA = ${frx(ImA / 1000, 3)} A${R >= 1000 ? ` et ${frx(R / 1000)} kΩ = ${R} Ω` : ''}. U = R × I = ${R} × ${frx(ImA / 1000, 3)} = ${frx((R * ImA) / 1000)} V.`
      );
    }
    if (k === 1) {
      const U = pick([5, 9, 12, 24]),
        R = rE12(220, 4700);
      return num(
        `Un circuit de commande en ${U} V a une résistance de ${R >= 1000 ? frx(R / 1000) + ' kΩ' : R + ' Ω'}. Courant en mA ?`,
        (U / R) * 1000,
        'mA',
        0.03,
        `I = U / R = ${U} / ${R} = ${frx(U / R, 4)} A, soit ${frx((U / R) * 1000)} mA (× 1 000).`
      );
    }
    if (k === 2) {
      const [n, R] = pick([
        ['La résistance chauffante d’un radiateur', pick([26.5, 35.3, 52.9])],
        ['La résistance d’une bouilloire', pick([24, 26.5, 22])],
        ['La résistance d’un chauffe-eau', pick([17.6, 21.2, 26.5])],
        ['Le filament d’une lampe', pick([529, 882, 1058])]
      ]);
      return num(
        `${n} vaut ${frx(R, 1)} Ω. Courant absorbé sous 230 V ?`,
        230 / R,
        'A',
        0.02,
        `I = U / R = 230 / ${frx(R, 1)} ≈ ${frx(230 / R)} A.`
      );
    }
    if (k === 3) {
      const U = pick([12, 24, 48, 230]),
        ImA = pick([20, 50, 100, 150, 200, 250, 400, 500]);
      return num(
        `Une bobine de contacteur ${U} V absorbe ${ImA} mA. Sa résistance (en continu) ?`,
        U / (ImA / 1000),
        'Ω',
        0.02,
        `R = U / I = ${U} / ${frx(ImA / 1000, 3)} = ${frx(U / (ImA / 1000), 1)} Ω (on convertit d’abord les mA en A).`
      );
    }
    if (k === 4) {
      const U = pick([6, 12, 24, 48]),
        I = pick([0.5, 1, 1.5, 2, 3]),
        f = pick([2, 3, 4]);
      return num(
        `Sous ${U} V, une résistance absorbe ${frx(I)} A. Quel courant sous ${U * f} V (même résistance) ?`,
        I * f,
        'A',
        0.01,
        `R ne change pas : le courant est proportionnel à la tension. ×${f} sur U → ×${f} sur I : ${frx(I)} × ${f} = ${frx(I * f)} A.`
      );
    }
    if (k === 5) {
      const R = rE12(10, 470),
        U = pick([12, 24, 48, 230]);
      const I = U / R;
      return num(
        `On mesure ${U} V aux bornes d’une résistance et ${frx(I, 3)} A dans le circuit. Valeur de la résistance ?`,
        R,
        'Ω',
        0.02,
        `R = U / I = ${U} / ${frx(I, 3)} ≈ ${R} Ω.`
      );
    }
    const R1 = rE12(10, 100),
      I = pick([0.2, 0.5, 1, 2]);
    return num(
      `Un ampèremètre indique ${frx(I)} A dans une résistance de ${R1} Ω. Que doit indiquer le voltmètre branché à ses bornes ?`,
      R1 * I,
      'V',
      0.01,
      `U = R × I = ${R1} × ${frx(I)} = ${frx(R1 * I)} V.`
    );
  },
  // ---------- associations de résistances ----------
  seriePlus() {
    const n = ri(2, 4),
      R = Array.from({ length: n }, () => rE12(10, 470)),
      Rt = R.reduce((a, b) => a + b, 0),
      k = ri(0, 3);
    if (k === 0)
      return num(
        `${n} résistances en série : ${lst(R, 'Ω')}. Résistance équivalente ?`,
        Rt,
        'Ω',
        0.001,
        `En série on additionne : ${R.join(' + ')} = ${Rt} Ω.`
      );
    if (k === 1) {
      const U = pick([12, 24, 48, 230]);
      return num(
        `${lst(R, 'Ω')} sont en série sous ${U} V. Courant dans le circuit ?`,
        U / Rt,
        'A',
        0.02,
        `Réq = ${R.join(' + ')} = ${Rt} Ω, puis I = U / Réq = ${U} / ${Rt} ≈ ${frx(U / Rt, 3)} A (le même partout en série).`
      );
    }
    if (k === 2) {
      const U = pick([12, 24, 48]),
        I = U / Rt;
      return num(
        `${lst(R, 'Ω')} en série sous ${U} V. Tension aux bornes de la résistance de ${R[0]} Ω ?`,
        R[0] * I,
        'V',
        0.02,
        `I = ${U} / ${Rt} = ${frx(I, 4)} A, puis U₁ = R₁ × I = ${R[0]} × ${frx(I, 4)} ≈ ${frx(R[0] * I)} V. (Les tensions s’additionnent : leur somme fait ${U} V.)`
      );
    }
    return num(
      `Deux résistances en série font ${R[0] + R[1]} Ω au total. L’une vaut ${R[0]} Ω. Valeur de l’autre ?`,
      R[1],
      'Ω',
      0.001,
      `R₂ = Réq − R₁ = ${R[0] + R[1]} − ${R[0]} = ${R[1]} Ω.`
    );
  },
  paraPlus() {
    const k = ri(0, 3),
      U = pick([12, 24, 48, 230]);
    if (k === 0) {
      const R = [rE12(10, 220), rE12(10, 220), rE12(10, 220)],
        G = R.reduce((a, r) => a + 1 / r, 0);
      return num(
        `Trois résistances en parallèle : ${lst(R, 'Ω')}. Résistance équivalente ?`,
        1 / G,
        'Ω',
        0.02,
        `1/Réq = ${R.map(r => '1/' + r).join(' + ')} = ${frx(G, 4)}, donc Réq = 1 / ${frx(G, 4)} ≈ ${frx(1 / G)} Ω (toujours plus petite que la plus petite).`
      );
    }
    if (k === 1) {
      const R = rE12(10, 220),
        n = ri(2, 5);
      return num(
        `${n} résistances identiques de ${R} Ω sont en parallèle. Résistance équivalente ?`,
        R / n,
        'Ω',
        0.01,
        `n résistances identiques : Réq = R / n = ${R} / ${n} = ${frx(R / n)} Ω.`
      );
    }
    if (k === 2) {
      const R1 = rE12(10, 220),
        R2 = rE12(10, 220);
      return num(
        `${R1} Ω et ${R2} Ω en parallèle sous ${U} V. Courant total fourni par la source ?`,
        U / R1 + U / R2,
        'A',
        0.02,
        `En parallèle, chaque branche a ${U} V : I₁ = ${U}/${R1} = ${frx(U / R1, 3)} A, I₂ = ${U}/${R2} = ${frx(U / R2, 3)} A. I = I₁ + I₂ ≈ ${frx(U / R1 + U / R2)} A.`
      );
    }
    const P = [pick([60, 100, 500]), pick([1000, 1500, 2000]), pick([750, 1200, 2200])];
    return num(
      `Sur une même ligne 230 V, on branche en parallèle ${lst(P, 'W')}. Courant total ?`,
      P.reduce((a, b) => a + b, 0) / 230,
      'A',
      0.02,
      `Les récepteurs d’une installation sont en parallèle : on additionne les puissances (${P.reduce((a, b) => a + b, 0)} W) puis I = P / U = ${P.reduce((a, b) => a + b, 0)} / 230 ≈ ${frx(P.reduce((a, b) => a + b, 0) / 230)} A.`
    );
  },
  kirch() {
    const k = ri(0, 2);
    if (k === 0) {
      const I = [pick([0.5, 1, 2, 3, 4.5]), pick([1, 2.5, 5, 6]), pick([0.2, 1.5, 3, 8])],
        T = I.reduce((a, b) => a + b, 0);
      return num(
        `À un nœud arrivent ${frx(T)} A. Deux branches emportent ${frx(I[0])} A et ${frx(I[1])} A. Courant dans la troisième ?`,
        I[2],
        'A',
        0.01,
        `Loi des nœuds : ce qui entre = ce qui sort. I₃ = ${frx(T)} − ${frx(I[0])} − ${frx(I[1])} = ${frx(I[2])} A.`
      );
    }
    if (k === 1) {
      const U = pick([12, 24, 48, 230]),
        U1 = rd(U * pick([0.2, 0.25, 0.4, 0.5, 0.6]), 1),
        U2 = rd((U - U1) * pick([0.3, 0.5, 0.7]), 1);
      return num(
        `Trois récepteurs en série sous ${U} V. On mesure ${frx(U1, 1)} V et ${frx(U2, 1)} V sur les deux premiers. Tension sur le troisième ?`,
        U - U1 - U2,
        'V',
        0.01,
        `Loi des mailles : les tensions s’additionnent. U₃ = ${U} − ${frx(U1, 1)} − ${frx(U2, 1)} = ${frx(U - U1 - U2, 1)} V.`
      );
    }
    const I1 = pick([2, 4, 6.5, 8.7, 10]),
      I2 = pick([1.3, 3, 4.3, 9.6, 13]);
    return num(
      `Un disjoncteur alimente deux circuits qui absorbent ${frx(I1, 1)} A et ${frx(I2, 1)} A. Courant qui le traverse ?`,
      I1 + I2,
      'A',
      0.01,
      `Les courants des départs s’additionnent : ${frx(I1, 1)} + ${frx(I2, 1)} = ${frx(I1 + I2, 1)} A.`
    );
  },
  resistPlus() {
    const k = ri(0, 2),
      cu = 0.017,
      al = 0.028;
    if (k === 0) {
      const L = pick([20, 50, 80, 100, 150, 200]),
        S = pick([10, 16, 25, 35]);
      return num(
        `Câble aluminium de ${L} m, section ${S} mm², ρ = 0,028 Ω·mm²/m. Résistance d’un conducteur ?`,
        (al * L) / S,
        'Ω',
        0.03,
        `R = ρ × L / S = 0,028 × ${L} / ${S} ≈ ${frx((al * L) / S, 3)} Ω. L’aluminium résiste plus que le cuivre (0,017).`
      );
    }
    if (k === 1) {
      const S = pick([1.5, 2.5]),
        R = pick([0.3, 0.5, 0.68, 0.85, 1.1]);
      return num(
        `Un conducteur cuivre de ${frx(S)} mm² mesure ${frx(R)} Ω (ρ = 0,017). Quelle est sa longueur ?`,
        (R * S) / cu,
        'm',
        0.03,
        `L = R × S / ρ = ${frx(R)} × ${frx(S)} / 0,017 ≈ ${frx((R * S) / cu, 1)} m.`
      );
    }
    const L = pick([10, 20, 30]),
      S1 = 1.5,
      S2 = pick([2.5, 6]);
    return num(
      `${L} m de cuivre en ${frx(S1)} mm² puis en ${frx(S2)} mm². De combien de fois la résistance est-elle divisée ?`,
      S2 / S1,
      '',
      0.02,
      `R = ρ L / S : à longueur égale, R est inversement proportionnelle à la section. ${frx(S2)} / ${frx(S1)} ≈ ${frx(S2 / S1)}.`
    );
  },
  // ---------- puissance, énergie, coût, rendement ----------
  puiPlus() {
    const k = ri(0, 5);
    if (k === 0) {
      const R = pick([10, 22, 26.5, 47, 100]),
        I = pick([1, 2, 3, 5, 8]);
      return num(
        `Une résistance de ${frx(R, 1)} Ω est parcourue par ${I} A. Puissance dissipée ?`,
        R * I * I,
        'W',
        0.01,
        `P = R × I² = ${frx(R, 1)} × ${I}² = ${frx(R * I * I, 1)} W.`
      );
    }
    if (k === 1) {
      const U = pick([12, 24, 230]),
        R = U === 230 ? pick([26.5, 35.3, 52.9, 105.8]) : pick([4, 6, 8, 12, 24]);
      return num(
        `Une résistance de ${frx(R, 1)} Ω est alimentée sous ${U} V. Puissance ?`,
        (U * U) / R,
        'W',
        0.02,
        `P = U² / R = ${U}² / ${frx(R, 1)} ≈ ${Math.round((U * U) / R)} W.`
      );
    }
    if (k === 2) {
      const [n, P] = pick([
        ['un sèche-cheveux', 1800],
        ['un aspirateur', 900],
        ['un micro-ondes', 1200],
        ['un fer à repasser', 2400],
        ['un radiateur', 1000],
        ['une pompe de piscine', 750],
        ['un spot LED', 7]
      ]);
      return num(
        `Quel courant absorbe ${n} de ${P} W sous 230 V ?`,
        P / 230,
        'A',
        0.02,
        `I = P / U = ${P} / 230 ≈ ${frx(P / 230, P < 50 ? 3 : 2)} A.`
      );
    }
    if (k === 3) {
      const I = pick([2, 4.3, 6.5, 8.7, 10]),
        P = Math.round(230 * I);
      return num(
        `Un appareil absorbe ${frx(I, 1)} A et consomme ${P} W. Sous quelle tension est-il alimenté ?`,
        P / I,
        'V',
        0.02,
        `U = P / I = ${P} / ${frx(I, 1)} ≈ ${Math.round(P / I)} V.`
      );
    }
    if (k === 4) {
      const In = pick([10, 16, 20, 32]);
      return num(
        `Puissance maximale sur un circuit protégé par un disjoncteur ${In} A en 230 V (cos φ = 1) ?`,
        230 * In,
        'W',
        0.01,
        `P = U × I = 230 × ${In} = ${230 * In} W.`
      );
    }
    const P = [pick([2000, 2200, 2400]), pick([1000, 1500]), pick([500, 800])];
    return num(
      `Sur un circuit 16 A, on branche ${lst(P, 'W')}. Courant total (230 V) ?`,
      P.reduce((a, b) => a + b, 0) / 230,
      'A',
      0.02,
      `P totale = ${P.reduce((a, b) => a + b, 0)} W ; I = ${P.reduce((a, b) => a + b, 0)} / 230 ≈ ${frx(P.reduce((a, b) => a + b, 0) / 230, 1)} A${P.reduce((a, b) => a + b, 0) / 230 > 16 ? ' : plus de 16 A, le disjoncteur finira par déclencher.' : '.'}`
    );
  },
  energiePlus() {
    const k = ri(0, 3);
    if (k === 0) {
      const P = pick([500, 1000, 1500, 2000]),
        h = pick([2, 3, 4, 6, 8]),
        j = pick([7, 30, 31, 90]);
      return num(
        `Un radiateur de ${P} W chauffe ${h} h par jour pendant ${j} jours. Énergie consommée en kWh ?`,
        (P / 1000) * h * j,
        'kWh',
        0.01,
        `E = P × t = ${frx(P / 1000, 1)} kW × ${h} h × ${j} j = ${frx((P / 1000) * h * j, 1)} kWh.`
      );
    }
    if (k === 1) {
      const P = pick([2, 3, 5, 8, 10]),
        j = 365;
      return num(
        `Un appareil en veille consomme ${P} W en permanence. Énergie sur une année en kWh ?`,
        (P * 24 * j) / 1000,
        'kWh',
        0.01,
        `E = ${P} W × 24 h × 365 j = ${P * 24 * j} Wh = ${frx((P * 24 * j) / 1000, 1)} kWh.`
      );
    }
    if (k === 2) {
      const P = pick([1200, 1800, 2000, 2400]),
        min = pick([5, 10, 12, 15, 20, 40]);
      return num(
        `Un appareil de ${P} W fonctionne ${min} min. Énergie en kWh ?`,
        (P / 1000) * (min / 60),
        'kWh',
        0.02,
        `${min} min = ${frx(min / 60, 3)} h. E = ${frx(P / 1000, 1)} kW × ${frx(min / 60, 3)} h ≈ ${frx((P / 1000) * (min / 60), 3)} kWh.`
      );
    }
    const E = pick([1.5, 2.4, 3, 6, 7.2]),
      P = pick([1000, 1500, 2000, 3000]);
    return num(
      `Un appareil de ${P} W a consommé ${frx(E, 1)} kWh. Combien de temps a-t-il fonctionné (en h) ?`,
      E / (P / 1000),
      'h',
      0.02,
      `t = E / P = ${frx(E, 1)} / ${frx(P / 1000, 1)} = ${frx(E / (P / 1000))} h.`
    );
  },
  coutPlus() {
    const k = ri(0, 2);
    if (k === 0) {
      const P = pick([1500, 2000, 2400, 3000]),
        h = pick([1, 2, 3, 5]),
        p = pick([0.2, 0.22, 0.25, 0.27]);
      return num(
        `Un appareil de ${P} W fonctionne ${h} h, le kWh coûte ${frx(p)} €. Coût ?`,
        (P / 1000) * h * p,
        '€',
        0.02,
        `E = ${frx(P / 1000, 1)} × ${h} = ${frx((P / 1000) * h, 1)} kWh ; coût = ${frx((P / 1000) * h, 1)} × ${frx(p)} = ${frx((P / 1000) * h * p)} €.`
      );
    }
    if (k === 1) {
      const hp = pick([150, 200, 250]),
        hc = pick([100, 120, 180]),
        php = pick([0.27, 0.25]),
        phc = pick([0.2, 0.21]);
      return num(
        `Ce mois : ${hp} kWh en heures pleines à ${frx(php)} € et ${hc} kWh en heures creuses à ${frx(phc)} €. Coût total ?`,
        hp * php + hc * phc,
        '€',
        0.01,
        `${hp} × ${frx(php)} + ${hc} × ${frx(phc)} = ${frx(hp * php)} + ${frx(hc * phc)} = ${frx(hp * php + hc * phc)} €.`
      );
    }
    const kwh = pick([2500, 3500, 4200, 6000]),
      p = pick([0.2, 0.25]);
    return num(
      `Un logement consomme ${kwh} kWh par an à ${frx(p)} € le kWh. Coût mensuel moyen ?`,
      (kwh * p) / 12,
      '€',
      0.02,
      `${kwh} × ${frx(p)} = ${frx(kwh * p)} € par an ; ÷ 12 ≈ ${frx((kwh * p) / 12)} € par mois.`
    );
  },
  rendPlus() {
    const k = ri(0, 2),
      eta = pick([0.75, 0.8, 0.85, 0.9]);
    if (k === 0) {
      const Pa = pick([1000, 1500, 2200, 3000, 4000]);
      return num(
        `Un moteur absorbe ${Pa} W avec un rendement de ${Math.round(eta * 100)} %. Puissance utile ?`,
        Pa * eta,
        'W',
        0.01,
        `Pu = Pa × η = ${Pa} × ${frx(eta)} = ${Math.round(Pa * eta)} W.`
      );
    }
    if (k === 1) {
      const Pu = pick([750, 1100, 1500, 2200, 3000]);
      return num(
        `Un moteur doit fournir ${Pu} W ; son rendement est de ${Math.round(eta * 100)} %. Puissance absorbée ?`,
        Pu / eta,
        'W',
        0.02,
        `Pa = Pu / η = ${Pu} / ${frx(eta)} ≈ ${Math.round(Pu / eta)} W.`
      );
    }
    const Pa = pick([1000, 2000, 4000]);
    return num(
      `Un moteur de rendement ${Math.round(eta * 100)} % absorbe ${Pa} W. Pertes ?`,
      Pa * (1 - eta),
      'W',
      0.01,
      `Pertes = Pa − Pu = ${Pa} − ${Math.round(Pa * eta)} = ${Math.round(Pa * (1 - eta))} W.`
    );
  },
  // ---------- alternatif : S, Q, cos φ, triphasé ----------
  altPlus() {
    const k = ri(0, 4);
    if (k === 0) {
      const I = pick([2, 4, 5, 8, 10, 16]);
      return num(
        `Un récepteur absorbe ${I} A sous 230 V. Puissance apparente S ?`,
        230 * I,
        'VA',
        0.01,
        `S = U × I = 230 × ${I} = ${230 * I} VA.`
      );
    }
    if (k === 1) {
      const [P, Q] = pick([
        [3000, 4000],
        [600, 800],
        [1200, 900],
        [2400, 1800],
        [1500, 2000]
      ]);
      return num(
        `P = ${P} W et Q = ${Q} var. Puissance apparente S ?`,
        Math.hypot(P, Q),
        'VA',
        0.01,
        `S = √(P² + Q²) = √(${P}² + ${Q}²) = ${Math.hypot(P, Q)} VA.`
      );
    }
    if (k === 2) {
      const S = pick([1000, 2000, 2500, 4000]),
        c = pick([0.6, 0.7, 0.8, 0.85, 0.9]);
      return num(
        `Un moteur a S = ${S} VA et P = ${Math.round(S * c)} W. Facteur de puissance cos φ ?`,
        c,
        '',
        0.01,
        `cos φ = P / S = ${Math.round(S * c)} / ${S} = ${frx(c)}.`
      );
    }
    if (k === 3) {
      const P = pick([1100, 1500, 2200, 3000]),
        c = pick([0.75, 0.8, 0.85]);
      return num(
        `Un moteur monophasé de ${P} W, cos φ = ${frx(c)}, sous 230 V. Courant absorbé ?`,
        P / (230 * c),
        'A',
        0.02,
        `I = P / (U × cos φ) = ${P} / (230 × ${frx(c)}) ≈ ${frx(P / (230 * c), 1)} A.`
      );
    }
    const P = pick([3000, 5500, 7500, 11000]),
      c = pick([0.8, 0.82, 0.85]);
    return num(
      `Moteur triphasé 400 V de ${P} W absorbés, cos φ = ${frx(c)}. Courant en ligne ?`,
      P / (Math.sqrt(3) * 400 * c),
      'A',
      0.02,
      `I = P / (√3 × U × cos φ) = ${P} / (1,732 × 400 × ${frx(c)}) ≈ ${frx(P / (Math.sqrt(3) * 400 * c), 1)} A.`
    );
  },
  // ---------- chute de tension ----------
  chutePlus() {
    const k = ri(0, 2),
      L = pick([15, 20, 25, 30, 40, 60]),
      S = pick([1.5, 2.5, 4, 6]),
      I = pick([8, 10, 13, 16, 20]);
    const du = (2 * 0.0225 * L * I) / S;
    if (k === 0)
      return num(
        `Monophasé : ${L} m de câble ${frx(S)} mm², I = ${I} A, ρ = 0,0225. Chute de tension en volts ?`,
        du,
        'V',
        0.03,
        `ΔU = 2 × ρ × L × I / S = 2 × 0,0225 × ${L} × ${I} / ${frx(S)} ≈ ${frx(du)} V (2 conducteurs : aller et retour).`
      );
    if (k === 1) {
      const pc = (du / 230) * 100,
        eclair = Math.random() < 0.5,
        lim = eclair ? 3 : 5;
      return q(
        `Circuit ${eclair ? "d'éclairage" : 'de prises'} : ${L} m en ${frx(S)} mm², ${I} A, ρ = 0,0225. La chute de tension (${frx(pc, 1)} %) est-elle acceptable ?`,
        pc <= lim
          ? [
              `Oui, elle reste sous ${lim} %`,
              `Non, elle dépasse ${lim} %`,
              'On ne peut pas savoir sans le cos φ',
              'Seulement si le disjoncteur est de 10 A'
            ]
          : [
              `Non, elle dépasse ${lim} %`,
              `Oui, elle reste sous ${lim} %`,
              'On ne peut pas savoir sans le cos φ',
              'Oui, la limite est de 10 %'
            ],
        `ΔU = 2 × 0,0225 × ${L} × ${I} / ${frx(S)} ≈ ${frx(du)} V soit ${frx(pc, 1)} %. Limites : 3 % pour l'éclairage, 5 % pour les autres usages.`
      );
    }
    const du3 = (Math.sqrt(3) * 0.0225 * L * I) / S;
    return num(
      `Triphasé 400 V : ${L} m en ${frx(S)} mm², I = ${I} A, ρ = 0,0225, cos φ = 1. Chute de tension en volts ?`,
      du3,
      'V',
      0.03,
      `En triphasé : ΔU = √3 × ρ × L × I / S = 1,732 × 0,0225 × ${L} × ${I} / ${frx(S)} ≈ ${frx(du3)} V.`
    );
  },
  // ---------- maths utiles au métier ----------
  pctPlus() {
    const k = ri(0, 3);
    if (k === 0) {
      const ht = pick([120, 245, 380, 560, 1250, 2480]);
      return num(
        `Un devis fait ${ht} € HT. Montant TTC avec une TVA à 20 % ?`,
        ht * 1.2,
        '€',
        0.01,
        `TTC = HT × 1,20 = ${ht} × 1,2 = ${frx(ht * 1.2)} €.`
      );
    }
    if (k === 1) {
      const ttc = pick([144, 300, 480, 600, 1200]);
      return num(
        `Une facture fait ${ttc} € TTC (TVA 20 %). Montant HT ?`,
        ttc / 1.2,
        '€',
        0.01,
        `HT = TTC / 1,20 = ${ttc} / 1,2 = ${frx(ttc / 1.2)} €.`
      );
    }
    if (k === 2) {
      const p = pick([35, 48, 89, 120]),
        r = pick([5, 10, 15, 20]);
      return num(
        `Un appareil coûte ${p} €, le grossiste fait ${r} % de remise. Prix remisé ?`,
        p * (1 - r / 100),
        '€',
        0.01,
        `${p} × (1 − ${r}/100) = ${p} × ${frx(1 - r / 100)} = ${frx(p * (1 - r / 100))} €.`
      );
    }
    const a = pick([3, 4, 5]),
      h = pick([2, 3, 6, 8]),
      t = pick([35, 40, 45]);
    return num(
      `Main-d’œuvre : ${a} électriciens pendant ${h} h à ${t} € HT de l’heure. Coût HT ?`,
      a * h * t,
      '€',
      0.01,
      `${a} × ${h} × ${t} = ${a * h * t} € HT.`
    );
  }
});

// Ajout des nouveaux calculs aux modules concernés
{
  const add = {
    bases: ['ohmPlus', 'seriePlus', 'paraPlus', 'kirch', 'resistPlus'],
    puissance: ['puiPlus', 'energiePlus', 'coutPlus', 'rendPlus'],
    alternatif: ['altPlus'],
    cables: ['chutePlus', 'resistPlus'],
    moteurs: ['rendPlus', 'altPlus'],
    industriel: ['altPlus', 'rendPlus'],
    energie: ['energiePlus', 'coutPlus'],
    maths: ['pctPlus'],
    mesures: ['ohmPlus', 'kirch'],
    protections: ['puiPlus', 'kirch'],
    tableau: ['puiPlus'],
    depannage: ['ohmPlus']
  };
  for (const m of MODS) if (add[m.id]) m.gens2 = [...(m.gens2 || []), ...add[m.id]];
}
