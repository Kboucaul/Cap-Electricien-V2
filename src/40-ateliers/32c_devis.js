/**
 * Atelier devis
 *
 * Un vrai devis d'artisan, étape par étape : le bon de visite et le métré sur le plan,
 * les quantités de matériel, les totaux et la TVA, puis la signature du client.
 */

// Catalogue fournisseur (prix nets HT indicatifs, pour l'entraînement)
const CATA = {
  c15: ['Câble R2V 3G1,5 mm²', 'm', 0.85],
  c25: ['Câble R2V 3G2,5 mm²', 'm', 1.15],
  c6: ['Câble R2V 3G6 mm²', 'm', 3.4],
  icta: ['Gaine ICTA Ø20', 'm', 0.45],
  icta25: ['Gaine ICTA Ø25', 'm', 0.6],
  pc: ['Prise 2P+T 16 A', 'u', 6.5],
  pcx: ['Prise 2P+T étanche IP55 (saillie)', 'u', 12.9],
  bo: ["Boîte d'encastrement Ø67", 'u', 0.85],
  bc: ['Boîte de connexion plaque 32 A', 'u', 6.8],
  dj16: ['Disjoncteur 16 A courbe C', 'u', 10.9],
  dj20: ['Disjoncteur 20 A courbe C', 'u', 11.9],
  dj32: ['Disjoncteur 32 A courbe C', 'u', 13.5],
  sa: ['Interrupteur simple allumage', 'u', 5.9],
  vv: ['Interrupteur va-et-vient', 'u', 6.9],
  dcl: ['DCL + douille', 'u', 4.2],
  rj: ['Prise RJ45 grade 2TV', 'u', 14.9],
  det: ['Détecteur de mouvement IP55', 'u', 24.9],
  app: ['Applique extérieure IP44', 'u', 32]
};
// Chantiers : une demande du client, les appareils sur le plan et les quantités attendues
const CHANT = [
  {
    t: 'Ajout de prises dans une chambre',
    cab: 'c25',
    gaine: 'icta',
    gen: () => {
      const n = ri(2, 4);
      return {
        dem: `Créer un circuit de ${n} prises de courant dans la chambre, depuis le tableau.`,
        pts: Array(n).fill('pc'),
        q: { pc: n, bo: n, dj20: 1 },
        h: pick([2.5, 3, 3.5])
      };
    }
  },
  {
    t: 'Éclairage du couloir en va-et-vient',
    cab: 'c15',
    gaine: 'icta',
    gen: () => {
      const k = ri(1, 2);
      return {
        dem: `Créer l'éclairage du couloir : ${k} point${k > 1 ? 's' : ''} lumineux commandé${k > 1 ? 's' : ''} de chaque bout (va-et-vient).`,
        pts: ['vv', ...Array(k).fill('dcl'), 'vv'],
        q: { vv: 2, dcl: k, bo: 2 + k, dj16: 1 },
        h: pick([2, 2.5, 3])
      };
    }
  },
  {
    t: 'Circuit de la plaque de cuisson',
    cab: 'c6',
    gaine: 'icta25',
    gen: () => ({
      dem: 'Créer le circuit spécialisé de la plaque de cuisson (7 200 W, monophasé).',
      pts: ['coude', 'bc'],
      q: { bc: 1, dj32: 1 },
      h: pick([1.5, 2])
    })
  },
  {
    t: "Câblage d'un bureau",
    cab: 'c25',
    gaine: 'icta',
    gen: () => {
      const n = ri(3, 4),
        r = ri(1, 2);
      return {
        dem: `Poser ${n} prises de courant et ${r} prise${r > 1 ? 's' : ''} RJ45 dans le bureau (le câble réseau est déjà tiré).`,
        pts: [...Array(n).fill('pc'), ...Array(r).fill('rj')],
        q: { pc: n, rj: r, bo: n + r, dj20: 1 },
        h: pick([3, 3.5, 4])
      };
    }
  },
  {
    t: 'Prises sur la terrasse',
    cab: 'c25',
    gaine: 'icta',
    gen: () => {
      const n = ri(1, 2);
      return {
        dem: `Poser ${n} prise${n > 1 ? 's' : ''} étanche${n > 1 ? 's' : ''} en saillie sur la terrasse, sur un circuit neuf.`,
        pts: ['coude', ...Array(n).fill('pcx')],
        q: { pcx: n, dj20: 1 },
        h: pick([2, 2.5])
      };
    }
  },
  {
    t: 'Éclairage extérieur avec détecteur',
    cab: 'c15',
    gaine: 'icta',
    gen: () => {
      const k = ri(1, 2);
      return {
        dem: `Éclairer l'allée : ${k} applique${k > 1 ? 's' : ''} extérieure${k > 1 ? 's' : ''} commandée${k > 1 ? 's' : ''} par un détecteur de mouvement, sur un circuit neuf.`,
        pts: ['det', ...Array(k).fill('app')],
        q: { det: 1, app: k, dj16: 1 },
        h: pick([2.5, 3])
      };
    }
  },
  {
    t: 'Circuit du lave-linge',
    cab: 'c25',
    gaine: 'icta',
    gen: () => ({
      dem: 'Créer le circuit spécialisé du lave-linge dans la buanderie.',
      pts: ['coude', 'pc'],
      q: { pc: 1, bo: 1, dj20: 1 },
      h: pick([1.5, 2])
    })
  }
];
// Contextes : la TVA dépend du local et de son âge
const CTX = [
  [
    'Maison de 1998',
    'M. et Mme Garnier',
    10,
    'Travaux d’amélioration dans un logement achevé depuis plus de 2 ans : TVA à 10 %.'
  ],
  ['Appartement des années 1970', 'Mme Lopez', 10, 'Logement achevé depuis plus de 2 ans : TVA à 10 %.'],
  [
    'Maison neuve en construction',
    'M. Benali',
    20,
    'Construction neuve (logement de moins de 2 ans) : TVA à 20 %.'
  ],
  [
    'Locaux d’une agence immobilière',
    'Agence Horizon',
    20,
    'Local professionnel, pas un logement : TVA à 20 %.'
  ]
];
const DV_PT = {
  pc: ['PC', 'Prise 2P+T'],
  pcx: ['PE', 'Prise étanche'],
  vv: ['VV', 'Va-et-vient'],
  dcl: ['✕', 'Point lumineux'],
  rj: ['RJ', 'Prise RJ45'],
  bc: ['PL', 'Plaque'],
  det: ['D', 'Détecteur'],
  app: ['✕', 'Applique'],
  coude: ['', 'Passage']
};
const DV_DEPL = 35; // forfait déplacement HT
const eur = v => v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const r2 = v => Math.round(v * 100) / 100;
const dvNum = v =>
  +String(v == null ? '' : v)
    .replace(',', '.')
    .replace(/\s|€|m/g, '');

