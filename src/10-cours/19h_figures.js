/**
 * Figures des cours
 *
 * FIG : petits schémas SVG (couleurs du thème, clair ou sombre). FIGS : module → titre de section → figure.
 * md(texte, FIGS[module]) les place juste sous le titre de la section.
 */

const fT = (x, y, t, o = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 12}" font-weight="${o.w || 700}" fill="${o.c || 'var(--ink)'}">${t}</text>`;
const fL = (d, c = 'var(--ink)', w = 2.5, x = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const fR = (x, y, w, h, f = 'var(--paper)', c = 'var(--ink)', r = 5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="2"/>`;
const fLamp = (x, y, r = 13) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--volt2)" stroke="var(--ink)" stroke-width="2.5"/>` +
  fL(
    `M${x - r * 0.7} ${y - r * 0.7}l${r * 1.4} ${r * 1.4}M${x + r * 0.7} ${y - r * 0.7}l${-r * 1.4} ${r * 1.4}`,
    'var(--ink)',
    2
  );
const fDot = (x, y, c = 'var(--ink)') => `<circle cx="${x}" cy="${y}" r="3.5" fill="${c}"/>`;
// phase, neutre, terre, retour : lisibles sur fond clair et sombre
const fPh = 'light-dark(#8a4b2a,#e09a6c)',
  fNe = '#2f8fdc',
  fPe = '#3f9a35',
  fRe = 'light-dark(#8a2be2,#c79bff)';
const fSin = (x0, y0, w, a, n, ph = 0) => {
  let d = '';
  for (let i = 0; i <= 80; i++)
    d += `${i ? 'L' : 'M'}${(x0 + (w * i) / 80).toFixed(1)} ${(y0 - a * Math.sin((i / 80) * n * 2 * Math.PI - ph)).toFixed(1)}`;
  return d;
};
const fSvg = (h, t, s) =>
  `<figure class="fig"><svg viewBox="0 0 340 ${h}" role="img" aria-label="${t}">${s}</svg><figcaption>${t}</figcaption></figure>`;

const FIG = {
  circuit: () =>
    fSvg(
      150,
      'Le tour complet : générateur, commande, récepteur, retour. Le voltmètre est en parallèle, l’ampèremètre en série.',
      fL('M50 60V25H110M140 25H190M218 25H290V52M290 82V125H50V90') +
        fL('M110 25l28-13') +
        fDot(110, 25) +
        fDot(140, 25) +
        fR(32, 60, 36, 30, 'var(--volt)') +
        fT(50, 80, '12 V', { c: '#1d2b4f' }) +
        `<circle cx="204" cy="25" r="14" fill="var(--paper)" stroke="var(--ko)" stroke-width="2.5"/>` +
        fT(204, 30, 'A', { c: 'var(--ko)' }) +
        fLamp(290, 67, 15) +
        fL('M290 40H240V54M240 82V96H290', 'var(--blue)', 2) +
        `<circle cx="240" cy="68" r="14" fill="var(--paper)" stroke="var(--blue)" stroke-width="2.5"/>` +
        fT(240, 73, 'V', { c: 'var(--blue)' }) +
        fL('M150 125l-10-5M150 125l-10 5', 'var(--ko)') +
        fT(122, 46, 'interrupteur', { s: 11 }) +
        fT(150, 145, 'sens du courant (du + vers le −)', { s: 11, c: 'var(--ko)' })
    ),
  serpar: () =>
    fSvg(
      150,
      'En série, le même courant partout. En parallèle, la même tension partout.',
      fT(80, 16, 'Série : 2 A') +
        fL('M20 60H40M80 60H95M135 60H145V120H20V60') +
        fR(40, 48, 40, 24) +
        fT(60, 65, '4 Ω') +
        fR(95, 48, 40, 24) +
        fT(115, 65, '2 Ω') +
        fT(60, 40, '8 V', { c: 'var(--blue)' }) +
        fT(115, 40, '4 V', { c: 'var(--blue)' }) +
        fR(62, 108, 40, 24, 'var(--volt)') +
        fT(82, 125, '12 V', { c: '#1d2b4f' }) +
        fL('M170 10V140', 'var(--line2)', 2) +
        fT(258, 16, 'Parallèle : 9 A') +
        fL('M200 72V40H315V56M315 90V122H200V100M258 40V56M258 90V122') +
        fDot(258, 40) +
        fDot(258, 122) +
        fR(182, 72, 38, 28, 'var(--volt)') +
        fT(201, 91, '12 V', { c: '#1d2b4f' }) +
        fR(244, 56, 28, 34) +
        fT(258, 78, '4 Ω', { s: 11 }) +
        fR(301, 56, 28, 34) +
        fT(315, 78, '2 Ω', { s: 11 }) +
        fT(252, 108, '3 A', { s: 11, c: 'var(--ko)', a: 'end' }) +
        fT(309, 108, '6 A', { s: 11, c: 'var(--ko)', a: 'end' })
    ),
  sinus: () =>
    fSvg(
      160,
      'La tension du réseau : 230 V efficaces, 325 V de crête, une période de 20 ms.',
      fL('M36 10V150M30 80H325', 'var(--ink2)', 1.5) +
        fL(fSin(36, 80, 280, 56, 2), 'var(--ko)', 3) +
        fL('M36 24H140', 'var(--ink2)', 1, 'stroke-dasharray="4 4"') +
        fL('M36 40H316', 'var(--blue)', 1.5, 'stroke-dasharray="6 4"') +
        fT(178, 20, 'crête : 325 V', { s: 11, c: 'var(--ko)' }) +
        fT(316, 35, 'efficace : 230 V', { s: 11, c: 'var(--blue)', a: 'end' }) +
        fL('M36 145H176M42 141l-6 4 6 4M170 141l6 4-6 4', 'var(--ink)', 1.5) +
        fT(106, 157, 'T = 20 ms', { s: 11 })
    ),
  tri: () =>
    fSvg(
      150,
      'Trois tensions décalées d’un tiers de période : à chaque instant, leur somme est nulle.',
      fL('M24 75H325', 'var(--ink2)', 1.5) +
        fL(fSin(24, 75, 296, 50, 1.6), fPh, 3) +
        fL(fSin(24, 75, 296, 50, 1.6, 2.094), 'var(--ink)', 3) +
        fL(fSin(24, 75, 296, 50, 1.6, 4.189), 'light-dark(#8f959d,#aab2bd)', 3) +
        fT(66, 18, 'L1', { c: fPh }) +
        fT(130, 18, 'L2') +
        fT(193, 18, 'L3', { c: 'var(--ink2)' }) +
        fT(172, 146, '120° entre chaque phase', { s: 11 })
    ),
  yd: () =>
    fSvg(
      170,
      'Étoile : 230 V par enroulement. Triangle : 400 V par enroulement (réseau 230/400 V).',
      fT(80, 14, 'Étoile') +
        fL('M80 30V80L30 125M80 80L130 125', fRe, 6) +
        fDot(80, 80) +
        fT(80, 27, '') +
        fT(94, 58, '230 V', { a: 'start', s: 11 }) +
        fT(68, 36, 'L1', { s: 11, a: 'end' }) +
        fT(20, 140, 'L2', { s: 11 }) +
        fT(140, 140, 'L3', { s: 11 }) +
        fT(255, 14, 'Triangle') +
        fL('M255 30L305 125H205Z', fRe, 6) +
        fT(255, 26, '') +
        fT(268, 34, 'L1', { s: 11, a: 'start' }) +
        fT(195, 140, 'L2', { s: 11 }) +
        fT(315, 140, 'L3', { s: 11 }) +
        fT(255, 142, '400 V', { s: 11 }) +
        fL('M170 10V160', 'var(--line2)', 2)
    ),
  vv: () =>
    fSvg(
      150,
      'Va-et-vient : les deux navettes relient les deux interrupteurs ; chaque manœuvre change l’état.',
      fT(14, 34, 'L', { c: fPh }) +
        fT(14, 134, 'N', { c: fNe }) +
        fL('M24 30H62', fPh, 3) +
        fL('M62 30L96 17', 'var(--ink)', 3) +
        fDot(62, 30) +
        fDot(98, 16) +
        fDot(98, 44) +
        fL('M98 16H202M98 44H202', fRe, 3) +
        fDot(202, 16) +
        fDot(202, 44) +
        fL('M204 17L238 30', 'var(--ink)', 3) +
        fDot(238, 30) +
        fL('M238 30H290V66', fRe, 3) +
        fLamp(290, 80) +
        fL('M290 94V130H24', fNe, 3) +
        fT(80, 64, 'S1', { s: 12 }) +
        fT(220, 64, 'S2', { s: 12 }) +
        fT(150, 34, 'navettes', { s: 11, c: fRe }) +
        fT(312, 58, 'retour', { s: 11, c: fRe }) +
        fT(150, 100, 'ici : lampe allumée', { s: 12, c: 'var(--ok)' })
    ),
  tl: () =>
    fSvg(
      170,
      'Télérupteur : à gauche la commande (poussoirs et bobine), à droite la puissance (contact et lampes).',
      fL('M20 20H320', fPh, 3) +
        fL('M20 155H320', fNe, 3) +
        fT(12, 16, 'L', { c: fPh }) +
        fT(12, 168, 'N', { c: fNe }) +
        fL('M60 20V40M60 62V80M110 20V40M110 62V80H60V95M60 121V155') +
        fL('M60 62l-12-20M110 62l-12-20') +
        fDot(60, 40) +
        fDot(110, 40) +
        fT(40, 56, 'S1', { a: 'end' }) +
        fT(128, 56, 'S2', { a: 'start' }) +
        fR(38, 95, 44, 26, 'var(--volt)') +
        fT(60, 113, 'A1 A2', { s: 11, c: '#1d2b4f' }) +
        fL('M92 108H214', 'var(--ink2)', 1.5, 'stroke-dasharray="5 4"') +
        fL('M225 20V95M225 119V125') +
        fL('M225 119l-13-22') +
        fDot(225, 95) +
        fT(236, 112, '1-2', { s: 11, a: 'start' }) +
        fL('M225 125H285M285 125V122', fRe, 3) +
        fL('M285 96V60H262V52', 'none') +
        fLamp(290, 125, 12) +
        fL('M225 125H278', fRe, 3) +
        fL('M290 137V155', fNe, 3)
    ),
  courbe: () => {
    let d = '';
    const X = x => 40 + (Math.log(x) / Math.log(30)) * 270,
      Y = t => 140 - ((Math.log10(t) + 2.3) / 6) * 125;
    for (let x = 1.32; x < 7.5; x += 0.1)
      d += `${d ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(Math.max(0.01, 130 * Math.log((x * x) / (x * x - 1.69)))).toFixed(1)}`;
    return fSvg(
      175,
      'Disjoncteur courbe C : à gauche la zone thermique (surcharge), à droite la zone magnétique (court-circuit).',
      `<rect x="${X(1.13)}" y="14" width="${X(5) - X(1.13)}" height="126" fill="var(--volt2)"/><rect x="${X(5)}" y="14" width="${X(10) - X(5)}" height="126" fill="var(--kobg)"/>` +
        fL(d + `V${Y(0.008)}H310`, 'var(--ko)', 3.5) +
        fL('M40 10V140H318', 'var(--ink)', 2) +
        [1, 2, 5, 10, 20].map(v => fT(X(v), 154, v + ' In', { s: 10 })).join('') +
        fT(X(2.4), 30, 'bilame', { s: 12 }) +
        fT(X(7.1), 30, 'bobine', { s: 12 }) +
        fT(178, 170, 'courant', { s: 11, c: 'var(--ink2)' }) +
        `<text transform="translate(28 80) rotate(-90)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink2)">temps</text>`
    );
  },
  ddr: () =>
    fSvg(
      150,
      'Le tore compare ce qui part et ce qui revient. Ici, 30 mA manquent : ils passent par la terre.',
      `<ellipse cx="110" cy="70" rx="24" ry="46" fill="none" stroke="var(--ink2)" stroke-width="9"/>` +
        fL('M20 50H240', fPh, 4) +
        fL('M240 92H20', fNe, 4) +
        fR(240, 38, 62, 66, 'var(--paper)') +
        fT(271, 76, 'appareil', { s: 11 }) +
        fL('M271 104V135M255 135H287M261 140H281M267 145H275', fPe, 3) +
        fT(180, 42, 'aller : 5,03 A', { s: 11, c: fPh }) +
        fT(180, 110, 'retour : 5,00 A', { s: 11, c: fNe }) +
        fT(248, 128, '30 mA', { s: 11, c: 'var(--ko)', a: 'end' }) +
        fT(110, 134, 'tore', { s: 12 }) +
        fT(20, 42, 'L', { c: fPh }) +
        fT(20, 110, 'N', { c: fNe })
    ),
  tt: () =>
    fSvg(
      175,
      'Schéma TT : le courant de défaut passe par les deux prises de terre et le sol.',
      fR(14, 40, 62, 50) +
        fT(45, 62, 'Transfo', { s: 11 }) +
        fT(45, 77, '230 V', { s: 11 }) +
        fL('M76 52H250', fPh, 3) +
        fL('M76 78H250', fNe, 3) +
        fR(250, 40, 72, 50) +
        fT(286, 62, 'Machine', { s: 11 }) +
        fT(286, 77, 'en défaut', { s: 11, c: 'var(--ko)' }) +
        fR(136, 42, 44, 46, 'var(--volt)') +
        fT(158, 62, '30', { c: '#1d2b4f' }) +
        fT(158, 78, 'mA', { c: '#1d2b4f' }) +
        `<rect x="0" y="130" width="340" height="45" fill="light-dark(#e6d3bd,#3b3024)"/>` +
        fL('M45 90V148M286 90V148', fPe, 3.5) +
        fL('M286 156H45', 'var(--ko)', 3, 'stroke-dasharray="7 5"') +
        fL('M165 156l10-5M165 156l10 5', 'var(--ko)', 3) +
        fT(60, 122, 'RB', { a: 'start' }) +
        fT(272, 122, 'RA', { a: 'end' }) +
        fT(168, 146, 'le défaut revient par le sol', { s: 11, c: 'var(--ko)' })
    ),
  volumes: () =>
    fSvg(
      185,
      'Volumes de la salle de bains, vus de face. Aucune prise ordinaire avant 60 cm.',
      `<rect x="40" y="26" width="110" height="104" fill="light-dark(#ffd9a8,#5a3f1c)"/><rect x="150" y="26" width="62" height="139" fill="light-dark(#fff3b8,#4a4117)"/><rect x="40" y="130" width="110" height="35" fill="light-dark(#a9d4f7,#1f4a6e)"/>` +
        fL('M40 10V165H325', 'var(--ink)', 3) +
        fL('M42 128V163H148V128', 'var(--ink)', 3) +
        fL('M40 26H212V165', 'var(--ink)', 1.5, 'stroke-dasharray="5 4"') +
        fL('M150 26V128', 'var(--ink)', 1.5, 'stroke-dasharray="5 4"') +
        fT(95, 153, 'Volume 0') +
        fT(95, 80, 'Volume 1') +
        fT(181, 80, 'Volume 2', { s: 11 }) +
        fT(268, 80, 'Hors volumes', { s: 12, c: 'var(--ok)' }) +
        fT(95, 20, 'jusqu’à 2,25 m', { s: 11 }) +
        fL('M152 175H210M157 172l-5 3 5 3M205 172l5 3-5 3', 'var(--ink)', 1.5) +
        fT(236, 179, '60 cm', { s: 11 })
    ),
  tableau: () =>
    fSvg(
      150,
      'Le chemin du courant dans un tableau : général, différentiels, disjoncteurs, circuits.',
      fL('M46 20V130M46 48H100M46 108H100M150 48H190M150 108H190') +
        fR(8, 60, 76, 34, 'var(--paper)') +
        fT(46, 74, 'Général', { s: 11 }) +
        fT(46, 88, '500 mA', { s: 11 }) +
        [48, 108]
          .map(
            (y, i) =>
              fR(100, y - 17, 52, 34, 'var(--volt)') +
              fT(126, y - 2, i ? 'ID type AC' : 'ID type A', { s: 9.5, c: '#1d2b4f' }) +
              fT(126, y + 11, '30 mA', { s: 11, c: '#1d2b4f' }) +
              fL(`M190 ${y - 17}V${y + 17}`) +
              [-17, 0, 17]
                .map(
                  (d, j) =>
                    fL(`M190 ${y + d}H212M248 ${y + d}H262`) +
                    fR(212, y + d - 8, 36, 15) +
                    fT(
                      230,
                      y + d + 4,
                      [
                        ['32 A', '20 A', '16 A'],
                        ['20 A', '16 A', '2 A']
                      ][i][j],
                      { s: 10 }
                    ) +
                    fT(
                      266,
                      y + d + 4,
                      [
                        ['plaque', 'lave-linge', 'éclairage 1'],
                        ['prises', 'éclairage 2', 'VMC']
                      ][i][j],
                      { s: 11, a: 'start' }
                    )
                )
                .join('')
          )
          .join('')
    ),
  automaintien: () =>
    fSvg(
      230,
      'Marche-arrêt : quand on relâche S2, le courant passe par le contact 13-14.',
      fT(120, 12, 'L', { c: fPh }) +
        fL('M120 16V30', fPh, 3) +
        fR(98, 30, 44, 20) +
        fT(120, 44, '95-96', { s: 11 }) +
        fT(150, 44, 'thermique F1', { a: 'start', s: 11 }) +
        fL('M120 50V62M120 86V104M120 128V150M120 176V205') +
        fL('M120 62h8M126 62l-6 24') +
        fT(140, 78, 'S1 arrêt (fermé au repos)', { a: 'start', s: 11 }) +
        fL('M120 128l-14-22') +
        fDot(120, 104) +
        fT(72, 120, 'S2 marche', { a: 'end', s: 11 }) +
        fL('M120 96H190V104M190 128V140H120', 'var(--ok)', 3) +
        fL('M190 128l-14-22', 'var(--ok)', 3) +
        fDot(190, 104, 'var(--ok)') +
        fDot(120, 96) +
        fDot(120, 140) +
        fT(200, 120, 'KM1 13-14', { a: 'start', s: 11, c: 'var(--ok)' }) +
        fR(96, 150, 48, 26, 'var(--volt)') +
        fT(120, 168, 'A1 A2', { s: 11, c: '#1d2b4f' }) +
        fT(154, 168, 'bobine KM1', { a: 'start', s: 11 }) +
        fL('M120 205V212', fNe, 3) +
        fT(120, 226, 'N', { c: fNe })
    ),
  chemin: () =>
    fSvg(
      105,
      'De la centrale à la prise : on élève la tension pour transporter, on l’abaisse pour utiliser.',
      [
        ['Centrale', '20 000 V'],
        ['Transport', '400 000 V'],
        ['Distribution', '20 000 V'],
        ['Logement', '230 V']
      ]
        .map(
          ([a, b], i) =>
            fR(4 + i * 85, 30, 76, 46, i === 1 ? 'var(--kobg)' : i === 3 ? 'var(--okbg)' : 'var(--paper)') +
            fT(42 + i * 85, 50, a, { s: 11 }) +
            fT(42 + i * 85, 66, b, { s: 11, c: 'var(--ink2)' }) +
            (i < 3 ? fL(`M${80 + i * 85} 53h9`, 'var(--ink)', 3) : '')
        )
        .join('') +
        ['élévateur', 'poste source', 'poste de quartier']
          .map((t, i) => fT(84 + i * 85, i % 2 ? 94 : 20, t, { s: 10, c: 'var(--ink2)' }))
          .join('')
    ),
  protec: () =>
    fSvg(
      90,
      'La règle d’or : le calibre se place entre le courant demandé et le courant supporté par le câble.',
      fL('M20 45H325M315 38l10 7-10 7', 'var(--ink)', 2.5) +
        [
          [70, 'Ib', 'demandé', 'var(--blue)'],
          [165, 'In', 'calibre', 'var(--ok)'],
          [262, 'Iz', 'supporté par le câble', 'var(--ko)']
        ]
          .map(
            ([x, a, b, c]) =>
              `<circle cx="${x}" cy="45" r="8" fill="${c}"/>` +
              fT(x, 28, a, { s: 16, c }) +
              fT(x, 72, b, { s: 11 })
          )
          .join('')
    ),
  pvc: () =>
    fSvg(
      110,
      'Installation photovoltaïque : continu à gauche de l’onduleur, alternatif à droite.',
      [0, 1, 2]
        .map(
          i =>
            `<g transform="translate(${6 + i * 26} 20) skewX(-14)">` +
            fR(8, 0, 22, 32, 'light-dark(#2c4a7c,#3d64a8)') +
            '</g>'
        )
        .join('') +
        fL('M86 36H112M148 36H166', 'var(--ko)', 3) +
        fR(112, 22, 36, 28) +
        fT(130, 40, 'coupe', { s: 10 }) +
        fR(166, 16, 58, 40, 'var(--volt)') +
        fT(195, 40, 'onduleur', { s: 10.5, c: '#1d2b4f' }) +
        fL('M224 36H244M284 36H296', fPh, 3) +
        fR(244, 22, 40, 28) +
        fT(264, 40, '30 mA', { s: 10 }) +
        fR(296, 18, 40, 36) +
        fT(316, 40, 'tableau', { s: 9.5 }) +
        fT(110, 78, 'continu : arc dangereux', { s: 11, c: 'var(--ko)' }) +
        fT(262, 78, 'alternatif 230 V', { s: 11, c: fPh }) +
        fT(170, 100, 'Pour arrêter : alternatif d’abord, continu ensuite.', { s: 11 })
    ),
  rj: () =>
    fSvg(
      120,
      'T568B, contacts vers toi : la paire verte est à cheval sur les broches 3 et 6.',
      [
        ['#f57c00', 1],
        ['#f57c00', 0],
        ['#2e9e44', 1],
        ['#2b78d8', 0],
        ['#2b78d8', 1],
        ['#2e9e44', 0],
        ['#8a5a3c', 1],
        ['#8a5a3c', 0]
      ]
        .map(
          ([c, s], i) =>
            `<rect x="${48 + i * 32}" y="10" width="20" height="70" rx="4" fill="${s ? '#fff' : c}" stroke="${c}" stroke-width="2"/>` +
            (s
              ? `<path d="M${51 + i * 32} 28h14M${51 + i * 32} 45h14M${51 + i * 32} 62h14" stroke="${c}" stroke-width="6"/>`
              : '') +
            fT(58 + i * 32, 98, i + 1)
        )
        .join('') + fL('M122 104V112H218V104', '#2e9e44', 2.5)
    ),
  prevention: () =>
    fSvg(
      120,
      'Du danger au dommage : il suffit de couper un seul maillon pour éviter l’accident.',
      [
        ['Danger', 'le vide', 'var(--volt2)'],
        ['Situation', 'travail en haut', 'var(--volt2)'],
        ['Événement', 'la chaise bascule', 'var(--kobg)'],
        ['Dommage', 'fracture', 'var(--kobg)']
      ]
        .map(
          ([a, b, f], i) =>
            fR(4 + i * 85, 34, 77, 50, f) +
            fT(42 + i * 85, 55, a, { s: 11.5 }) +
            fT(42 + i * 85, 72, b, { s: 8.4, w: 600 }) +
            (i < 3 ? fL(`M${81 + i * 85} 59h7M${85 + i * 85} 55l4 4-4 4`, 'var(--ink)', 2) : '')
        )
        .join('') +
        fT(42, 22, 'supprimer', { s: 11, c: 'var(--ok)' }) +
        fT(127, 22, 'garde-corps', { s: 11, c: 'var(--ok)' }) +
        fT(212, 106, 'plateforme stable', { s: 11, c: 'var(--ok)' })
    )
};
const FIGS = {
  bases: { 'Suivre le courant dans un vrai circuit': 'circuit', 'Associations de résistances': 'serpar' },
  alternatif: {
    'Le courant alternatif sinusoïdal': 'sinus',
    'Le réseau triphasé': 'tri',
    'Couplage étoile et triangle': 'yd'
  },
  reseau: { 'Du site de production à la prise': 'chemin', 'Le défaut en schéma TT, calculé': 'tt' },
  protections: {
    'Le disjoncteur magnétothermique (divisionnaire)': 'courbe',
    'Le dispositif différentiel (DDR)': 'ddr'
  },
  cables: { 'Choisir une section, la méthode complète': 'protec' },
  eclairage: { 'Va-et-vient (VV)': 'vv', 'Télérupteur (TL)': 'tl' },
  logement: { "La salle de bain (salle d'eau)": 'volumes' },
  pieces: { "Tracer les volumes d'une salle de bains, avec un mètre": 'volumes' },
  tableau: { 'Du branchement aux circuits : la carte du tableau': 'tableau' },
  moteurs: { 'La commande marche-arrêt avec auto-maintien': 'automaintien' },
  comm: { 'La prise RJ45 et le câble à paires torsadées': 'rj' },
  pv: { "L'onduleur": 'pvc' },
  pse: { "Le schéma de l'apparition du dommage, sur un exemple": 'prevention' }
};
