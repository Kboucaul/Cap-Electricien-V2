/**
 * Atelier tableau
 *
 * Accueil de l'atelier, composition et chasse aux erreurs, vérification (checkTab).
 */

const SECS = ['1,5', '2,5', '4', '6', '10'],
  CALS = [2, 10, 16, 20, 25, 32, 40];
function mkBrief() {
  const kind = pick(['T2', 'T3', 'T4', 'T5']);
  const maison = kind === 'T5' || (kind === 'T4' && Math.random() < 0.5);
  const nCh = { T2: 1, T3: 2, T4: 3, T5: 4 }[kind];
  const sej = ri(18, 42),
    cui = pick([3.5, 6, 8, 10, 12]);
  const heat = Math.random() < 0.6,
    ce = heat || Math.random() < 0.5;
  const B = {
    kind,
    maison,
    nCh,
    sej,
    cui,
    heat,
    ce,
    lv: kind !== 'T2' && Math.random() < 0.85,
    sl: Math.random() < 0.35,
    congel: maison && Math.random() < 0.6,
    ve: maison && Math.random() < 0.6,
    volets: Math.random() < 0.6,
    ext: maison
  };
  B.kva = { T2: 6, T3: 9, T4: pick([9, 12]), T5: 12 }[kind];
  B.agcp = B.kva * 5;
  B.lab = `${maison ? 'Maison' : 'Appartement'} ${kind}`;
  B.convW = heat ? nCh * 1000 + (sej > 30 ? 3000 : 2000) + 750 : 0;
  return B;
}
// circuits attendus : {n, need:{sec,cal}[] acceptés, kind, w (pour info), aval coef, mustA}
function needCircuits(B) {
  const L = [];
  const add = (n, k, acc, o = {}) => L.push({ n, k, acc, coef: 0.5, ...o });
  const ecl = [
      ['séjour', 2],
      ['cuisine', 2],
      ['entrée et couloir', 2]
    ],
    nuit = [
      ...Array.from({ length: B.nCh }, (_, i) => [`chambre ${i + 1}`, 1]),
      ['salle de bains', 2],
      ['WC', 1]
    ];
  const grp = (arr, base) => {
    let cur = [],
      n = 0;
    const out = [];
    for (const [r, p] of arr) {
      if (n + p > 8) {
        out.push([cur, n]);
        cur = [];
        n = 0;
      }
      cur.push(r);
      n += p;
    }
    if (cur.length) out.push([cur, n]);
    out.forEach(([rs, n]) =>
      add(`Éclairage ${rs.join(', ')} (${n} points)`, 'ecl', [
        ['1,5', 16],
        ['1,5', 10]
      ])
    );
  };
  grp(ecl);
  grp(nuit);
  const sp = (B.sej < 28 ? Math.max(5, Math.ceil(B.sej / 4)) : 7) + 2;
  add(
    `Prises séjour (${sp} prises dont 2 près des RJ45)`,
    'pr',
    sp <= 8
      ? [
          ['1,5', 16],
          ['2,5', 20]
        ]
      : [['2,5', 20]],
    { cnt: sp }
  );
  let chs = Array.from({ length: B.nCh }, (_, i) => i + 1);
  while (chs.length) {
    const take = chs.splice(0, 4);
    const n = take.length * 3;
    add(
      `Prises chambre${take.length > 1 ? 's' : ''} ${take.join(', ')} (${n} prises)`,
      'pr',
      n <= 8
        ? [
            ['1,5', 16],
            ['2,5', 20]
          ]
        : [['2,5', 20]],
      { cnt: n }
    );
  }
  const div = 2 + (B.kind === 'T2' ? 0 : 1);
  add(
    `Prises salle de bains, couloir${B.kind === 'T2' ? '' : ', bureau'} (${div} prises)`,
    'pr',
    [
      ['1,5', 16],
      ['2,5', 20]
    ],
    { cnt: div }
  );
  const cp = B.cui > 4 ? 6 : 3;
  add(`Prises cuisine – plan de travail (${cp} prises)`, 'cui', [['2,5', 20]], { cnt: cp });
  add(
    'Prises ETEL (2 prises, box et coffret)',
    'pr',
    [
      ['1,5', 16],
      ['2,5', 20]
    ],
    { cnt: 2 }
  );
  add('Plaque de cuisson (7,2 kW, monophasé)', 'pl', [['6', 32]], { mustA: 1 });
  add('Four', 'spec', [['2,5', 20]]);
  add('Lave-linge', 'spec', [['2,5', 20]], { mustA: 1 });
  if (B.lv) add('Lave-vaisselle', 'spec', [['2,5', 20]]);
  if (B.sl) add('Sèche-linge', 'spec', [['2,5', 20]]);
  if (B.congel) add('Congélateur', 'spec', [['2,5', 20]]);
  if (B.ce) add('Chauffe-eau 200 L (via contacteur J/N)', 'ce', [['2,5', 20]], { coef: 1 });
  if (B.heat) {
    let w = B.convW;
    let i = 1;
    while (w > 0) {
      const c = Math.min(w, 4500);
      add(
        `Convecteurs zone ${i} (${c} W)`,
        'chauf',
        c <= 3500
          ? [
              ['2,5', 20],
              ['1,5', 16]
            ]
          : [['2,5', 20]],
        { coef: 1, w: c }
      );
      w -= c;
      i++;
    }
  }
  add('VMC', 'vmc', [['1,5', 2]]);
  if (B.volets) add('Volets roulants', 'vol', [['1,5', 16]]);
  if (B.ext)
    add('Éclairage et prise extérieurs', 'ext', [
      ['1,5', 16],
      ['2,5', 20]
    ]);
  if (B.ve)
    add('Prise de recharge véhicule électrique (prise renforcée)', 've', [['2,5', 20]], {
      coef: 1,
      mustA: 1
    });
  return L;
}
function solveTab(B, L) {
  const nId = Math.max(2, Math.ceil(L.length / 7));
  const ids = Array.from({ length: nId }, (_, i) => ({ ty: i === 0 ? 'A' : 'AC', cal: idNorm(B.agcp) }));
  const asg = L.map(() => 0);
  const cnt = Array(nId).fill(0);
  L.forEach((c, i) => {
    if (c.mustA) {
      asg[i] = 0;
      cnt[0]++;
    }
  });
  let r = 1;
  L.forEach((c, i) => {
    if (c.mustA) return;
    for (let k = 0; k < nId; k++) {
      const j = (r + k) % nId;
      if (cnt[j] < 8) {
        asg[i] = j;
        cnt[j]++;
        r = j + 1;
        break;
      }
    }
  });
  const mods = nId * 2 + L.length + (B.ce ? 1 : 0);
  const rows = Math.ceil(mods / (13 * 0.8));
  return { ids, asg, sel: L.map(c => c.acc[0]), rows, mods };
}
function checkTab(B, L, U) {
  const errs = [],
    warns = [],
    row = L.map(() => []);
  L.forEach((c, i) => {
    const s = U.sel[i];
    if (!s || !s[0] || !s[1]) {
      row[i].push('Choisis la section et le calibre.');
      return;
    }
    if (!c.acc.some(([a, b]) => a === s[0] && b === +s[1])) {
      const ok = c.acc.map(([a, b]) => `${a} mm² / ${b} A`).join(' ou ');
      let why = '';
      if (c.k === 'pr' && c.cnt > 8 && s[0] === '1,5')
        why = ` (${c.cnt} prises : plus de 8 → 2,5 mm² / 20 A)`;
      else if (
        (s[0] === '1,5' && +s[1] > 16) ||
        (s[0] === '2,5' && +s[1] > 20) ||
        (s[0] === '4' && +s[1] > 25) ||
        (s[0] === '6' && +s[1] > 32)
      )
        why = ' (calibre trop fort pour cette section : le câble ne serait plus protégé)';
      row[i].push(`Attendu : ${ok}${why}.`);
    }
    if (U.asg[i] == null || U.asg[i] === '' || U.asg[i] >= U.ids.length)
      row[i].push('Affecte ce circuit à un interrupteur différentiel.');
  });
  const n = U.ids.length;
  if (n < 2) errs.push('Il faut au moins 2 interrupteurs différentiels 30 mA.');
  if (!U.ids.some(d => d.ty === 'A' || d.ty === 'F')) errs.push('Il faut au moins un ID de type A.');
  U.ids.forEach((d, j) => {
    const mine = L.map((c, i) => [c, i]).filter(([, i]) => +U.asg[i] === j);
    if (mine.length > 8) errs.push(`ID${j + 1} protège ${mine.length} circuits : 8 maximum.`);
    if (!mine.length) warns.push(`ID${j + 1} ne protège aucun circuit.`);
    for (const [c, i] of mine)
      if (c.mustA && d.ty === 'AC')
        row[i].push(`Ce circuit exige un ID de type A (ID${j + 1} est de type AC).`);
    const aval = mine.reduce((s, [c, i]) => s + (U.sel[i] && U.sel[i][1] ? +U.sel[i][1] : 0) * c.coef, 0);
    if (!d.cal) errs.push(`Choisis le calibre de ID${j + 1}.`);
    else if (+d.cal < B.agcp && +d.cal < aval)
      errs.push(
        `ID${j + 1} (${d.cal} A) : ni la règle de l'amont (AGCP ${B.agcp} A) ni celle de l'aval (${String(aval).replace('.', ',')} A) ne sont respectées.`
      );
    if (!d.ty) errs.push(`Choisis le type de ID${j + 1}.`);
  });
  const lit = L.map((c, i) => [c, i]).filter(([c]) => c.k === 'ecl'),
    pr = L.map((c, i) => [c, i]).filter(([c]) => c.k === 'pr');
  if (lit.length > 1 && new Set(lit.map(([, i]) => +U.asg[i])).size === 1)
    warns.push(
      'Tous les éclairages sont sous le même ID : un seul défaut plongerait le logement dans le noir. Répartis-les.'
    );
  if (pr.length > 1 && new Set(pr.map(([, i]) => +U.asg[i])).size === 1)
    warns.push(
      'Tous les circuits de prises sont sous le même ID : répartis-les pour la continuité de service.'
    );
  const mods = n * 2 + L.length + (B.ce ? 1 : 0),
    tot = (+U.rows || 0) * 13;
  if (!U.rows) errs.push('Choisis la taille du coffret.');
  else if (tot - mods < Math.ceil(tot * 0.2))
    errs.push(
      `Coffret de ${U.rows} rangée(s) = ${tot} modules pour ${mods} occupés : il faut au moins 20 % libres (${Math.ceil(tot * 0.2)} modules). Prends ${Math.ceil(mods / (13 * 0.8))} rangées.`
    );
  return { errs, warns, row, mods };
}
function tabHome(back = home) {
  carnetAtelier('tableau');
  const sd = S.tab || { n: 0, ok: 0, f: 0 };
  app.innerHTML = `<div class="wrap" style="--c:#0d47a1;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Atelier tableau</h2><p style="margin:6px 0 0;font-weight:700">Des logements générés à l'infini : compose le tableau complet (sections, calibres, différentiels, coffret) ou débusque les erreurs d'un tableau piégé.</p><div class="prog"><span>${sd.ok} tableau${sd.ok > 1 ? 'x' : ''} réussi${sd.ok > 1 ? 's' : ''} · ${sd.f} erreur${sd.f > 1 ? 's' : ''} débusquée${sd.f > 1 ? 's' : ''}</span></div></header>
 <div class="games" style="margin-top:16px"><button class="game big" id="g1"><span class="gi">${ic('tab')}</span><span><b>Monte et raccorde le tableau</b><small>pose les modules sur les rails, câble l'AGCP, raccorde chaque départ, mets sous tension</small></span></button>
 <button class="game" id="g2"><span class="gi">${ic('err')}</span><span><b>Trouve les erreurs sur le coffret</b><small>un vrai tableau dessiné, 2 à 4 non-conformités cachées</small></span></button>
 <button class="game" id="g4"><span class="gi">${ic('schema')}</span><span><b>Lis le tableau</b><small>schéma unifilaire : qui protège quoi ?</small></span></button>
 <button class="game" id="g5"><span class="gi">${ic('cable')}</span><span><b>Dimensionne la liaison</b><small>section, calibre et chute de tension</small></span></button>
 <button class="game" id="g6"><span class="gi">${ic('sine')}</span><span><b>Équilibre les phases</b><small>tableau triphasé : répartis L1, L2, L3</small></span></button>
 <button class="game" id="g7"><span class="gi">${ic('motor')}</span><span><b>Départ moteur</b><small>industrie : plaque → fusibles, contacteur, thermique</small></span></button>
 <button class="game" id="g3"><span class="gi">${ic('calc')}</span><span><b>Calibre des différentiels</b><small>règle de l'amont et de l'aval, à l'infini</small></span></button></div></div>`;
  $('#bk').onclick = () => go(back);
  $('#g1').onclick = () => go(() => tabBuild(mkBrief(), () => tabHome(back)));
  $('#g2').onclick = () => go(() => tabHuntVis(() => tabHome(back)));
  $('#g4').onclick = () => go(() => readTab(() => tabHome(back)));
  $('#g5').onclick = () =>
    go(() =>
      play(genItems(['dimSection', 'dimSection', 'chute', 'calibreDj', 'sectionChoix'], 10), {
        title: 'Dimensionner',
        c: '#0d47a1',
        back: () => tabHome(back)
      })
    );
  $('#g6').onclick = () => go(() => balance(() => tabHome(back)));
  $('#g7').onclick = () => go(() => departMoteur(() => tabHome(back)));
  $('#g3').onclick = () =>
    go(() =>
      play(genItems(['idCal', 'idAval', 'idAval', 'modules', 'conformite'], 10), {
        title: 'Calibre des ID',
        c: '#0d47a1',
        back: () => tabHome(back)
      })
    );
}
function briefH(B) {
  const eq = [
    'plaque de cuisson induction 7,2 kW',
    'four',
    'lave-linge',
    B.lv && 'lave-vaisselle',
    B.sl && 'sèche-linge',
    B.congel && 'congélateur',
    B.ce && 'chauffe-eau électrique 200 L en heures creuses',
    B.heat && `chauffage par convecteurs (${B.convW} W au total)`,
    !B.heat && 'chauffage par pompe à chaleur (hors tableau ici)',
    'VMC',
    B.volets && 'volets roulants électriques',
    B.ext && 'éclairage et prise extérieurs',
    B.ve && 'prise de recharge pour véhicule électrique'
  ].filter(Boolean);
  return `<div class="card" style="padding:14px 16px;--c:#0d47a1"><div class="kind">${ic('house')} Cahier des charges</div><p style="margin:6px 0"><b>${esc(B.lab)}</b> neuf · abonnement <b>${B.kva} kVA</b> (AGCP réglé à <b>${B.agcp} A</b>) · séjour ${B.sej} m² · cuisine ${String(B.cui).replace('.', ',')} m² · ${B.nCh} chambre${B.nCh > 1 ? 's' : ''}.</p><p style="margin:0;font-size:15px"><b>Équipements :</b> ${eq.map(esc).join(' · ')}.</p></div>`;
}
function compose(B, back) {
  const L = needCircuits(B);
  const U = {
    ids: [
      { ty: '', cal: '' },
      { ty: '', cal: '' }
    ],
    sel: L.map(() => ['', '']),
    asg: L.map(() => ''),
    rows: ''
  };
  let res = null;
  const opt = (arr, v, lab = x => x) =>
    `<option value="">—</option>` +
    arr
      .map(x => `<option value="${x}" ${String(v) === String(x) ? 'selected' : ''}>${lab(x)}</option>`)
      .join('');
  const rnd = () => {
    app.innerHTML = `<div class="wrap player" style="--c:#0d47a1;max-width:820px"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><h2 style="font-size:26px;flex:1">Compose le tableau</h2></div>
  ${briefH(B)}
  <h3 class="sec" style="font-size:24px">1. Les interrupteurs différentiels 30 mA</h3>
  <div class="idcfg">${U.ids.map((d, j) => `<div class="note idc"><b>ID${j + 1}</b><label>Type <select data-it="${j}">${opt(['AC', 'A', 'F'], d.ty)}</select></label><label>Calibre <select data-ic="${j}">${opt([25, 40, 63], d.cal, x => x + ' A')}</select></label></div>`).join('')}</div>
  <div class="mini" style="margin:8px 0"><button id="addid">+ Ajouter un ID</button>${U.ids.length > 1 ? '<button id="delid">– Retirer le dernier ID</button>' : ''}</div>
  <h3 class="sec" style="font-size:24px">2. Les circuits <small>${L.length} circuits</small></h3>
  <div class="circs">${L.map(
    (c, i) =>
      `<div class="note crow ${res ? (res.row[i].length ? 'bad' : 'good') : ''}"><b>${esc(c.n)}</b><div class="cs"><label>Section <select data-s="${i}">${opt(SECS, U.sel[i][0], x => x + ' mm²')}</select></label><label>Disj. <select data-c="${i}">${opt(CALS, U.sel[i][1], x => x + ' A')}</select></label><label>Sous <select data-a="${i}">${opt(
        U.ids.map((_, j) => j),
        U.asg[i],
        x => 'ID' + (+x + 1)
      )}</select></label></div>${res && res.row[i].length ? `<p class="why">${res.row[i].map(esc).join(' ')}</p>` : ''}</div>`
  ).join('')}</div>
  <h3 class="sec" style="font-size:24px">3. Le coffret</h3>
  <div class="note"><label style="font-weight:800">Nombre de rangées de 13 modules <select id="rows">${opt([1, 2, 3, 4], U.rows)}</select></label><p style="margin:6px 0 0;font-size:14px;color:var(--ink2)">Compte 2 modules par ID, 1 par disjoncteur${B.ce ? ', 1 pour le contacteur J/N' : ''}, et garde 20 % de réserve.</p></div>
  <div id="out">${res ? outH() : ''}</div>
  <div class="acts"><button class="btn ghost" id="sol">Voir une solution</button><button class="btn y" id="chk">Vérifier mon tableau</button></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-it]').forEach(s => (s.onchange = () => (U.ids[+s.dataset.it].ty = s.value)));
    $$('[data-ic]').forEach(s => (s.onchange = () => (U.ids[+s.dataset.ic].cal = s.value)));
    $$('[data-s]').forEach(s => (s.onchange = () => (U.sel[+s.dataset.s][0] = s.value)));
    $$('[data-c]').forEach(s => (s.onchange = () => (U.sel[+s.dataset.c][1] = s.value)));
    $$('[data-a]').forEach(s => (s.onchange = () => (U.asg[+s.dataset.a] = s.value === '' ? '' : +s.value)));
    $('#rows').onchange = e => (U.rows = e.target.value);
    $('#addid').onclick = () => {
      if (U.ids.length < 5) {
        U.ids.push({ ty: '', cal: '' });
        rnd();
      }
    };
    const del = $('#delid');
    if (del)
      del.onclick = () => {
        U.ids.pop();
        U.asg = U.asg.map(a => (a !== '' && a >= U.ids.length ? '' : a));
        rnd();
      };
    $('#chk').onclick = () => {
      res = checkTab(B, L, U);
      const nb = res.errs.length + res.row.filter(r => r.length).length;
      const sd = S.tab || (S.tab = { n: 0, ok: 0, f: 0 });
      sd.n++;
      if (!nb) {
        sd.ok++;
        bump(true, 60);
      } else save();
      rnd();
      $('#out').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const nx = $('#nxt');
    if (nx) nx.onclick = () => go(() => compose(mkBrief(), back));
    $('#sol').onclick = () => {
      const s = solveTab(B, L);
      U.ids = s.ids.map(d => ({ ...d }));
      U.sel = s.sel.map(([a, b]) => [a, String(b)]);
      U.asg = [...s.asg];
      U.rows = String(s.rows);
      res = null;
      rnd();
      toast('Solution affichée : étudie-la puis recommence un autre logement.');
    };
  };
  const outH = () => {
    const nb = res.errs.length + res.row.filter(r => r.length).length;
    const sch = U.ids
      .map(
        (d, j) =>
          `<div class="uni"><b>ID${j + 1} · 30 mA · ${d.cal || '?'} A · type ${d.ty || '?'}</b>${L.map((c, i) => (+U.asg[i] === j ? `<span>${U.sel[i][1] || '?'} A · ${U.sel[i][0] || '?'} mm² — ${esc(c.n)}</span>` : '')).join('')}</div>`
      )
      .join('');
    return `<div class="fb ${nb ? 'ko' : 'ok'}">${nb ? `${nb} point${nb > 1 ? 's' : ''} à corriger (en rouge ci-dessus et ci-dessous).` : 'Tableau conforme ! Bravo, tu viens de concevoir un tableau complet.'}${res.errs.length ? `<ul class="chk ex">${res.errs.map(e => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}${res.warns.length ? `<span class="ex"><b>Conseils :</b> ${res.warns.map(esc).join(' ')}</span>` : ''}</div>
  <h3 class="sec" style="font-size:22px">Ton schéma unifilaire</h3><div class="note"><div class="uni"><b>AGCP 500 mA S · ${B.agcp} A</b></div>${sch}<p style="margin:8px 0 0;font-size:14px">${res.mods} modules occupés sur ${(+U.rows || 0) * 13}.</p></div>
  ${!nb ? '<div class="acts"><button class="btn y" id="nxt">Un autre logement</button></div>' : ''}`;
  };
  rnd();
}
// ---------- Trouve les erreurs ----------
const INJ = [
  {
    k: 'pr13',
    test: L => L.some(c => c.k === 'pr' && c.cnt),
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'pr' && c.cnt >= 5);
      const n = ri(13, 15);
      L[i] = { ...L[i], n: L[i].n.replace(/\(\d+ prises/, `(${n} prises`) };
      T.sel[i] = ['2,5', 20];
      return [['c', i], `${n} prises sur un circuit 20 A : 12 maximum.`];
    }
  },
  {
    k: 'pr15',
    test: L => L.some(c => c.k === 'pr'),
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'pr');
      T.sel[i] = ['1,5', 20];
      return [['c', i], '1,5 mm² protégé par un disjoncteur 20 A : 16 A maximum.'];
    }
  },
  {
    k: 'pl25',
    test: () => 1,
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'pl');
      T.sel[i] = ['2,5', 32];
      return [['c', i], 'Plaque en 2,5 mm² sur 32 A : il faut du 6 mm².'];
    }
  },
  {
    k: 'plAC',
    test: () => 1,
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'pl');
      T.ids[T.asg[i]].ty = 'AC';
      return [
        ['i', T.asg[i]],
        'Cet ID de type AC protège la plaque (et le lave-linge) : type A obligatoire.'
      ];
    }
  },
  {
    k: 'vmc',
    test: () => 1,
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'vmc');
      T.sel[i] = ['1,5', 16];
      return [['c', i], 'VMC : circuit dédié protégé à 2 A.'];
    }
  },
  {
    k: 'ecl10',
    test: L => L.some(c => c.k === 'ecl'),
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'ecl');
      L[i] = { ...L[i], n: L[i].n.replace(/\(\d+ points\)/, '(10 points)') };
      return [['c', i], '10 points lumineux sur un circuit : 8 maximum.'];
    }
  },
  {
    k: 'four16',
    test: () => 1,
    f: (L, T) => {
      const i = L.findIndex(c => c.n === 'Four');
      T.sel[i] = ['1,5', 16];
      return [['c', i], 'Four : circuit spécialisé 2,5 mm² / 20 A.'];
    }
  },
  {
    k: 'cui8',
    test: () => 1,
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'cui');
      L[i] = { ...L[i], n: 'Prises cuisine – plan de travail (8 prises)' };
      return [['c', i], 'Circuit du plan de travail : 6 prises maximum.'];
    }
  },
  {
    k: 'llLv',
    test: L => L.some(c => c.n === 'Lave-vaisselle'),
    f: (L, T) => {
      const i = L.findIndex(c => c.n === 'Lave-linge');
      L[i] = { ...L[i], n: 'Lave-linge + lave-vaisselle' };
      return [['c', i], 'Un seul appareil par circuit spécialisé.'];
    }
  },
  {
    k: 'conv',
    test: L => L.some(c => c.k === 'chauf'),
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'chauf');
      L[i] = { ...L[i], n: 'Convecteurs zone 1 (5 500 W)' };
      T.sel[i] = ['2,5', 20];
      return [['c', i], '5 500 W sur un circuit 2,5 mm² / 20 A : 4 500 W environ au maximum.'];
    }
  },
  {
    k: 'idcal',
    test: (L, B) => B.agcp > 25,
    f: (L, T, B) => {
      const j = T.ids.length - 1;
      const av = L.reduce((s, c, i) => s + (T.asg[i] === j ? T.sel[i][1] * c.coef : 0), 0);
      if (av <= 25) return null;
      T.ids[j].cal = 25;
      return [
        ['i', j],
        `ID de 25 A : inférieur à l'AGCP (${B.agcp} A) et, en général, à la somme pondérée des disjoncteurs en aval.`
      ];
    }
  },
  {
    k: 'res',
    test: () => 1,
    f: (L, T) => {
      T.rows = Math.max(1, Math.ceil(T.mods / 13));
      if (T.rows * 13 - T.mods >= Math.ceil(T.rows * 13 * 0.2)) T.rows = Math.floor(T.mods / 13) || 1;
      return [['k', 0], 'Réserve insuffisante : moins de 20 % de modules libres.'];
    }
  },
  {
    k: 'one',
    test: () => 1,
    f: (L, T) => {
      const i = L.findIndex(c => c.k === 'ecl');
      const j = L.findIndex((c, x) => c.k === 'ecl' && x !== i);
      if (j < 0) return null;
      T.asg[j] = T.asg[i];
      return [
        ['w', 0],
        'Tous les éclairages sous le même ID : pas de continuité de service (conseil de la norme).'
      ];
    },
    soft: 1
  }
];
function hunt(back) {
  carnetAtelier('tableau');
  let B, L, T, errs;
  for (let a = 0; a < 20; a++) {
    B = mkBrief();
    L = needCircuits(B);
    T = solveTab(B, L);
    T.sel = T.sel.map(x => [...x]);
    T.ids = T.ids.map(d => ({ ...d }));
    errs = [];
    const n = ri(2, 4);
    for (const inj of shuf(INJ.filter(x => !x.soft))) {
      if (errs.length >= n) break;
      if (!inj.test(L, B)) continue;
      const sv = JSON.stringify([L, T]);
      const r = inj.f(L, T, B);
      if (r && !errs.some(e => e[0][0] === r[0][0] && e[0][1] === r[0][1])) errs.push(r);
      else {
        const [l2, t2] = JSON.parse(sv);
        L.splice(0, L.length, ...l2);
        Object.assign(T, t2);
      }
    }
    if (T.rows * 13 - T.mods < Math.ceil(T.rows * 13 * 0.2) && !errs.some(e => e[0][0] === 'k'))
      errs.push([['k', 0], 'Réserve insuffisante : moins de 20 % de modules libres.']);
    if (errs.length >= 2) break;
  }
  const key = (t, i) => t + i;
  const isErr = k => errs.some(e => key(...e[0]) === k);
  const picked = new Set();
  let done = false;
  const rnd = () => {
    const rowH = (k, html, extra = '') =>
      `<button class="hrow ${picked.has(k) ? 'sel' : ''} ${done ? (isErr(k) ? (picked.has(k) ? 'ok' : 'miss') : picked.has(k) ? 'ko' : '') : ''}" data-k="${k}" ${done ? 'disabled' : ''}>${html}${done && isErr(k) ? `<small class="why">${esc(errs.find(e => key(...e[0]) === k)[1])}</small>` : ''}${extra}</button>`;
    app.innerHTML = `<div class="wrap player" style="--c:#0d47a1;max-width:820px"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><h2 style="font-size:26px;flex:1">Trouve les erreurs</h2><span class="tag">${errs.length} erreurs cachées</span></div>
  ${briefH(B)}<p style="font-weight:700">Touche chaque ligne qui n'est pas conforme, puis valide.</p>
  <div class="hunt">${rowH('k0', `<b>Coffret</b> ${T.rows} rangée${T.rows > 1 ? 's' : ''} de 13 modules (${T.rows * 13}) · ${T.mods} modules occupés`)}
  ${T.ids.map((d, j) => `${rowH('i' + j, `<b>ID${j + 1} · 30 mA · ${d.cal} A · type ${d.ty}</b>`)}${L.map((c, i) => (T.asg[i] === j ? rowH('c' + i, `<span class="hb">${T.sel[i][1]} A · ${T.sel[i][0]} mm²</span> ${esc(c.n)}`) : '')).join('')}`).join('')}</div>
  <div id="out"></div>
  <div class="acts">${done ? '<button class="btn" id="re">Un autre tableau</button>' : '<button class="btn y" id="ok">Valider</button>'}</div></div>`;
    $('#quit').onclick = () => go(back);
    $$('.hrow').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.k;
          picked.has(k) ? picked.delete(k) : picked.add(k);
          rnd();
        })
    );
    const ok = $('#ok');
    if (ok)
      ok.onclick = () => {
        done = true;
        const found = errs.filter(e => picked.has(key(...e[0]))).length,
          fp = [...picked].filter(k => !isErr(k)).length;
        const sd = S.tab || (S.tab = { n: 0, ok: 0, f: 0 });
        sd.f += found;
        bump(found === errs.length && !fp, found * 10);
        rnd();
        $('#out').innerHTML =
          `<div class="fb ${found === errs.length && !fp ? 'ok' : 'ko'}">${found}/${errs.length} erreur${errs.length > 1 ? 's' : ''} trouvée${found > 1 ? 's' : ''}${fp ? `, ${fp} ligne${fp > 1 ? 's' : ''} correcte${fp > 1 ? 's' : ''} signalée${fp > 1 ? 's' : ''} à tort` : ''}.<span class="ex">En vert : erreur trouvée. En orange : erreur ratée. En rouge : ligne correcte signalée à tort.</span></div>`;
      };
    const re = $('#re');
    if (re) re.onclick = () => go(() => hunt(back));
  };
  rnd();
}