function devis(back = home) {
  carnetAtelier('maths', carnetGuess('maths', 'pourcentages'));
  const ch = pick(CHANT),
    J = ch.gen(),
    cx = pick(CTX),
    taux = pick([42, 45, 48, 52]),
    no = 'D-' + new Date().getFullYear() + '-' + String(ri(101, 989)),
    seg = J.pts.map(() => pick([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7.5, 8]));
  const sum = r2(seg.reduce((a, b) => a + b, 0)),
    L = Math.ceil(sum * 1.1 - 1e-9);
  // lignes du devis : câble et gaine d'abord, puis le matériel dans l'ordre du catalogue
  const keys = [ch.cab, ch.gaine, ...Object.keys(CATA).filter(k => J.q[k])],
    QA = { [ch.cab]: L, [ch.gaine]: L, ...J.q };
  const mat = r2(keys.reduce((a, k) => a + r2(QA[k] * CATA[k][2]), 0)),
    mo = r2(J.h * taux),
    ht = r2(mat + mo + DV_DEPL),
    tva = r2((ht * cx[2]) / 100),
    ttc = r2(ht + tva);
  const A = { L, mat, mo, ht, tv: cx[2], tva, ttc };
  const U = { q: {} },
    tries = [0, 0, 0],
    shown = [false, false, false];
  let step = 0,
    errs = 0,
    fb = '';

  // ---------- le plan : le parcours du câble et ses tronçons ----------
  const plan = () => {
    const n = J.pts.length,
      W = 360,
      H = 200,
      P = [[34, 100], ...J.pts.map((_, i) => [70 + ((W - 100) * (i + 1)) / n, i % 2 ? 150 : 56])];
    let s = `<rect x="6" y="18" width="${W - 12}" height="${H - 30}" rx="6" class="dv-room"/>`;
    s += `<polyline points="${P.map(p => p.join(',')).join(' ')}" class="dv-route"/>`;
    for (let i = 1; i < P.length; i++) {
      const [x1, y1] = P[i - 1],
        [x2, y2] = P[i];
      s += `<g class="dv-seg"><rect x="${(x1 + x2) / 2 - 22}" y="${(y1 + y2) / 2 - 11}" width="44" height="20" rx="10"/><text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 4}">${fr(seg[i - 1])} m</text></g>`;
    }
    s += `<g class="dv-tab"><rect x="14" y="80" width="40" height="40" rx="5"/><text x="34" y="104">TAB</text></g>`;
    J.pts.forEach((k, i) => {
      const [x, y] = P[i + 1];
      s +=
        k === 'coude'
          ? `<circle cx="${x}" cy="${y}" r="4" class="dv-cd"/>`
          : `<g class="dv-pt"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 4}">${DV_PT[k][0]}</text></g>`;
    });
    const leg = [...new Set(J.pts.filter(k => k !== 'coude'))]
      .map(k => `<span><i>${DV_PT[k][0]}</i>${DV_PT[k][1]}</span>`)
      .join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="dv-plan" role="img" aria-label="Plan du chantier avec les longueurs de chaque tronçon">${s}</svg><div class="dv-leg"><span><i class="t">TAB</i>Tableau</span>${leg}</div>`;
  };

  // ---------- vérifications ----------
  const okL = () => dvNum(U.L) === A.L;
  const okQ = k => dvNum(U.q[k]) === QA[k];
  const TOT = [
    ['mat', 'Total matériel HT'],
    ['mo', 'Main-d’œuvre HT'],
    ['ht', 'Total HT (avec le déplacement)'],
    ['tv', 'Taux de TVA'],
    ['tva', 'Montant de la TVA'],
    ['ttc', 'Total TTC']
  ];
  const okT = k =>
    k === 'tv' ? +U.tv === A.tv : U[k] != null && U[k] !== '' && Math.abs(dvNum(U[k]) - A[k]) <= 0.02;
  const whyQ = k =>
    k === ch.cab || k === ch.gaine
      ? `Même longueur que le câble : ${L} m.`
      : k === 'bo'
        ? "Une boîte d'encastrement par appareil encastré (prise, interrupteur, point lumineux, RJ45)."
        : /^dj/.test(k)
          ? 'Un circuit neuf = un disjoncteur au tableau.'
          : 'Compte-les dans la demande du client et sur le plan.';
  const whyT = {
    mat: () => `Somme des lignes : ${keys.map(k => eur(r2(QA[k] * CATA[k][2]))).join(' + ')} = ${eur(mat)}.`,
    mo: () => `${fr(J.h)} h × ${taux} € = ${eur(mo)}.`,
    ht: () => `${eur(mat)} + ${eur(mo)} + ${eur(DV_DEPL)} de déplacement = ${eur(ht)}.`,
    tv: () => cx[3],
    tva: () => `${eur(ht)} × ${cx[2]} % = ${eur(tva)}.`,
    ttc: () => `${eur(ht)} + ${eur(tva)} = ${eur(ttc)}.`
  };

  // ---------- rendu ----------
  const STEPS = ['Métré', 'Matériel', 'Totaux', 'Signature'];
  const head = () =>
    `<div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Atelier devis</b><small>${esc(ch.t)}</small></div><button class="x crs" id="dcalc" aria-label="Calculatrice" title="Calculatrice">${ic('calc')}</button></div>
  <ol class="dv-steps">${STEPS.map((n, i) => `<li class="${i < step ? 'done' : i === step ? 'on' : ''}"><i>${i < step ? '✓' : i + 1}</i><span>${n}</span></li>`).join('')}</ol>`;
  const docHead = () =>
    `<div class="dv-dh"><div><b class="dv-co">ÉLEC'APPRENTI</b><small>Électricité générale · exemple d'entraînement</small></div><div class="dv-no"><b>DEVIS</b><small>N° ${no}</small><small>${new Date().toLocaleDateString('fr-FR')}</small></div></div>
  <div class="dv-cli"><small>Client</small><b>${esc(cx[1])}</b><span>${esc(cx[0])}</span></div>`;
  const lineRows = (edit, showAns) =>
    keys
      .map(k => {
        const q = showAns ? QA[k] : U.q[k],
          v = dvNum(q),
          has = q != null && q !== '' && !isNaN(v),
          bad = tries[1] && !okQ(k) && !showAns;
        return `<tr class="${bad ? 'bad' : ''}"><td>${esc(CATA[k][0])}${bad ? `<small class="why">${esc(whyQ(k))}</small>` : ''}</td><td class="q">${
          edit && !(k === ch.cab || k === ch.gaine)
            ? `<input data-q="${k}" inputmode="decimal" autocomplete="off" value="${esc(U.q[k] || '')}" aria-label="Quantité : ${esc(CATA[k][0])}">`
            : `${has ? fr(v) : '?'}`
        } ${CATA[k][1]}</td><td class="n">${eur(CATA[k][2])}</td><td class="n" data-m="${k}">${has ? eur(r2(v * CATA[k][2])) : '—'}</td></tr>`;
      })
      .join('');

  const draw = () => {
    let body = '';
    if (step === 0)
      body = `<div class="card dv-card"><div class="dv-bon"><b>📋 Bon de visite</b><p>${esc(J.dem)}</p><small>${esc(cx[0])} · ${esc(cx[1])}</small></div>
  <p class="mlab">Le plan : le câble part du tableau et suit ce parcours</p>${plan()}
  <div class="dv-rule">📏 Règle de l'entreprise : on additionne les tronçons, on ajoute <b>10 % de chutes</b> et on arrondit au <b>mètre supérieur</b>.</div>
  <label class="dv-f${tries[0] ? (okL() ? ' good' : ' bad') : ''}"><span>Longueur de câble à commander</span><span class="dv-in"><input id="fL" inputmode="decimal" autocomplete="off" value="${esc(U.L || '')}"> m</span>${tries[0] && !okL() ? `<small class="why">${tries[0] >= 2 ? `Tronçons : ${seg.map(v => fr(v)).join(' + ')} = ${fr(sum)} m ; × 1,10 = ${fr(r2(sum * 1.1))} m ; arrondi : ${L} m.` : 'Pas tout à fait. Additionne tous les tronçons, puis ajoute 10 %.'}</small>` : ''}</label></div>`;
    if (step === 1)
      body = `<div class="card dv-card dv-doc">${docHead()}<p class="dv-dem">Objet : ${esc(J.dem)}</p>
  <table class="dv-t"><thead><tr><th>Désignation</th><th>Qté</th><th>PU HT</th><th>Montant HT</th></tr></thead><tbody>${lineRows(true, shown[1])}</tbody></table>
  <div class="dv-rule">🧰 Rappels : une boîte d'encastrement par appareil encastré · une prise étanche en saillie et une applique n'en ont pas besoin · un circuit neuf = un disjoncteur · la gaine fait la longueur du câble.</div></div>`;
    if (step === 2)
      body = `<div class="card dv-card dv-doc">${docHead()}<table class="dv-t"><thead><tr><th>Désignation</th><th>Qté</th><th>PU HT</th><th>Montant HT</th></tr></thead><tbody>${lineRows(false, true)}
  <tr class="mo"><td>Main-d'œuvre<small class="dv-rate">${fr(J.h)} h à ${eur(taux)} de l'heure</small></td><td class="q">${fr(J.h)} h</td><td class="n">${eur(taux)}</td><td class="n">?</td></tr><tr class="mo"><td>Déplacement (forfait)</td><td class="q">1</td><td class="n">${eur(DV_DEPL)}</td><td class="n">${eur(DV_DEPL)}</td></tr></tbody></table>
  <p class="dv-ctx">🏠 Local : <b>${esc(cx[0])}</b></p>
  <div class="dv-tot">${TOT.map(([k, l]) => {
    const st = tries[2] ? (okT(k) ? ' good' : ' bad') : '';
    return `<label class="dv-f${st}"><span>${l}</span><span class="dv-in">${
      k === 'tv'
        ? `<select id="f_tv"><option value="">—</option>${[5.5, 10, 20].map(v => `<option value="${v}" ${+U.tv === v ? 'selected' : ''}>${fr(v)} %</option>`).join('')}</select>`
        : `<input id="f_${k}" inputmode="decimal" autocomplete="off" value="${esc(U[k] || '')}"> €`
    }</span>${tries[2] && !okT(k) ? `<small class="why">${tries[2] >= 2 || shown[2] ? esc(whyT[k]()) : 'À reprendre.'}</small>` : ''}</label>`;
  }).join('')}</div></div>`;
    if (step === 3) {
      const stars = errs === 0 ? 3 : errs <= 2 ? 2 : 1;
      body = `<div class="card dv-card dv-doc dv-final">${docHead()}<p class="dv-dem">Objet : ${esc(J.dem)}</p>
  <table class="dv-t"><thead><tr><th>Désignation</th><th>Qté</th><th>PU HT</th><th>Montant HT</th></tr></thead><tbody>${lineRows(false, true)}
  <tr class="mo"><td>Main-d'œuvre</td><td class="q">${fr(J.h)} h</td><td class="n">${eur(taux)}</td><td class="n">${eur(mo)}</td></tr><tr class="mo"><td>Déplacement (forfait)</td><td class="q">1</td><td class="n">${eur(DV_DEPL)}</td><td class="n">${eur(DV_DEPL)}</td></tr></tbody></table>
  <div class="dv-sums"><div><span>Total HT</span><b>${eur(ht)}</b></div><div><span>TVA ${fr(A.tv)} %</span><b>${eur(tva)}</b></div><div class="ttc"><span>Total TTC</span><b>${eur(ttc)}</b></div></div>
  <p class="dv-ment">Devis gratuit, valable 3 mois. Acompte de 30 % à la signature, solde à la fin des travaux.${A.tv === 10 ? '<br><b>Mention TVA (depuis 2025, elle remplace l’attestation) :</b> le client certifie que les travaux portent sur un local d’habitation achevé depuis plus de deux ans et remplissent les conditions du taux réduit.' : ''}</p>
  <div class="dv-sign"><div><small>Bon pour accord, date et signature du client</small><svg viewBox="0 0 220 70" class="dv-sig"><path d="M10 48c18-30 28-34 30-20s-8 22 2 14 18-30 26-22-6 26 6 20 14-18 22-14 2 14 12 10 22-16 34-12 10 8 20 2 20-10 30-8" /></svg></div><div class="dv-stamp">Accepté</div></div></div>
  <div class="card res dv-res"><div class="dx-emo">${stars === 3 ? '🏆' : stars === 2 ? '✅' : '📐'}</div><h2>${stars === 3 ? 'Devis parfait, le client signe !' : 'Devis signé !'}</h2><p>${starsH(stars)}</p><p class="xpr-sub">${errs ? `${errs} correction${errs > 1 ? 's' : ''} en route.` : 'Aucune erreur du début à la fin.'} +${10 + stars * 10} XP</p>
  <div class="acts"><button class="btn" id="fin">Terminer</button><button class="btn y" id="re">Un autre chantier</button></div></div>`;
    }
    app.innerHTML = `<div class="wrap player dv" style="--c:#2e7d32">${head()}${body}
  ${fb ? `<div class="fb ${fb[0]}" id="dfb">${fb[1]}</div>` : ''}
  ${step < 3 ? `<div class="dv-acts">${tries[step] >= 2 && !shown[step] ? '<button class="btn ghost" id="sol">Voir la correction</button>' : ''}<button class="btn y" id="ok">${step === 2 ? 'Finaliser le devis' : 'Valider cette étape'}</button></div>` : ''}</div>`;
    $('#quit').onclick = () => go(back);
    $('#dcalc').onclick = () => calcOpen();
    const fL = $('#fL');
    if (fL) fL.oninput = () => (U.L = fL.value);
    $$('[data-q]').forEach(
      i =>
        (i.oninput = () => {
          U.q[i.dataset.q] = i.value;
          const v = dvNum(i.value),
            m = $(`[data-m="${i.dataset.q}"]`);
          if (m) m.textContent = i.value !== '' && !isNaN(v) ? eur(r2(v * CATA[i.dataset.q][2])) : '—';
        })
    );
    TOT.forEach(([k]) => {
      const e = $('#f_' + k);
      if (e) e.oninput = e.onchange = () => (U[k] = e.value);
    });
    const ok = $('#ok');
    if (ok) ok.onclick = check;
    const sol = $('#sol');
    if (sol) sol.onclick = showSol;
    const fin = $('#fin');
    if (fin) fin.onclick = () => go(back);
    const re = $('#re');
    if (re) re.onclick = () => go(() => devis(back));
    const t = $('#dfb');
    if (t) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const allOk = () =>
    step === 0
      ? okL()
      : step === 1
        ? keys.every(k => k === ch.cab || k === ch.gaine || okQ(k))
        : TOT.every(([k]) => okT(k));
  const check = () => {
    tries[step]++;
    if (allOk()) {
      fxSound('ok');
      fb = '';
      if (step === 0) U.q[ch.cab] = U.q[ch.gaine] = String(L);
      step++;
      if (step === 3) finish();
      window.scrollTo(0, 0);
    } else {
      errs++;
      fxSound('ko');
      fxBuzz([50, 40, 50]);
      fb = [
        'ko',
        tries[step] >= 2
          ? 'Encore une erreur : les explications sont sous chaque case. Tu peux aussi voir la correction.'
          : 'Il y a une erreur. Les cases en rouge sont à reprendre.'
      ];
    }
    draw();
    if (step === 3) {
      fxConfetti(app, errs === 0 ? 70 : 40);
      fxSound('win');
    }
  };
  const showSol = () => {
    shown[step] = true;
    errs++;
    if (step === 0) U.L = String(L);
    if (step === 1) keys.forEach(k => (U.q[k] = String(QA[k])));
    if (step === 2) {
      TOT.forEach(([k]) => (U[k] = k === 'tv' ? String(A.tv) : fr(A[k], 2).replace(/\s/g, '')));
    }
    fb = ['ok', 'Correction affichée. Relis-la, puis valide l’étape.'];
    draw();
  };
  const finish = () => {
    const stars = errs === 0 ? 3 : errs <= 2 ? 2 : 1,
      st = S.devis || (S.devis = { n: 0, perfect: 0 });
    st.n++;
    if (stars === 3) st.perfect++;
    bump(stars >= 2, 10 + stars * 10);
    paNote([0, 0.55, 0.8, 1][stars]);
    save();
  };
  draw();
}
