/**
 * Atelier devis
 *
 * Métré, matériel, main-d'œuvre et TVA, avec correction ligne par ligne.
 */

const CATA = {
  c25: ['Câble R2V 3G2,5 mm²', 'm', 1.15],
  c15: ['Câble R2V 3G1,5 mm²', 'm', 0.85],
  icta: ['Gaine ICTA Ø20', 'm', 0.45],
  pc: ['Prise 2P+T 16 A', 'u', 6.5],
  bo: ['Boîte d’encastrement', 'u', 0.85],
  dj20: ['Disjoncteur 20 A', 'u', 11.9],
  dj16: ['Disjoncteur 16 A', 'u', 10.9],
  sa: ['Interrupteur simple allumage', 'u', 5.9],
  vv: ['Interrupteur va-et-vient', 'u', 6.9],
  dcl: ['DCL + douille', 'u', 4.2],
  rj: ['Prise RJ45 grade 2TV', 'u', 14.9],
  dj32: ['Disjoncteur 32 A', 'u', 13.5],
  c6: ['Câble R2V 3G6 mm²', 'm', 3.4],
  bc: ['Boîte de connexion plaque', 'u', 6.8]
};
const CHANT = [
  {
    t: 'Ajout de prises dans la chambre',
    cab: 'c25',
    lines: () => {
      const n = ri(2, 4);
      return [
        ['pc', n],
        ['bo', n],
        ['dj20', 1]
      ];
    },
    mo: [2.5, 3, 3.5]
  },
  {
    t: 'Création d’un circuit éclairage en va-et-vient dans le couloir',
    cab: 'c15',
    lines: () => [
      ['vv', 2],
      ['dcl', ri(1, 2)],
      ['bo', ri(3, 4)],
      ['dj16', 1]
    ],
    mo: [2, 2.5, 3]
  },
  {
    t: 'Création du circuit de la plaque de cuisson',
    cab: 'c6',
    lines: () => [
      ['bc', 1],
      ['dj32', 1]
    ],
    mo: [1.5, 2]
  },
  {
    t: 'Câblage d’un bureau : prises et RJ45',
    cab: 'c25',
    lines: () => {
      const n = ri(3, 5);
      return [
        ['pc', n],
        ['rj', ri(1, 2)],
        ['bo', n + 1],
        ['dj20', 1]
      ];
    },
    mo: [3, 4, 4.5]
  }
];
const CTX = [
  [
    'dans une maison construite en 1998',
    10,
    'Travaux dans un logement achevé depuis plus de 2 ans : TVA à 10 %.'
  ],
  ['dans un appartement des années 1970', 10, 'Logement de plus de 2 ans : TVA à 10 %.'],
  ['dans une maison neuve en construction', 20, 'Construction neuve : TVA à 20 %.'],
  ['dans les locaux d’une entreprise', 20, 'Local professionnel : TVA à 20 %.']
];
const eur = v => v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const r2 = v => Math.round(v * 100) / 100;
function devis(back = home) {
  const ch = pick(CHANT),
    cx = pick(CTX),
    taux = pick([40, 42, 45, 48]),
    h = pick(ch.mo);
  const seg = Array.from({ length: ri(2, 4) }, () => pick([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7.5, 8]));
  const segN = [
    'Tableau → première boîte',
    'Boîte → appareil 1',
    'Appareil 1 → appareil 2',
    'Appareil 2 → appareil 3'
  ];
  const L = Math.ceil(seg.reduce((a, b) => a + b, 0) * 1.1 - 1e-9);
  const lines = [[ch.cab, L], ['icta', L], ...ch.lines()];
  const mat = r2(lines.reduce((a, [k, q]) => a + r2(q * CATA[k][2]), 0)),
    mo = r2(h * taux),
    ht = r2(mat + mo),
    tva = r2((ht * cx[1]) / 100),
    ttc = r2(ht + tva);
  const A = { L, mat, mo, ht, tv: cx[1], tva, ttc };
  const U = {};
  let res = null;
  const F = [
    [
      'L',
      `Longueur de câble à commander (m)`,
      `Somme des tronçons ${seg.map(v => fr(v)).join(' + ')} = ${fr(seg.reduce((a, b) => a + b, 0))} m, + 10 % de marge = ${fr(r2(seg.reduce((a, b) => a + b, 0) * 1.1))} m, arrondi au mètre supérieur : ${L} m.`,
      'm'
    ],
    [
      'mat',
      'Total matériel HT (€)',
      `${lines.map(([k, q]) => `${q} × ${fr(CATA[k][2])}`).join(' + ')} = ${eur(mat)}.`,
      '€'
    ],
    ['mo', 'Main-d’œuvre HT (€)', `${fr(h)} h × ${taux} €/h = ${eur(mo)}.`, '€'],
    ['ht', 'Total HT (€)', `Matériel + main-d’œuvre = ${eur(mat)} + ${eur(mo)} = ${eur(ht)}.`, '€'],
    ['tv', 'Taux de TVA', cx[2], 'sel'],
    ['tva', 'Montant de la TVA (€)', `${eur(ht)} × ${cx[1]} % = ${eur(tva)}.`, '€'],
    ['ttc', 'Total TTC (€)', `HT + TVA = ${eur(ht)} + ${eur(tva)} = ${eur(ttc)}.`, '€']
  ];
  const good = k => {
    const v = U[k];
    if (v == null || v === '') return false;
    if (k === 'tv') return +v === A.tv;
    const x = +String(v).replace(',', '.').replace(/\s|€/g, '');
    return k === 'L' ? x === A.L : Math.abs(x - A[k]) <= 0.02;
  };
  const draw = () => {
    app.innerHTML = `<div class="wrap player" style="--c:#2e7d32"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Atelier devis</b><small>établis le devis du chantier</small></div></div>
  <div class="card"><div class="kind">${ic('euro')} Chantier</div><div class="qt">${esc(ch.t)} ${esc(cx[0])}.</div>
  <p class="mlab">Le métré (longueurs mesurées sur le plan)</p>
  <div class="scroll"><table><tbody>${seg.map((v, k) => `<tr><td>${segN[k]}</td><td style="text-align:right">${fr(v)} m</td></tr>`).join('')}</tbody></table></div>
  <p style="font-size:14px;font-weight:700;color:var(--ink2)">Règle de l'entreprise : on ajoute 10 % de marge au métré et on arrondit au mètre supérieur. La gaine a la même longueur que le câble.</p>
  <p class="mlab">Le matériel (prix catalogue HT)</p>
  <div class="scroll"><table><thead><tr><th>Article</th><th>Qté</th><th>PU HT</th></tr></thead><tbody>${lines.map(([k, q], i) => `<tr><td>${esc(CATA[k][0])}</td><td>${i < 2 ? '<b>?</b> m' : q + ' ' + CATA[k][1]}</td><td>${eur(CATA[k][2])}</td></tr>`).join('')}</tbody></table></div>
  <p style="font-weight:700">Main-d'œuvre : ${fr(h)} h au taux de ${taux} € HT de l'heure.</p></div>
  <div class="card" style="margin-top:14px">${F.map(
    ([
      k,
      l,
      why,
      u
    ]) => `<div class="crow ${res != null ? (good(k) ? 'good' : 'bad') : ''}" style="margin-bottom:10px"><label style="font-weight:800;display:block;margin-bottom:4px">${l}</label>
   ${u === 'sel' ? `<select data-f="${k}" ${res != null ? 'disabled' : ''}><option value="">—</option>${[5.5, 10, 20].map(v => `<option value="${v}" ${+U[k] === v ? 'selected' : ''}>${fr(v)} %</option>`).join('')}</select>` : `<input data-f="${k}" inputmode="decimal" autocomplete="off" value="${esc(U[k] || '')}" ${res != null ? 'disabled' : ''} style="max-width:200px">`}
   ${res != null && !good(k) ? `<p class="why">${esc(why)}</p>` : res != null ? `<p class="why" style="color:var(--ok)">Juste.</p>` : ''}</div>`
  ).join('')}
  <div id="out">${res != null ? `<div class="fb ${res === F.length ? 'ok' : 'ko'}">${res} / ${F.length} justes.${res === F.length ? ' Devis parfait !' : ''}</div>` : ''}</div>
  <div class="acts">${res != null ? '<button class="btn" id="re">Un autre chantier</button>' : '<button class="btn y" id="ok">Vérifier le devis</button>'}</div></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-f]').forEach(i => (i.oninput = i.onchange = () => (U[i.dataset.f] = i.value)));
    const ok = $('#ok');
    if (ok)
      ok.onclick = () => {
        res = F.filter(([k]) => good(k)).length;
        const st = S.devis || (S.devis = { n: 0, perfect: 0 });
        st.n++;
        if (res === F.length) st.perfect++;
        bump(res === F.length, res * 2);
        draw();
      };
    const re = $('#re');
    if (re) re.onclick = () => go(() => devis(back));
  };
  draw();
}
