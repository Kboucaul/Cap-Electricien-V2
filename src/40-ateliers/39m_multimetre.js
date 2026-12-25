/**
 * Labo multimètre : prendre l'appareil en main pour de vrai
 *
 * Chaque montage est un petit circuit (MM_S : sources et résistances entre des nœuds). Le multimètre y est branché
 * comme un vrai : 10 MΩ en voltmètre, 0,03 Ω sur la borne 10 A, un petit courant en ohmmètre. L'affichage est donc
 * calculé, y compris quand on se trompe (mauvais calibre, mauvaise borne, circuit resté sous tension).
 * État : S.mm = { n° de mission: étoiles }.
 */
/** Potentiels d'un petit réseau. E = [{ a, b, r }] ou [{ a, b, v, ph, r }] ; résout la partie réelle et l'imaginaire. */
function mmPot(E) {
  const N = [...new Set(E.flatMap(e => [e.a, e.b]))],
    n = N.length,
    ix = k => N.indexOf(k),
    M = Array.from({ length: n }, () => new Array(n + 2).fill(0));
  for (let i = 0; i < n; i++) M[i][i] = 1e-11;
  if (n) M[0][0] += 1;
  E.forEach(e => {
    const i = ix(e.a),
      j = ix(e.b),
      g = 1 / e.r;
    if (i === j) return;
    M[i][i] += g;
    M[j][j] += g;
    M[i][j] -= g;
    M[j][i] -= g;
    if (e.v) {
      const p = ((e.ph || 0) * Math.PI) / 180;
      [Math.cos(p), Math.sin(p)].forEach((c, k) => {
        M[i][n + k] += e.v * c * g;
        M[j][n + k] -= e.v * c * g;
      });
    }
  });
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) {
      if (r === c || !M[r][c]) continue;
      const f = M[r][c] / M[c][c];
      for (let k = c; k < n + 2; k++) M[r][k] -= f * M[c][k];
    }
  }
  return (a, b) => {
    const i = ix(a),
      j = ix(b),
      v = (q, k) => (q < 0 ? 0 : M[q][n + k] / M[q][q]);
    const re = v(i, 0) - v(j, 0),
      im = v(i, 1) - v(j, 1);
    return Math.abs(im) < 1e-9 ? re : Math.hypot(re, im);
  };
}
const mmOhm = r =>
  r > 2e7
    ? ['OL', '']
    : r >= 1e6
      ? [fr(rd(r / 1e6, 2)), 'MΩ']
      : r >= 1000
        ? [fr(rd(r / 1000, 2)), 'kΩ']
        : r >= 100
          ? [fr(Math.round(r)), 'Ω']
          : [fr(rd(r, 1)), 'Ω'];
/** Ce que l'appareil affiche. m = { mode, borne: 'V' | 'A', r, n (nœuds du fil rouge et du fil noir) }, E : le circuit, dc */
function mmLit(m, E, dc) {
  const { mode, borne, r, n } = m;
  if (mode === 'off') return { v: '', u: '' };
  const pose = r && n && r !== n,
    src = E.some(e => e.v);
  if (pose && borne === 'A') {
    const I = Math.abs(mmPot([...E, { a: r, b: n, r: 0.03 }])(r, n)) / 0.03;
    if (I > 10) return { v: '---', u: '', grille: 1, I };
    if (mode === 'A') return { v: fr(I.toFixed(2)), u: 'A', I };
  }
  if (mode === 'A') return { v: '0,00', u: 'A', I: 0, borneV: borne === 'V' && pose };
  const U = pose && borne === 'V' ? mmPot([...E, { a: r, b: n, r: 1e7 }])(r, n) : 0;
  if (mode === 'V~' || mode === 'V=') {
    const bon = (mode === 'V=') === !!dc,
      a = Math.abs(U);
    if (!bon)
      return {
        v: a > 3 ? (mode === 'V=' ? '0,03' : '0,1') : '0,0',
        u: mode === 'V=' ? 'V⎓' : 'V~',
        faux: a > 3,
        U
      };
    const x = dc ? U : a;
    return { v: fr(a >= 100 ? Math.round(x) : x.toFixed(1)), u: dc ? 'V⎓' : 'V~', U };
  }
  if (!pose || borne === 'A') return { v: 'OL', u: '', R: Infinity };
  if (src && Math.abs(U) > 3) return { v: 'Err', u: '', live: 1, U };
  // un petit courant de mesure, sources éteintes
  const P = mmPot([...E.map(e => ({ a: e.a, b: e.b, r: e.r })), { a: r, b: n, v: 1, r: 1e9 }]),
    R0 = Math.abs(P(r, n)),
    R = (R0 * 1e9) / Math.max(1e-12, 1 - R0),
    [v, u] = mmOhm(R);
  return { v, u, R, bip: mode === 'bip' && R < 30 };
}
const MM_POS = [
  ['off', 'OFF', 180],
  ['V~', 'V~', 144],
  ['V=', 'V⎓', 108],
  ['ohm', 'Ω', 72],
  ['bip', '•))', 36],
  ['A', 'A~', 0]
];

// ---------- les dessins ----------
const mmPrise = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-78" y="-78" width="156" height="156" rx="22" fill="#fff" stroke="#b9c3d8" stroke-width="3"/><circle r="58" fill="#eef2f9" stroke="#b9c3d8" stroke-width="3"/><circle r="50" fill="#dfe6f2"/><circle cx="-26" cy="4" r="9" fill="#14182a"/><circle cx="26" cy="4" r="9" fill="#14182a"/><circle cy="-32" r="8" fill="#c9ccd4" stroke="#8d97a8" stroke-width="2.5"/></g>`;
const mmVis = (x, y, c = '#c98f12') =>
  `<circle cx="${x}" cy="${y}" r="15" fill="${c}" stroke="#14204a" stroke-width="2.5"/><path d="M${x - 8} ${y}h16" stroke="#14204a" stroke-width="3"/>`;
const mmDisj = (x, y, on) =>
  `<g data-sw="q" role="button" tabindex="0" aria-label="Disjoncteur, ${on ? 'fermé' : 'ouvert'}"><rect x="${x - 27}" y="${y - 45}" width="54" height="90" rx="7" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/><rect x="${x - 13}" y="${y - 21}" width="26" height="42" rx="5" fill="#aab5cc"/><rect x="${x - 10}" y="${on ? y - 18 : y}" width="20" height="18" rx="4" fill="${on ? '#1f55c8' : '#e0382f'}"/><text x="${x}" y="${y - 29}" text-anchor="middle">${on ? 'I' : 'O'}</text><text x="${x}" y="${y + 38}" text-anchor="middle">20 A</text></g>`;
const mmFil = (d, c) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
/**
 * Les missions : { n, dit, i(variante) → { E(sw), pts: { nœud: [x, y, nom] }, svg(sw), sw, dc, pret(m, l), q, D, x, min } }
 * pret : la mesure demandée est faite, on peut conclure · min : nombre de mesures différentes avant de conclure
 */
const mmSrc = (a, b, v, ph) => ({ a, b, v, ph, r: 0.2 });
const MM_M = [
  {
    n: 'La tension d’une prise',
    dit: 'Mesure la tension entre la phase et le neutre de cette prise.',
    ind: 'Alternatif : V~. Fil noir sur COM, fil rouge sur VΩ. Une pointe dans chaque trou.',
    i() {
      const U = ri(226, 236);
      return {
        E: () => [mmSrc('L', 'N', U), { a: 'N', b: 'T', r: 22 }],
        pts: { N: [152, 124, 'N'], L: [204, 124, 'L'], T: [178, 84, 'terre'] },
        svg: () => mmPrise(178, 120),
        pret: (p, l) => p.is('L', 'N') && l.U > 200,
        q: 'Ta conclusion ?',
        D: [
          ['Tout est normal', 1],
          ['La tension est trop haute', 0],
          ['Il manque le neutre', 0]
        ],
        x: `${U} V : le réseau est à 230 V, à 10 % près, donc de 207 à 253 V.`
      };
    }
  },
  {
    n: 'La pile est-elle usée ?',
    dit: 'Une pile de 9 V vient d’un détecteur de fumée. Mesure sa tension.',
    ind: 'Une pile donne du continu : V⎓. Fil rouge sur le plus.',
    i() {
      const b = ri(0, 1),
        U = b ? rd(9 + Math.random() * 0.5, 1) : rd(6 + Math.random() * 0.9, 1);
      return {
        dc: 1,
        E: () => [{ a: 'P', b: 'M', v: U, r: 1.7 }],
        pts: { P: [146, 66, '+'], M: [212, 66, '−'] },
        svg: () =>
          `<rect x="112" y="74" width="134" height="132" rx="12" fill="#2a2f42"/><rect x="112" y="74" width="134" height="42" rx="12" fill="#ff8a1f"/><circle cx="146" cy="66" r="15" fill="#c9ccd4" stroke="#8d97a8" stroke-width="3"/><path d="M198 58h28v16h-28z" fill="#c9ccd4" stroke="#8d97a8" stroke-width="3"/><text x="179" y="166" text-anchor="middle" fill="#fff" class="g b">9 V</text>`,
        pret: (p, l) => p.is('P', 'M') && Math.abs(l.U || 0) > 1 && !l.faux,
        q: 'Que fais-tu de cette pile ?',
        D: [
          ['Je la garde, elle est bonne', b],
          ['Je la remplace', !b]
        ],
        x: b
          ? `${fr(U)} V : une pile de 9 V neuve donne un peu plus de 9 V.`
          : `${fr(U)} V : loin de 9 V. Dans un détecteur de fumée, on ne prend pas le risque.`
      };
    }
  },
  {
    n: 'La terre arrive-t-elle ?',
    dit: 'La prise marche. Mais la broche de terre est-elle vraiment reliée ?',
    ind: 'Compare : phase et neutre, puis phase et terre. Avec une bonne terre, les deux valeurs sont proches.',
    i() {
      const b = ri(0, 1),
        U = ri(228, 234);
      return {
        E: () => [
          mmSrc('L', 'N', U),
          ...(b
            ? [{ a: 'N', b: 'T', r: 25 }]
            : [
                { a: 'L', b: 'T', r: 3.1e6 },
                { a: 'N', b: 'T', r: 1.4e6 }
              ])
        ],
        flou: b ? null : 'T',
        pts: { N: [152, 124, 'N'], L: [204, 124, 'L'], T: [178, 84, 'terre'] },
        svg: () => mmPrise(178, 120),
        pret: (p, l) => p.is('L', 'T') && l.U > 20,
        q: 'La terre est-elle reliée ?',
        D: [
          ['Oui, elle est bonne', b],
          ['Non, elle est coupée', !b]
        ],
        x: b
          ? 'Presque 230 V entre phase et terre : le chemin existe.'
          : 'Une valeur basse et qui bouge : la broche n’est reliée à rien. Un appareil en défaut ne ferait rien couper.'
      };
    }
  },
  {
    n: 'Le fusible',
    dit: 'Cette cartouche est sortie de son porte-fusible. Est-elle bonne ?',
    ind: 'Hors circuit, on mesure un passage : Ω, ou la position qui sonne.',
    i() {
      const b = ri(0, 1);
      return {
        E: () =>
          b
            ? [{ a: 'A', b: 'B', r: 0.1 }]
            : [
                { a: 'A', b: 'A2', r: 1 },
                { a: 'B', b: 'B2', r: 1 }
              ],
        pts: { A: [82, 120, ''], B: [278, 120, ''] },
        svg: () =>
          `<rect x="92" y="88" width="176" height="64" fill="#f6efe0" stroke="#cbbf9f" stroke-width="3"/><rect x="66" y="82" width="50" height="76" rx="9" fill="#c9ccd4" stroke="#8d97a8" stroke-width="3"/><rect x="244" y="82" width="50" height="76" rx="9" fill="#c9ccd4" stroke="#8d97a8" stroke-width="3"/><text x="180" y="118" text-anchor="middle" class="g">gG 16 A</text><text x="180" y="138" text-anchor="middle">400 V~</text>`,
        pret: (p, l, m) => p.is('A', 'B') && (m.mode === 'ohm' || m.mode === 'bip') && !l.live,
        q: 'Ce fusible ?',
        D: [
          ['Il est bon', b],
          ['Il a fondu', !b]
        ],
        x: b
          ? 'Presque 0 Ω : son fil conduit.'
          : 'OL : le fil est coupé à l’intérieur, même si rien ne se voit dehors.'
      };
    }
  },
  {
    n: 'NO ou NF ?',
    dit: 'Un bouton poussoir sans marquage. Est-il ouvert ou fermé au repos ?',
    ind: 'Mesure la continuité sans appuyer, puis en appuyant.',
    i() {
      const no = ri(0, 1);
      return {
        sw: { bp: 0 },
        E: s =>
          !!s.bp === !!no
            ? [{ a: 'A', b: 'B', r: 0.2 }]
            : [
                { a: 'A', b: 'A2', r: 1 },
                { a: 'B', b: 'B2', r: 1 }
              ],
        pts: { A: [120, 178, ''], B: [240, 178, ''] },
        svg: s =>
          `<rect x="86" y="96" width="188" height="112" rx="14" fill="#39435f"/>${mmVis(120, 178)}${mmVis(240, 178)}<g data-sw="bp" role="button" tabindex="0" aria-label="Appuyer"><rect x="136" y="${s.bp ? 74 : 54}" width="88" height="${s.bp ? 30 : 50}" rx="13" fill="#2f9d57" stroke="#1c6b3a" stroke-width="3"/><text x="180" y="${s.bp ? 94 : 85}" text-anchor="middle" fill="#fff" class="b">${s.bp ? 'appuyé' : 'appuyer'}</text></g>`,
        min: 2,
        cle: (p, l, m, s) => p.is('A', 'B') && (m.mode === 'ohm' || m.mode === 'bip') && 'bp' + s.bp,
        q: 'C’est un contact…',
        D: [
          ['NO : ouvert au repos', no],
          ['NF : fermé au repos', !no]
        ],
        ordre: 1,
        x: no
          ? 'Au repos, OL. Appuyé, ça passe : NO. C’est le bouton « marche ».'
          : 'Au repos, ça passe. Appuyé, ça coupe : NF. C’est le bouton « arrêt ».'
      };
    }
  },
  {
    n: 'Trouver le commun',
    dit: 'Un va-et-vient sans repère. Laquelle des trois bornes est le commun ?',
    ind: 'Le commun est toujours relié à une des deux autres, jamais les deux à la fois. Bascule et recommence.',
    i() {
      const [c, x, y] = shuf(['A', 'B', 'C']);
      return {
        sw: { k: 0 },
        E: s => [
          { a: c, b: s.k ? y : x, r: 0.2 },
          { a: s.k ? x : y, b: 'z', r: 1 }
        ],
        pts: { A: [100, 172, '1'], B: [180, 172, '2'], C: [260, 172, '3'] },
        svg: s =>
          `<rect x="64" y="24" width="232" height="186" rx="16" fill="#e9edf5" stroke="#8d97a8" stroke-width="3"/><g data-sw="k" role="button" tabindex="0" aria-label="Basculer"><rect x="130" y="42" width="100" height="88" rx="11" fill="#fff" stroke="#8d97a8" stroke-width="3"/><path d="M130 ${s.k ? 86 : 42}h100v44h-100z" fill="#dbe3f1"/><text x="180" y="91" text-anchor="middle" class="b">basculer</text></g>${[100, 180, 260].map(q => mmVis(q, 172)).join('')}`,
        min: 3,
        cle: (p, l, m, s) => (m.mode === 'ohm' || m.mode === 'bip') && [p.r, p.n].sort().join('') + s.k,
        q: 'Le commun est la borne…',
        D: [
          ['1', c === 'A'],
          ['2', c === 'B'],
          ['3', c === 'C']
        ],
        ordre: 1,
        x: `La borne ${'ABC'.indexOf(c) + 1} : elle passe avec une navette, puis avec l’autre quand on bascule. Les deux navettes, elles, ne se touchent jamais.`
      };
    }
  },
  {
    n: 'Le cordon coupé',
    dit: 'Cette rallonge ne marche plus. Quel fil est coupé ?',
    ind: 'Un fil à la fois : une pointe sur la fiche, l’autre au même endroit sur la prise.',
    i() {
      const k = ri(0, 3),
        F = ['L', 'N', 'T'];
      return {
        E: () =>
          F.map((f, i) =>
            i === k ? { a: f + '1', b: f + 'x', r: 1 } : { a: f + '1', b: f + '2', r: 0.3 }
          ).concat(k < 3 ? [{ a: F[k] + '2', b: F[k] + 'y', r: 1 }] : []),
        pts: {
          L1: [58, 78, ''],
          N1: [58, 122, ''],
          T1: [58, 166, ''],
          L2: [302, 78, ''],
          N2: [302, 122, ''],
          T2: [302, 166, '']
        },
        svg: () =>
          `<rect x="20" y="42" width="78" height="160" rx="18" fill="#39435f"/><rect x="262" y="42" width="78" height="160" rx="18" fill="#39435f"/><path d="M98 122C150 40 200 200 262 122" fill="none" stroke="#f1f4fa" stroke-width="26"/><path d="M98 122C150 40 200 200 262 122" fill="none" stroke="#b9c3d8" stroke-width="3"/>${[
            ['#8a4f2a', 78],
            ['#2f8fdc', 122],
            ['#58b947', 166]
          ]
            .map(
              ([c, y]) =>
                `<rect x="${76}" y="${y - 6}" width="22" height="12" rx="4" fill="${c}"/><rect x="262" y="${y - 6}" width="22" height="12" rx="4" fill="${c}"/>`
            )
            .join(
              ''
            )}<text x="59" y="30" text-anchor="middle" class="g">Fiche</text><text x="301" y="30" text-anchor="middle" class="g">Prise</text>`,
        min: 3,
        cle: (p, l, m) => (m.mode === 'ohm' || m.mode === 'bip') && p.r && p.n && p.r[0] === p.n[0] && p.r[0],
        q: 'Quel fil est coupé ?',
        D: [
          ['La phase (marron)', k === 0],
          ['Le neutre (bleu)', k === 1],
          ['La terre (vert-jaune)', k === 2],
          ['Aucun', k === 3]
        ],
        ordre: 1,
        x:
          k === 2
            ? 'La rallonge marcherait encore, et c’est le pire : rien ne le montre, et plus personne n’est protégé.'
            : k === 3
              ? 'Les trois fils passent. Le défaut est ailleurs : la prise du mur, ou l’appareil.'
              : 'OL sur ce fil, presque 0 Ω sur les autres. On jette la rallonge, on ne la rafistole pas.'
      };
    }
  },
  {
    n: 'La résistance du chauffe-eau',
    dit: 'Un ballon de 2 400 W ne chauffe plus. Mesure sa résistance.',
    ind: 'On ne mesure jamais des ohms sous tension : coupe d’abord le disjoncteur.',
    i() {
      const b = ri(0, 1);
      return {
        sw: { q: 1 },
        E: s => [
          mmSrc('L', 'N', 230),
          ...(s.q
            ? [
                { a: 'L', b: 'A', r: 0.05 },
                { a: 'N', b: 'B', r: 0.05 }
              ]
            : []),
          ...(b
            ? [{ a: 'A', b: 'B', r: 22 }]
            : [
                { a: 'A', b: 'x', r: 1 },
                { a: 'B', b: 'y', r: 1 }
              ])
        ],
        pts: { A: [218, 176, ''], B: [272, 176, ''] },
        svg: s =>
          `${mmFil('M80 82H150V200H218V178', '#d8402f')}${mmFil('M80 104H132V214H272V178', '#2f8fdc')}<path d="M186 40q0 -26 58 -26t58 26v112q0 26 -58 26t-58 -26z" fill="#f7f9ff" stroke="#8d97a8" stroke-width="3"/><path d="M218 156v-60q0 -14 13 -14t13 14v40q0 10 7 10t7 -10v-40q0 -14 14 -14v74" fill="none" stroke="#ff7a2a" stroke-width="7"/><text x="244" y="58" text-anchor="middle" class="g">2 400 W</text>${mmVis(218, 176)}${mmVis(272, 176)}${mmDisj(58, 92, s.q)}`,
        pret: (p, l, m, s) => p.is('A', 'B') && (m.mode === 'ohm' || m.mode === 'bip') && !s.q,
        q: 'Et cette résistance ?',
        D: [
          ['Elle est bonne', b],
          ['Elle est coupée', !b]
        ],
        x: b
          ? '230² ÷ 2 400 = 22 Ω : c’est la bonne valeur. On cherche ailleurs, vers le thermostat.'
          : 'OL au lieu de 22 Ω : elle est coupée, elle ne chauffera plus.'
      };
    }
  },
  {
    n: 'Mesurer un courant',
    dit: 'Le fil de phase du radiateur est ouvert entre A et B. Mesure le courant.',
    ind: 'En série, sur la borne 10 A : le courant doit traverser l’appareil. Puis A~, et on remet le courant.',
    i() {
      const P = pick([750, 1000, 1500]),
        R = (230 * 230) / P;
      return {
        sw: { q: 0 },
        E: s => [
          mmSrc('L', 'N', 230),
          ...(s.q ? [{ a: 'L', b: 'A', r: 0.05 }] : []),
          { a: 'B', b: 'N', r: R }
        ],
        pts: { A: [148, 66, 'A'], B: [220, 66, 'B'], N: [150, 196, 'N'] },
        svg: s =>
          `${mmFil('M80 66H140', '#d8402f')}${mmFil('M228 66H300V96', '#e08a1f')}${mmFil('M300 168V196H80', '#2f8fdc')}<rect x="254" y="92" width="92" height="80" rx="9" fill="#fff" stroke="#8d97a8" stroke-width="3"/>${[268, 284, 300, 316, 332].map(q => `<path d="M${q} 102v40" stroke="${s.q ? '#c9ccd4' : '#c9ccd4'}" stroke-width="8" stroke-linecap="round"/>`).join('')}<text x="300" y="164" text-anchor="middle" class="b">${dNum(P)} W</text>${mmDisj(58, 66, s.q)}`,
        pret: (p, l) => p.is('A', 'B') && l.I > 1 && !l.grille,
        q: 'Ce courant est-il normal ?',
        D: [
          [`Oui : ${dNum(P)} ÷ 230`, 1],
          ['Non, il est trop fort', 0],
          ['Non, il est trop faible', 0]
        ],
        x: `${dNum(P)} W ÷ 230 V = ${fr(rd(P / 230, 1))} A. Avant de partir, remets le fil rouge sur VΩ : oublié sur 10 A, il fera un court-circuit à la prochaine mesure de tension.`
      };
    }
  },
  {
    n: 'Le transformateur de sonnette',
    dit: 'La sonnette est muette. Le transformateur 230 V / 8 V est-il en cause ?',
    ind: 'Vérifie ce qui entre, puis ce qui sort. Des deux côtés, c’est de l’alternatif.',
    i() {
      const b = ri(0, 1);
      return {
        E: () => [
          mmSrc('P', 'Q', 231),
          ...(b
            ? [{ a: 'S', b: 'T', v: 9.1, r: 0.8 }]
            : [
                { a: 'S', b: 's', r: 1 },
                { a: 'T', b: 't', r: 1 }
              ])
        ],
        pts: { P: [92, 46, ''], Q: [148, 46, ''], S: [212, 190, ''], T: [268, 190, ''] },
        svg: () =>
          `<rect x="58" y="24" width="244" height="190" rx="14" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/>${mmVis(92, 46)}${mmVis(148, 46)}${mmVis(212, 190)}${mmVis(268, 190)}<text x="120" y="86" text-anchor="middle" class="g">230 V~</text><text x="240" y="162" text-anchor="middle" class="g">8 V~</text><path d="M92 116q8 -13 16 0t16 0t16 0t16 0M196 116q8 -13 16 0t16 0t16 0t16 0" fill="none" stroke="#c98f12" stroke-width="5"/><path d="M172 100v32M182 100v32" stroke="#5d6880" stroke-width="5"/>`,
        min: 2,
        cle: (p, l, m) => m.mode === 'V~' && (p.is('P', 'Q') ? 'p' : p.is('S', 'T') ? 's' : ''),
        q: 'Le transformateur ?',
        D: [
          ['Il est bon', b],
          ['Il est à remplacer', !b]
        ],
        x: b
          ? 'Il reçoit 230 V et rend un peu plus de 8 V à vide : normal. Le défaut est vers le bouton ou la sonnette.'
          : 'Il reçoit 230 V, et rien ne sort : un de ses bobinages est coupé.'
      };
    }
  },
  {
    n: 'Trouver le neutre',
    dit: 'Une arrivée triphasée sans repère : trois phases et un neutre. Où est le neutre ?',
    ind: 'Entre deux phases, 400 V. Entre une phase et le neutre, 230 V.',
    i() {
      const L = shuf(['1', '2', '3', '4']),
        n = L[3];
      return {
        E: () => [0, 1, 2].map(i => mmSrc('b' + L[i], 'b' + n, 231, i * 120)),
        pts: { b1: [66, 122, '1'], b2: [142, 122, '2'], b3: [218, 122, '3'], b4: [294, 122, '4'] },
        svg: () =>
          `${[66, 142, 218, 294].map(x => `<rect x="${x - 34}" y="54" width="68" height="136" rx="9" fill="#dfe6f2" stroke="#8d97a8" stroke-width="3"/><path d="M${x} 190v34" stroke="#39435f" stroke-width="11"/>${mmVis(x, 122)}`).join('')}`,
        min: 3,
        cle: (p, l, m) => m.mode === 'V~' && l.U > 100 && [p.r, p.n].sort().join(''),
        q: 'Le neutre est sur la borne…',
        D: ['1', '2', '3', '4'].map(z => [z, z === n]),
        ordre: 1,
        x: `La borne ${n} : elle donne 230 V avec les trois autres. Les phases, entre elles, donnent 400 V.`
      };
    }
  },
  {
    n: 'Les enroulements du moteur',
    dit: 'Barrettes retirées, moteur débranché. Contrôle ses trois enroulements.',
    ind: 'U1 avec U2, V1 avec V2, W1 avec W2. Sur la plaque, ils ne sont pas face à face.',
    i() {
      const k = ri(0, 4),
        F = ['U', 'V', 'W'],
        R = pick([4.6, 8.2, 11.5]);
      return {
        E: () =>
          F.flatMap((f, i) =>
            i === k
              ? [
                  { a: f + '1', b: f + 'x', r: 1 },
                  { a: f + '2', b: f + 'y', r: 1 }
                ]
              : [{ a: f + '1', b: f + '2', r: R }]
          ),
        pts: {
          W2: [94, 78, 'W2'],
          U2: [180, 78, 'U2'],
          V2: [266, 78, 'V2'],
          U1: [94, 168, 'U1'],
          V1: [180, 168, 'V1'],
          W1: [266, 168, 'W1']
        },
        svg: () =>
          `<rect x="42" y="26" width="276" height="194" rx="16" fill="#5d6880"/><rect x="54" y="38" width="252" height="170" rx="10" fill="#2a2f42"/>${[94, 180, 266].flatMap(x => [78, 168].map(y => mmVis(x, y))).join('')}`,
        min: 3,
        cle: (p, l, m) => (m.mode === 'ohm' || m.mode === 'bip') && p.r && p.n && p.r[0] === p.n[0] && p.r[0],
        q: 'Ce moteur ?',
        D: [
          ['Ses enroulements sont bons', k > 2],
          ['Un enroulement est coupé', k < 3]
        ],
        ordre: 1,
        x:
          k > 2
            ? `Trois fois ${fr(R)} Ω : les enroulements sont identiques. Reste à vérifier l’isolement avec la masse, à 500 V.`
            : `${F[k]}1 et ${F[k]}2 : OL. Les deux autres font ${fr(R)} Ω. Le moteur ne tournera pas correctement.`
      };
    }
  },
  {
    n: 'Trois fils sans couleur',
    dit: 'Une vieille installation, trois fils noirs. Lequel est la phase ?',
    ind: 'Mesure les trois couples, en alternatif. La phase est le fil commun aux deux mesures à 230 V.',
    i() {
      const [l, n, t] = shuf(['1', '2', '3']);
      return {
        E: () => [mmSrc('b' + l, 'b' + n, 231), { a: 'b' + n, b: 'b' + t, r: 24 }],
        pts: { b1: [96, 128, '1'], b2: [180, 128, '2'], b3: [264, 128, '3'] },
        svg: () =>
          `${[96, 180, 264].map(x => `<path d="M${x} 236V150" stroke="#2a2f42" stroke-width="12"/><rect x="${x - 32}" y="66" width="64" height="106" rx="9" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/>${mmVis(x, 128)}`).join('')}`,
        min: 3,
        cle: (p, l2, m) => m.mode === 'V~' && p.r && p.n && [p.r, p.n].sort().join(''),
        q: 'La phase est le fil…',
        D: ['1', '2', '3'].map(z => [z, z === l]),
        ordre: 1,
        x: `Le fil ${l} : 230 V avec chacun des deux autres. Entre le neutre et la terre, presque 0. Pour distinguer ces deux-là, il faut encore remonter jusqu’au tableau.`
      };
    }
  },
  {
    n: 'Phase ou neutre coupé ?',
    dit: 'Cette prise est morte, mais le disjoncteur est levé. Quel fil manque ?',
    ind: 'La broche de terre sert de témoin : phase et neutre, puis phase et terre.',
    i() {
      const b = ri(0, 1),
        U = ri(228, 235);
      return {
        E: () =>
          b
            ? [
                { a: 'G', b: 'T', v: U, r: 24 },
                { a: 'N', b: 'T', r: 24 },
                { a: 'G', b: 'L', r: 9e7 }
              ]
            : [mmSrc('L', 'T', U), { a: 'N', b: 'T', r: 2e8 }, { a: 'L', b: 'N', r: 4e8 }],
        pts: { N: [152, 124, 'N'], L: [204, 124, 'L'], T: [178, 84, 'terre'] },
        svg: () => mmPrise(178, 120),
        min: 2,
        cle: (p, l, m) => m.mode === 'V~' && (p.is('L', 'N') ? 'ln' : p.is('L', 'T') ? 'lt' : ''),
        q: 'Quel fil est coupé en amont ?',
        D: [
          ['La phase', b],
          ['Le neutre', !b]
        ],
        ordre: 1,
        x: b
          ? 'Une vingtaine de volts, c’est une tension fantôme : un fil en l’air à côté d’un autre. La phase n’arrive plus. On remonte vers la prise précédente.'
          : 'Presque rien entre phase et neutre, 230 V entre phase et terre : la phase est là, le neutre manque. La prise est morte, et pourtant dangereuse.'
      };
    }
  },
  {
    n: 'La rallonge qui faiblit',
    dit: 'Au bout de la rallonge, le chauffage de chantier tire 12 A. Mesure la tension à vide, puis en charge.',
    ind: 'Une pointe dans chaque trou. Lis d’abord sans l’appareil, puis allume-le.',
    i() {
      const b = ri(0, 1),
        L = b ? 20 : 50,
        S2 = b ? 2.5 : 1.5,
        Rl = (2 * 0.0225 * L) / S2,
        U = 232;
      return {
        sw: { c: 0 },
        E: s => [mmSrc('A', 'N', U), { a: 'A', b: 'L', r: Rl }, ...(s.c ? [{ a: 'L', b: 'N', r: 19 }] : [])],
        pts: { N: [196, 128, ''], L: [240, 128, ''] },
        svg: s =>
          `<path d="M20 200C60 90 100 220 150 128" fill="none" stroke="#e8590c" stroke-width="9" stroke-linecap="round"/><text x="20" y="40" class="g">${L} m en ${fr(S2)} mm²</text>${mmPrise(218, 126, 0.86)}<g data-sw="c" role="button" tabindex="0" aria-label="Allumer le chauffage"><rect x="292" y="60" width="58" height="116" rx="9" fill="${s.c ? '#c2352b' : '#39435f'}"/><path d="M304 84h34M304 104h34M304 124h34" stroke="${s.c ? '#ffcf1a' : '#8d97a8'}" stroke-width="6" stroke-linecap="round"/><text x="321" y="164" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">${s.c ? 'ON' : 'OFF'}</text></g>`,
        min: 2,
        cle: (p, l, m, s) => p.is('L', 'N') && m.mode === 'V~' && 'c' + s.c,
        q: 'Cette rallonge convient-elle ?',
        D: [
          ['Oui, la chute est faible', b],
          ['Non, elle est trop longue ou trop fine', !b]
        ],
        ordre: 1,
        x: b
          ? 'Quelques volts perdus en charge, moins de 5 % : c’est bon.'
          : 'À vide, tout semble normal. En charge, plus de 15 V disparaissent dans le câble, plus de 5 %. Un appareil faiblit, et la rallonge chauffe. Une tension se juge toujours en charge.'
      };
    }
  },
  {
    n: 'La bobine du contacteur',
    dit: 'Le contacteur du ballon ne colle plus. Est-ce sa bobine ?',
    ind: 'Coupe la commande, puis mesure en ohms entre A1 et A2.',
    i() {
      const b = ri(0, 1),
        R = pick([1350, 1800, 2400]);
      return {
        sw: { q: 1 },
        E: s => [
          mmSrc('L', 'N', 230),
          ...(s.q
            ? [
                { a: 'L', b: 'A1', r: 0.05 },
                { a: 'N', b: 'A2', r: 0.05 }
              ]
            : []),
          ...(b
            ? [{ a: 'A1', b: 'A2', r: R }]
            : [
                { a: 'A1', b: 'x', r: 1 },
                { a: 'A2', b: 'y', r: 1 }
              ])
        ],
        pts: { A1: [208, 66, 'A1'], A2: [208, 186, 'A2'] },
        svg: s =>
          `${mmFil('M80 82H130V66H208', '#d8402f')}${mmFil('M80 104H118V186H208', '#2f8fdc')}<rect x="172" y="34" width="150" height="184" rx="12" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/><rect x="232" y="96" width="66" height="60" rx="7" fill="#2a2f42"/><text x="265" y="132" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">25 A</text>${mmVis(208, 66)}${mmVis(208, 186)}${mmDisj(52, 92, s.q)}`,
        pret: (p, l, m, s) => p.is('A1', 'A2') && (m.mode === 'ohm' || m.mode === 'bip') && !s.q,
        q: 'Cette bobine ?',
        D: [
          ['Elle est bonne', b],
          ['Elle est coupée', !b]
        ],
        x: b
          ? 'Elle conduit : une bobine de ce genre fait quelques centaines d’ohms à quelques kilo-ohms. S’il ne colle pas, c’est la commande qui n’arrive pas : disjoncteur 2 A, contact du compteur.'
          : 'OL : son fil est coupé. Contacteur à remplacer.'
      };
    }
  },
  {
    n: 'Le contact qui colle',
    dit: 'Le ballon chauffe toute la journée. Contrôle le contact 1-2 du contacteur, bobine sans tension.',
    ind: 'Disjoncteur coupé. Au repos, ce contact doit être ouvert.',
    i() {
      const b = ri(0, 1);
      return {
        sw: { q: 1 },
        E: s => [
          mmSrc('L', 'N', 230),
          { a: 'N', b: 'c', r: 1 },
          ...(s.q ? [{ a: 'L', b: 'P1', r: 0.05 }] : []),
          ...(b ? [{ a: 'P1', b: 'P2', r: 0.3 }] : []),
          { a: 'P2', b: 'd', r: 24 },
          ...(s.q ? [{ a: 'd', b: 'N', r: 0.05 }] : [])
        ],
        pts: { P1: [208, 66, '1'], P2: [208, 186, '2'] },
        svg: s =>
          `${mmFil('M80 92H130V66H208', '#d8402f')}<rect x="172" y="34" width="150" height="184" rx="12" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/><path d="M208 84V104M208 168V148L190 112" stroke="#14204a" stroke-width="4" fill="none" stroke-linecap="round"/><text x="236" y="118" class="g">bobine</text><text x="236" y="142" class="g">au repos</text>${mmVis(208, 66)}${mmVis(208, 186)}${mmDisj(52, 92, s.q)}`,
        pret: (p, l, m, s) => p.is('P1', 'P2') && (m.mode === 'ohm' || m.mode === 'bip') && !s.q,
        q: 'Ce contact ?',
        D: [
          ['Il est soudé : contacteur à changer', b],
          ['Il est ouvert, c’est normal', !b]
        ],
        x: b
          ? 'Il passe alors que la bobine est au repos : ses pastilles se sont soudées. Le ballon chauffe jour et nuit.'
          : 'OL au repos : il est sain. On cherche ailleurs : contacteur resté sur I, ou contact du compteur toujours fermé.'
      };
    }
  },
  {
    n: 'Le court-circuit dans le câble',
    dit: 'Câble débranché des deux côtés. Deux de ses fils se touchent. Lesquels ?',
    ind: 'Mesure les trois couples. Un seul doit sonner.',
    i() {
      const P = [
          ['L', 'N'],
          ['L', 'T'],
          ['N', 'T']
        ],
        k = ri(0, 2);
      return {
        E: () => P.map(([a, b], i) => (i === k ? { a, b, r: 0.4 } : { a, b: b + 'z' + i, r: 1 })),
        pts: { L: [286, 74, ''], N: [286, 122, ''], T: [286, 170, ''] },
        svg: () =>
          `<rect x="10" y="94" width="150" height="56" rx="14" fill="#8b95a9"/>${[
            ['#8a4f2a', 74],
            ['#2f8fdc', 122],
            ['#58b947', 170]
          ]
            .map(
              ([c, y]) =>
                mmFil(`M156 122C200 122 200 ${y} 262 ${y}`, c) +
                `<path d="M262 ${y}h24" stroke="#c98f12" stroke-width="6"/>`
            )
            .join('')}`,
        min: 3,
        cle: (p, l, m) => (m.mode === 'ohm' || m.mode === 'bip') && p.r && p.n && [p.r, p.n].sort().join(''),
        q: 'Quels fils se touchent ?',
        D: [
          ['Phase et neutre', k === 0],
          ['Phase et terre', k === 1],
          ['Neutre et terre', k === 2]
        ],
        ordre: 1,
        x: [
          'Phase et neutre : à la remise du courant, le disjoncteur coupe aussitôt.',
          'Phase et terre : le différentiel et le disjoncteur réagissent tout de suite.',
          'Neutre et terre : le disjoncteur ne voit rien, mais le différentiel saute dès qu’un appareil marche sur sa rangée.'
        ][k]
      };
    }
  },
  {
    n: 'L’interrupteur mal placé',
    dit: 'Lampe éteinte, ampoule retirée. Mesure entre le plot central de la douille et la terre.',
    ind: 'En alternatif, interrupteur ouvert, puis fermé.',
    i() {
      const b = ri(0, 1);
      return {
        sw: { k: 0 },
        E: s => [
          mmSrc('L', 'G', 231),
          { a: 'G', b: 'T', r: 24 },
          ...(b
            ? [
                { a: 'L', b: 'P', r: 0.1 },
                ...(s.k ? [{ a: 'G', b: 'C', r: 0.1 }] : [{ a: 'C', b: 'G', r: 5e8 }])
              ]
            : [
                { a: 'C', b: 'G', r: 0.1 },
                ...(s.k ? [{ a: 'L', b: 'P', r: 0.1 }] : [{ a: 'P', b: 'G', r: 1e6 }])
              ])
        ],
        pts: { P: [128, 104, 'plot'], C: [170, 150, 'culot'], T: [66, 186, 'terre'] },
        svg: s =>
          `<circle cx="128" cy="120" r="74" fill="#fff" stroke="#b9c3d8" stroke-width="3"/><circle cx="128" cy="120" r="54" fill="#dfe6f2" stroke="#c98f12" stroke-width="6"/><circle cx="128" cy="104" r="13" fill="#c98f12"/><g data-sw="k" role="button" tabindex="0" aria-label="Basculer l’interrupteur"><rect x="244" y="66" width="86" height="106" rx="12" fill="#fff" stroke="#8d97a8" stroke-width="3"/><rect x="264" y="84" width="46" height="70" rx="6" fill="${s.k ? '#ffe58a' : '#dfe6f2'}" stroke="#8d97a8" stroke-width="2"/><path d="M264 ${s.k ? 119 : 119}h46" stroke="#8d97a8" stroke-width="2"/></g><text x="287" y="196" text-anchor="middle" class="g">${s.k ? 'fermé' : 'ouvert'}</text>`,
        min: 2,
        cle: (p, l, m, s) => p.is('P', 'T') && m.mode === 'V~' && 'k' + s.k,
        q: 'Ta conclusion ?',
        D: [
          ['L’interrupteur coupe le neutre : à corriger', b],
          ['Il coupe bien la phase', !b]
        ],
        x: b
          ? '230 V au plot, même interrupteur ouvert. La lampe s’éteint quand même, mais celui qui change l’ampoule est en danger.'
          : 'Rien quand il est ouvert, 230 V quand il est fermé : la phase est coupée avant la douille. C’est ce qu’on veut.'
      };
    }
  },
  {
    n: 'Une phase manque',
    dit: 'Le moteur ronflait, on l’a arrêté. À l’arrivée, mesure chaque phase par rapport au neutre.',
    ind: 'Trois mesures en alternatif : L1, L2, L3, toujours avec N.',
    i() {
      const k = ri(0, 3),
        P = ['L1', 'L2', 'L3'];
      return {
        E: () => P.map((q, i) => (i === k ? { a: q, b: 'N', r: 2e6 } : mmSrc(q, 'N', 231, i * 120))),
        pts: { L1: [66, 122, 'L1'], L2: [142, 122, 'L2'], L3: [218, 122, 'L3'], N: [294, 122, 'N'] },
        svg: () =>
          `${[
            [66, '#8a4f2a'],
            [142, '#2a2f42'],
            [218, '#8d97a8'],
            [294, '#2f8fdc']
          ]
            .map(
              ([x, c]) =>
                `<path d="M${x} 236V150" stroke="${c}" stroke-width="12"/><rect x="${x - 32}" y="62" width="64" height="112" rx="9" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/>${mmVis(x, 122)}`
            )
            .join('')}`,
        min: 3,
        cle: (p, l, m) => m.mode === 'V~' && (p.r === 'N' ? p.n : p.n === 'N' ? p.r : ''),
        q: 'Que constates-tu ?',
        D: [...P.map((q, i) => [`${q} manque`, i === k]), ['Les trois sont là', k === 3]],
        ordre: 1,
        x:
          k < 3
            ? `0 V sur ${P[k]}. Sur deux phases, le moteur ne démarre pas, ronfle et grille en quelques minutes. On regarde le fusible ou le disjoncteur de cette phase.`
            : 'Trois fois 230 V : l’alimentation est bonne. On cherche du côté du moteur : enroulement, charge bloquée, couplage.'
      };
    }
  },
  {
    n: 'Que dit le fil pilote ?',
    dit: 'Le radiateur est allumé, mais il fait froid. Mesure entre le fil pilote et le neutre.',
    ind: 'En alternatif. L’absence de tension est aussi un ordre.',
    i() {
      const b = ri(0, 1);
      return {
        E: () => [mmSrc('L', 'N', 230), b ? { a: 'L', b: 'FP', r: 100 } : { a: 'FP', b: 'N', r: 8e5 }],
        pts: { L: [100, 122, 'L'], N: [180, 122, 'N'], FP: [260, 122, 'FP'] },
        svg: () =>
          `${[
            [100, '#8a4f2a'],
            [180, '#2f8fdc'],
            [260, '#22262f']
          ]
            .map(
              ([x, c]) =>
                `<path d="M${x} 236V150" stroke="${c}" stroke-width="12"/><rect x="${x - 32}" y="62" width="64" height="112" rx="9" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/>${mmVis(x, 122)}`
            )
            .join('')}`,
        pret: (p, l, m) => p.is('FP', 'N') && m.mode === 'V~',
        q: 'Quel ordre reçoit le radiateur ?',
        D: [
          ['Confort', !b],
          ['Éco', b]
        ],
        ordre: 1,
        x: b
          ? '230 V : l’alternance complète, c’est l’ordre Éco. Le radiateur obéit. C’est la centrale ou l’horloge qu’il faut régler.'
          : '0 V : pas de signal, donc Confort. L’ordre est bon : on regarde la consigne et le thermostat du radiateur.'
      };
    }
  },
  {
    n: 'Il manque des volts au panneau',
    dit: 'Un panneau solaire débranché, en plein soleil. Mesure sa tension à vide.',
    ind: 'Un panneau donne du continu : V⎓. Fil rouge sur le plus.',
    i() {
      const b = ri(0, 1),
        U = b ? rd(36.4 + Math.random() * 2, 1) : rd(24.2 + Math.random() * 1.4, 1);
      return {
        dc: 1,
        E: () => [{ a: 'P', b: 'M', v: U, r: 4 }],
        pts: { P: [292, 84, '+'], M: [292, 166, '−'] },
        svg: () =>
          `<g transform="translate(24 24)"><rect width="206" height="190" rx="6" fill="#16315f" stroke="#c9ccd4" stroke-width="5"/>${[1, 2, 3, 4, 5].map(i => `<path d="M${i * 34.3} 4V186" stroke="#3b62a8" stroke-width="${i % 2 ? 1.5 : 3.5}"/>`).join('')}${[1, 2, 3].map(i => `<path d="M4 ${i * 47}H202" stroke="#3b62a8" stroke-width="1.5"/>`).join('')}</g>${mmFil('M232 84H270', '#d8402f')}${mmFil('M232 166H270', '#22262f')}<rect x="268" y="72" width="38" height="24" rx="8" fill="#22262f"/><rect x="268" y="154" width="38" height="24" rx="8" fill="#22262f"/><text x="128" y="16" text-anchor="middle" class="g">Plaque : Voc 40 V</text>`,
        pret: (p, l) => p.is('P', 'M') && Math.abs(l.U || 0) > 1 && !l.faux,
        q: 'Ce panneau ?',
        D: [
          ['Il est normal', b],
          ['Un groupe de cellules ne compte plus', !b]
        ],
        x: b
          ? `${fr(U)} V pour 40 V annoncés : normal. Au soleil le panneau est chaud, et la chaleur baisse un peu sa tension.`
          : `${fr(U)} V au lieu de 40 : il manque un tiers. Un panneau est fait de trois groupes de cellules, chacun avec sa diode. Une diode en court-circuit efface son groupe. L’ombre, elle, fait surtout baisser le courant.`
      };
    }
  }
];
const mmS = () => S.mm || (S.mm = {});
function mmHome(back = home) {
  const s = mmS(),
    nx = MM_M.findIndex((_, i) => !s[i]),
    lib = i => isPro() || i < 4;
  app.innerHTML = `<div class="wrap ec-h"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ec-hero mm-hero"><div class="mm-ico">${ic('meter')}</div><div><h2>Labo multimètre</h2><p>Tourne le bouton, choisis la borne, pose les pointes. Il réagit comme un vrai, même quand tu te trompes.</p></div></header>
 <button class="btn y rn-go" id="go">${ic('play')} ${nx < 0 ? 'Une mission au hasard' : nx ? 'Continuer' : 'Commencer'}</button>
 <ol class="ec-l">${MM_M.map((m, i) => `<li><button data-l="${i}" class="${i === nx ? 'on' : ''}"><i>${s[i] ? '✓' : i + 1}</i><span><b>${m.n}</b></span>${lib(i) ? starsH(s[i] || 0) : ic('lock')}</button></li>`).join('')}</ol>
 <p class="note">Un multimètre sert à mesurer. Pour prouver qu’il n’y a plus de tension avant de travailler, on prend un <b>VAT</b>.</p>${anRow(ANIMS.filter(a => ['mesurer', 'vat'].includes(a.id)))}</div>`;
  const va = i =>
    go(() =>
      lib(i) ? mmMission(i, () => mmHome(back)) : proScreen(() => mmHome(back), 'la suite du labo multimètre')
    );
  $('#bk').onclick = () => go(back);
  $('#go').onclick = () => va(nx < 0 ? ri(0, MM_M.length - 1) : nx);
  $$('[data-l]').forEach(b => (b.onclick = () => va(+b.dataset.l)));
}
/** Le multimètre garde ses réglages d'une mission à l'autre, comme un vrai. */
const MMX = { mode: 'off', borne: 'V' };
function mmMission(i, back) {
  const m = MM_M[i],
    V = m.i(),
    sw = { ...(V.sw || {}) },
    p = { r: null, n: null, is: (a, b) => (p.r === a && p.n === b) || (p.r === b && p.n === a) },
    vus = new Set();
  let sel = 'n',
    err = 0,
    aide = 0,
    fini = 0,
    msg = '',
    grille = 0,
    pret = 0,
    tm = 0;
  app.innerHTML = `<div class="wrap mm"><header class="ec-t"><button class="dx-x" id="quit" aria-label="Quitter">${ic('x')}</button><b>${i + 1}. ${m.n}</b></header>
 <p class="mm-dit">${m.dit}</p><svg class="mm-sc" id="msc" viewBox="0 0 360 236"></svg><p class="mm-msg" id="mms" aria-live="polite" hidden></p><div id="mq"></div><div class="mm-ap" id="map"></div></div>`;
  scrollTo(0, 0);
  $('#quit').onclick = () => go(back);
  const lire = () => mmLit({ mode: MMX.mode, borne: MMX.borne, r: p.r, n: p.n }, V.E(sw), V.dc);
  const change = (tick = 1) => {
    if (tick) fxSound('tick');
    const l = lire();
    msg = '';
    if (l.grille && !grille) {
      grille = 1;
      err++;
      fxSound('ko');
      fxBuzz([80, 40, 80]);
    }
    if (grille)
      msg =
        'Le fil rouge est sur 10 A : à cet endroit, l’appareil fait un court-circuit. Son fusible a fondu.';
    else if (l.live) {
      err++;
      msg =
        'Tu mesures des ohms sous tension : la valeur ne veut rien dire, et l’appareil peut griller. Coupe d’abord.';
    } else if (l.faux)
      msg = V.dc
        ? 'Une pile donne du continu. En alternatif, l’affichage ne veut rien dire.'
        : 'Tu es en continu sur une tension alternative : il affiche presque 0 V, alors que c’est sous tension. C’est un piège dangereux.';
    else if (l.borneV) msg = 'Pour mesurer un courant, le fil rouge doit être sur la borne 10 A.';
    else if (V.dc && l.U < -1) msg = 'Le signe moins : tes deux fils sont inversés. La valeur reste bonne.';
    if (!grille && p.r && p.n && MMX.mode !== 'off' && !l.live && !l.faux) {
      const c = V.cle && V.cle(p, l, MMX, sw);
      if (c) vus.add(c);
      if (V.min ? vus.size >= V.min : V.pret(p, l, MMX, sw)) pret = 1;
    }
    dessine();
  };
  const sonde = (k, c) => {
    const q = p[k];
    if (!q) return '';
    const [x, y] = V.pts[q],
      d = k === 'r' ? 1 : -1,
      hx = x + d * 30,
      hy = y + 44;
    return `<path d="M${hx + d * 8} ${hy + 22}Q${hx + d * 20} 250 ${180 + d * 40} 262" fill="none" stroke="${c}" stroke-width="6"/><path d="M${x} ${y}L${hx - d * 13} ${hy - 19}" stroke="#c9ccd4" stroke-width="5" stroke-linecap="round"/><path d="M${hx - d * 14} ${hy - 21}L${hx + d * 8} ${hy + 22}" stroke="${c}" stroke-width="15" stroke-linecap="round"/><path d="M${hx - d * 19} ${hy - 17}l${d * 14} -8" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
  };
  const dessine = () => {
    const l = grille ? { v: '', u: '' } : lire();
    $('#msc').innerHTML = `${V.svg(sw)}${Object.entries(V.pts)
      .map(
        ([k, [x, y, n]]) =>
          `<g data-pt="${k}" role="button" tabindex="0" aria-label="Point ${n || k}"><circle cx="${x}" cy="${y}" r="25" fill="transparent"/><circle cx="${x}" cy="${y}" r="12" class="pt"/>${n ? `<text x="${x}" y="${y - 19}" text-anchor="middle" class="b pn">${n}</text>` : ''}</g>`
      )
      .join('')}<g pointer-events="none">${sonde('n', '#1a1d2b')}${sonde('r', '#d8232f')}</g>`;
    const ang = MM_POS.find(z => z[0] === MMX.mode)[2];
    $('#map').innerHTML =
      `<div class="mm-lcd${l.bip ? ' bip' : ''}"><small>${l.bip ? 'BIP' : { off: '', 'V~': 'AC', 'V=': 'DC', ohm: 'Ω', bip: '•))', A: 'AC' }[MMX.mode]}</small><b id="mlv">${grille ? 'FUS' : l.v}</b><i>${l.u}</i></div>
 <div class="mm-bas"><svg class="mm-cad" viewBox="0 0 200 128">${MM_POS.map(([k, n, a]) => {
   const r = (a * Math.PI) / 180,
     x = 100 + Math.cos(r) * 74,
     y = 96 - Math.sin(r) * 72;
   return `<g data-md="${k}" role="button" tabindex="0" aria-label="Position ${n}"><circle cx="${x}" cy="${y}" r="21" class="${MMX.mode === k ? 'on' : ''}"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
 }).join(
   ''
 )}<circle cx="100" cy="96" r="33" fill="#14182a" stroke="#5d6880" stroke-width="3"/><path d="M100 96L${100 + Math.cos((ang * Math.PI) / 180) * 29} ${96 - Math.sin((ang * Math.PI) / 180) * 29}" stroke="#ffcf1a" stroke-width="8" stroke-linecap="round"/></svg>
 <div class="mm-bo">${[
   ['A', '10 A'],
   ['C', 'COM'],
   ['V', 'VΩ']
 ]
   .map(
     ([k, n]) =>
       `<button data-bo="${k}" class="${k === 'C' ? 'noir' : MMX.borne === k ? 'rouge' : ''}"${k === 'C' ? ' disabled' : ''} aria-label="Borne ${n}"><i></i>${n}</button>`
   )
   .join('')}</div></div>
 <div class="mm-so"><span>Je pose le</span><button data-so="n" class="n" aria-pressed="${sel === 'n'}">noir</button><button data-so="r" class="r" aria-pressed="${sel === 'r'}">rouge</button><button data-so="x">retirer</button></div>
 ${grille ? `<button class="btn y" id="mfu">Changer le fusible du multimètre</button>` : ''}`;
    const e = $('#mms');
    e.hidden = !msg && !aide;
    e.textContent = msg || m.ind;
    e.classList.toggle('aide', !msg);
    clearInterval(tm);
    if (V.flou && (p.r === V.flou || p.n === V.flou) && MMX.mode === 'V~' && l.U > 5)
      tm = setInterval(() => {
        const z = $('#mlv');
        if (!z) return clearInterval(tm);
        z.textContent = Math.round(l.U * (0.3 + Math.random() * 0.45));
      }, 420);
    lie();
    if (!$('#mq').firstChild)
      $('#mq').innerHTML = `<button class="mm-ind" id="mid">${ic('bulb')} Un indice</button>`;
    const id = $('#mid');
    if (id)
      id.onclick = () => {
        aide = 1;
        dessine();
        id.remove();
      };
    if (pret && !fini) question();
  };
  const lie = () => {
    const sc = $('#msc');
    sc.querySelectorAll('[data-pt]').forEach(
      g =>
        (g.onclick = () => {
          const k = g.dataset.pt,
            o = sel === 'r' ? 'n' : 'r';
          if (p[o] === k) p[o] = null;
          p[sel] = k;
          sel = o;
          change();
        })
    );
    sc.querySelectorAll('[data-sw]').forEach(
      g =>
        (g.onclick = () => {
          sw[g.dataset.sw] = sw[g.dataset.sw] ? 0 : 1;
          change();
        })
    );
    $$('[data-md]').forEach(g => (g.onclick = () => ((MMX.mode = g.dataset.md), change())));
    $$('[data-bo]').forEach(b => (b.onclick = () => ((MMX.borne = b.dataset.bo), change())));
    $$('[data-so]').forEach(
      b =>
        (b.onclick = () => {
          if (b.dataset.so === 'x') ((p.r = p.n = null), (sel = 'n'));
          else sel = b.dataset.so;
          change();
        })
    );
    if ($('#mfu'))
      $('#mfu').onclick = () => {
        grille = 0;
        p.r = p.n = null;
        sel = 'n';
        msg = '';
        dessine();
      };
  };
  const question = () => {
    fini = 1;
    const h = $('#mq');
    h.innerHTML = '<div id="mqx"></div><div id="mqf"></div>';
    ecChoix($('#mqx'), { q: V.q, D: V.D.map(d => [d[0], d[1] ? 1 : 0]), ordre: V.ordre, x: V.x }, (ok, x) => {
      clearInterval(tm);
      const et = !ok ? 0 : err || aide ? (err > 1 ? 1 : 2) : 3,
        s = mmS();
      s[i] = Math.max(s[i] || 0, et);
      prNote('mes', [0, 0.4, 0.75, 1][et], 0.7);
      paNote([ok ? 0.5 : 0.2, 0.6, 0.8, 1][et]);
      bump(ok, ok ? 10 + et * 3 : 2);
      save();
      fxSound(ok ? 'ok' : 'ko');
      $('#mqf').innerHTML =
        `<div class="fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Exact.' : 'Pas tout à fait.'}</b> ${esc(x)}</div>${ok ? `<div class="dx-st">${starsH(et)}</div>` : ''}<button class="btn y rn-go pa-nx" id="sui">${i + 1 < MM_M.length ? 'Mission suivante' : 'Terminer'}</button><button class="btn" id="re">Refaire, avec d’autres valeurs</button>`;
      $('#re').onclick = () => go(() => mmMission(i, back));
      $('#sui').onclick = () =>
        i + 1 < MM_M.length && (isPro() || i + 1 < 4) ? go(() => mmMission(i + 1, back)) : go(back);
      $('#sui').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    if (V.ordre && V.D.every(d => d[0].length < 3)) $('#mqx .ec-ch').classList.add('rang');
    $('#mqx').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  dessine();
}
