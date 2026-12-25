/**
 * Ateliers tableau complémentaires
 *
 * Lire un tableau, équilibrer le triphasé, départ moteur.
 */

function tabNumbered() {
  const B = mkBrief(),
    L = needCircuits(B),
    T = solveTab(B, L);
  const order = [];
  T.ids.forEach((d, j) =>
    L.forEach((c, i) => {
      if (T.asg[i] === j) order.push(i);
    })
  );
  const num = {};
  order.forEach((i, k) => (num[i] = 'C' + (k + 1)));
  return { B, L, T, order, num };
}
function tabCard(X) {
  const { B, L, T, num } = X;
  return `<div class="note"><div class="uni"><b>AGCP 500 mA S · ${B.agcp} A</b></div>${T.ids.map((d, j) => `<div class="uni"><b>ID${j + 1} · 30 mA · ${d.cal} A · type ${d.ty}</b>${L.map((c, i) => (T.asg[i] === j ? `<span><b>${num[i]}</b> · ${T.sel[i][1]} A · ${T.sel[i][0]} mm² — ${esc(c.n)}</span>` : '')).join('')}</div>`).join('')}<p style="margin:6px 0 0;font-size:14px">Coffret ${T.rows} rangée${T.rows > 1 ? 's' : ''} de 13 modules${B.ce ? ' · contacteur J/N pour le chauffe-eau' : ''}.</p></div>`;
}
function readQs(X) {
  const { L, T, num, B } = X,
    idx = L.map((_, i) => i);
  const nm = i => `« ${L[i].n} »`;
  const others = (i, f) => shuf(idx.filter(j => j !== i && f(j)));
  const Q = [];
  const a = pick(idx);
  Q.push(
    q(
      `Quel disjoncteur protège le circuit ${nm(a)} ?`,
      [
        num[a],
        ...others(a, () => 1)
          .slice(0, 3)
          .map(j => num[j])
      ],
      ''
    )
  );
  const b = pick(idx);
  Q.push(
    q(
      `Sous quel interrupteur différentiel est le circuit ${nm(b)} ?`,
      [
        `ID${T.asg[b] + 1}`,
        ...T.ids.map((_, j) => `ID${j + 1}`).filter(x => x !== `ID${T.asg[b] + 1}`),
        "Directement sous l'AGCP"
      ].slice(0, 4),
      ''
    )
  );
  const j = ri(0, T.ids.length - 1),
    inJ = idx.filter(i => T.asg[i] === j),
    outJ = idx.filter(i => T.asg[i] !== j);
  if (inJ.length && outJ.length >= 3) {
    const c = pick(inJ);
    Q.push(
      q(
        `ID${j + 1} déclenche. Lequel de ces circuits est coupé ?`,
        [
          `${num[c]} — ${L[c].n}`,
          ...shuf(outJ)
            .slice(0, 3)
            .map(i => `${num[i]} — ${L[i].n}`)
        ],
        `ID${j + 1} coupe tous les circuits raccordés sur son peigne, et seulement eux.`
      )
    );
  }
  const c = pick(idx);
  Q.push(
    q(
      `Quel est le calibre du disjoncteur ${num[c]} ?`,
      [
        T.sel[c][1] + ' A',
        ...[2, 10, 16, 20, 32]
          .filter(x => x !== +T.sel[c][1])
          .slice(0, 3)
          .map(x => x + ' A')
      ],
      `${num[c]} protège ${L[c].n}.`
    )
  );
  const d = pick(idx);
  Q.push(
    q(
      `Quelle est la section des conducteurs du circuit ${nm(d)} ?`,
      [
        T.sel[d][0] + ' mm²',
        ...SECS.filter(x => x !== T.sel[d][0])
          .slice(0, 3)
          .map(x => x + ' mm²')
      ],
      ''
    )
  );
  const mods = T.mods;
  Q.push(
    num
      ? numQ(
          `Combien de modules restent libres dans ce coffret ? (2 modules par ID, 1 par disjoncteur${B.ce ? ', 1 pour le contacteur J/N' : ''})`,
          T.rows * 13 - mods
        )
      : null
  );
  const ll = idx.find(i => L[i].n === 'Lave-linge');
  if (ll != null)
    Q.push(
      q(
        `De quel type est le différentiel qui protège le lave-linge ?`,
        [
          `Type ${T.ids[T.asg[ll]].ty}`,
          ...['AC', 'A', 'F', 'B']
            .filter(x => x !== T.ids[T.asg[ll]].ty)
            .slice(0, 3)
            .map(x => 'Type ' + x)
        ],
        'Lave-linge et plaque : type A (ou F).'
      )
    );
  const n2 = T.ids.map((_, k) => idx.filter(i => T.asg[i] === k).length);
  const k2 = ri(0, T.ids.length - 1);
  Q.push(numQ(`Combien de circuits sont protégés par ID${k2 + 1} ? (8 au maximum)`, n2[k2]));
  return shuf(Q.filter(Boolean)).slice(0, 6);
}
const numQ = (t, r) => num(t, r, '', 0, `Réponse : ${r}.`);
function readTab(back) {
  carnetAtelier('tableau');
  const X = tabNumbered(),
    Qs = readQs(X);
  let i = 0,
    ok = 0;
  const step = () => {
    if (i >= Qs.length) {
      bump(ok === Qs.length, ok * 5);
      paNote(ok / Qs.length);
      app.innerHTML = `<div class="wrap player" style="--c:#0d47a1"><div class="card res"><h2>${ok === Qs.length ? 'Lecture parfaite !' : 'Bonne lecture'}</h2><div class="big">${ok}/${Qs.length}</div></div><div class="acts"><button class="btn" id="b">Retour</button><button class="btn y" id="n">Un autre tableau</button></div></div>`;
      $('#b').onclick = () => go(back);
      $('#n').onclick = () => go(() => readTab(back));
      return;
    }
    app.innerHTML = `<div class="wrap player" style="--c:#0d47a1;max-width:820px"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><span class="bar"><i style="width:${Math.round((i / Qs.length) * 100)}%"></i></span><b>${i + 1}/${Qs.length}</b></div>
  ${briefH(X.B)}<h3 class="sec" style="font-size:22px">Le coffret</h3>${tabVisCard(X)}<div class="card" style="margin-top:12px"><div class="kind">${ic('tab')} Lis le tableau</div><div id="ex"></div><div id="fb"></div></div></div>`;
    $('#quit').onclick = () => go(back);
    carnetSetCtx(Qs[i], $('#ex'));
    let done = false;
    R[Qs[i].k](Qs[i], $('#ex'), (g, extra) => {
      if (done) return;
      done = true;
      fxAnswer($('#ex').closest('.card'), g);
      if (g) ok++;
      $('#fb').innerHTML = `<div class="fb ${g ? 'ok' : 'ko'}">${g ? pick(BRAVO) : pick(OUPS)}${[
        extra,
        Qs[i].x
      ]
        .filter(Boolean)
        .map(x => `<span class="ex">${esc(x)}</span>`)
        .join('')}</div><div class="acts"><button class="btn y" id="nx">Suivant →</button></div>`;
      $('#nx').onclick = () => {
        i++;
        step();
      };
      $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };
  step();
}
// ---------- Équilibrage triphasé ----------
function balance(back) {
  carnetAtelier('tableau', 'Le tableau triphasé');
  const pool = [
    ['Éclairage rez-de-chaussée', 3],
    ['Éclairage étage', 2.5],
    ['Prises séjour', 8],
    ['Prises chambres', 6],
    ['Prises cuisine', 10],
    ['Four', 13],
    ['Lave-linge', 10],
    ['Lave-vaisselle', 9],
    ['Sèche-linge', 11],
    ['Chauffe-eau', 10.4],
    ['Convecteurs zone 1', 13],
    ['Convecteurs zone 2', 11],
    ['Prise véhicule électrique', 14],
    ['Prises garage', 7],
    ['Pompe de piscine', 5],
    ['Congélateur', 1.5],
    ['Volets roulants', 2],
    ['VMC', 0.5],
    ['Climatiseur', 6]
  ];
  const set = shuf(pool).slice(0, ri(9, 12)),
    ph = set.map((_, i) => i % 3);
  for (let k = 0; k < 6; k++) {
    const i = ri(0, set.length - 1);
    ph[i] = 0;
  }
  let msg = '';
  const sums = () => [0, 1, 2].map(p => set.reduce((s, c, i) => s + (ph[i] === p ? c[1] : 0), 0));
  const draw = () => {
    const S2 = sums(),
      mx = Math.max(...S2, 1),
      ecart = Math.max(...S2) - Math.min(...S2);
    app.innerHTML = `<div class="wrap player" style="--c:#0d47a1;max-width:820px"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><h2 style="font-size:26px;flex:1">Équilibre les phases</h2></div>
  <p style="font-weight:700">Maison en triphasé 230/400 V. Répartis les circuits monophasés sur L1, L2 et L3 pour que les courants soient les plus proches possible. Objectif : écart maximal de <b>3 A</b> entre la phase la plus chargée et la moins chargée. Touche un circuit pour changer sa phase.</p>
  <div class="note">${['L1', 'L2', 'L3'].map((n, p) => `<div class="phb"><b>${n}</b><span class="bar" style="color:${['#8b4513', '#111', '#777'][p]}"><i style="width:${Math.round((S2[p] / mx) * 100)}%"></i></span><b>${String(Math.round(S2[p] * 10) / 10).replace('.', ',')} A</b></div>`).join('')}<p style="margin:8px 0 0;font-weight:800;color:${ecart <= 3 ? 'var(--ok)' : 'var(--ko)'}">Écart : ${String(Math.round(ecart * 10) / 10).replace('.', ',')} A</p></div>
  <div class="hunt" style="margin-top:10px">${set.map((c, i) => `<button class="hrow" data-i="${i}"><span class="hb" style="background:${['#f3d9c4', '#d9d9d9', '#eeeeee'][ph[i]]}">${['L1', 'L2', 'L3'][ph[i]]}</span> ${esc(c[0])} · ${String(c[1]).replace('.', ',')} A</button>`).join('')}</div>
  <div id="out">${msg}</div><div class="acts"><button class="btn y" id="ok">Valider</button></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-i]').forEach(
      b =>
        (b.onclick = () => {
          const i = +b.dataset.i;
          ph[i] = (ph[i] + 1) % 3;
          msg = '';
          draw();
        })
    );
    $('#ok').onclick = () => {
      if (ecart <= 3) {
        bump(true, 30);
        paNote(1);
        msg = `<div class="fb ok">Phases équilibrées ! Le courant dans le neutre est faible et aucune phase n'est surchargée.</div><div class="acts"><button class="btn" id="re">Une autre maison</button></div>`;
      } else
        msg = `<div class="fb ko">Écart de ${String(Math.round(ecart * 10) / 10).replace('.', ',')} A : déplace un circuit de la phase la plus chargée vers la moins chargée.</div>`;
      draw();
      const re = $('#re');
      if (re) re.onclick = () => go(() => balance(back));
    };
  };
  draw();
}
// ---------- Départ moteur ----------
function departMoteur(back) {
  carnetAtelier('moteurs');
  const [p, i400] = pick(MOTEURS),
    plq = pick(['230/400', '400/690']),
    cos = pick([0.78, 0.8, 0.82, 0.84, 0.85]),
    n = pick([1440, 1450, 2860, 2880, 955]);
  const f = x => String(x).replace('.', ',');
  const inA =
    plq === '230/400'
      ? [Math.round(i400 * 1.732 * 10) / 10, i400]
      : [i400, Math.round((i400 / 1.732) * 10) / 10];
  const ans = {
    coup: plq === '230/400' ? 'Étoile' : 'Triangle',
    th: thR(i400),
    am: AM.find(x => x >= i400),
    ac: AC3.find(x => x >= i400),
    sec: IZ.find(([, z]) => z >= i400)[0],
    yd: plq === '400/690' ? 'Oui' : 'Non'
  };
  const U = { coup: '', th: '', am: '', ac: '', sec: '', yd: '' };
  let res = null;
  const has = () => res !== null;
  const opt = (arr, v, lab = x => x) =>
    `<option value="">—</option>` +
    arr
      .map((x, k) => `<option value="${k}" ${String(v) === String(k) ? 'selected' : ''}>${lab(x)}</option>`)
      .join('');
  const F = [
    ['coup', 'Couplage sur le réseau 400 V', ['Étoile', 'Triangle'], x => x],
    ['th', 'Plage du relais thermique', TH, x => `${f(x[0])} – ${f(x[1])} A`],
    ['am', 'Fusibles aM', AM, x => x + ' A'],
    ['ac', 'Contacteur (calibre AC-3)', AC3, x => x + ' A'],
    ['sec', 'Section des conducteurs (cuivre)', IZ.map(x => x[0]), x => x + ' mm²'],
    ['yd', 'Démarrage étoile-triangle possible ?', ['Oui', 'Non'], x => x]
  ];
  const good = k => {
    const arr = F.find(x => x[0] === k)[2],
      v = arr[+U[k]];
    if (U[k] === '') return false;
    if (k === 'th') return v === ans.th;
    if (k === 'sec') {
      const ia = IZ.findIndex(x => x[0] === ans.sec);
      return +U[k] === ia || +U[k] === ia + 1;
    }
    return String(v) === String(ans[k]);
  };
  const why = {
    coup: `Plaque ${plq} V : la petite tension est celle d'un enroulement. Sur 400 V → ${ans.coup.toLowerCase()}.`,
    th: `Sur 400 V, In = ${f(i400)} A → plage ${f(ans.th[0])} – ${f(ans.th[1])} A, réglée sur ${f(i400)} A.`,
    am: `aM juste au-dessus de In (${f(i400)} A) : ${ans.am} A.`,
    ac: `Calibre AC-3 ≥ In : ${ans.ac} A.`,
    sec: `Valeurs simplifiées de l'exercice (cuivre, pose courante) : 1,5 mm² → 16 A ; 2,5 → 21 A ; 4 → 28 A ; 6 → 36 A ; 10 → 50 A. Pour ${f(i400)} A : ${ans.sec} mm² (la section au-dessus est acceptée).`,
    yd:
      plq === '400/690'
        ? 'Le moteur fonctionne en triangle sur 400 V : on peut démarrer en étoile puis passer en triangle.'
        : 'Le moteur fonctionne déjà en étoile sur 400 V : impossible de passer en triangle (les enroulements recevraient 400 V au lieu de 230 V).'
  };
  const draw = () => {
    app.innerHTML = `<div class="wrap player" style="--c:#37474f;max-width:820px"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><h2 style="font-size:26px;flex:1">Départ moteur</h2></div>
  <div class="plaque"><b>MOTEUR ASYNCHRONE TRIPHASÉ</b><div class="pg"><span>${f(p)} kW</span><span>${plq} V Δ/Y</span><span>${f(inA[0])} / ${f(inA[1])} A</span><span>cos φ ${f(cos)}</span><span>${n} tr/min</span><span>50 Hz · IP55 · S1</span></div></div>
  <p style="font-weight:700">Réseau 230/400 V. Choisis les éléments du départ moteur « 3 produits » (sectionneur porte-fusibles aM + contacteur + relais thermique).</p>
  <div class="circs">${F.map(([k, lab, arr, fl]) => `<div class="note crow ${has() ? (good(k) ? 'good' : 'bad') : ''}"><label style="font-weight:800">${lab}<select data-k="${k}" style="display:block;margin-top:6px;width:100%">${opt(arr, U[k], fl)}</select></label>${has() && !good(k) ? `<p class="why">${esc(why[k])}</p>` : has() ? `<p style="margin:0;color:var(--ok);font-weight:700;font-size:14px">${esc(why[k])}</p>` : ''}</div>`).join('')}</div>
  <div id="out">${has() ? `<div class="fb ${res === 6 ? 'ok' : 'ko'}">${res}/6 bonnes réponses.</div>` : ''}</div>
  <div class="acts">${has() ? '<button class="btn" id="re">Un autre moteur</button>' : ''}<button class="btn y" id="ok">Vérifier</button></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-k]').forEach(s => (s.onchange = () => (U[s.dataset.k] = s.value)));
    $('#ok').onclick = () => {
      res = F.filter(([k]) => good(k)).length;
      bump(res === 6, res * 5);
      paNote(res / 6);
      draw();
      $('#out').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const re = $('#re');
    if (re) re.onclick = () => go(() => departMoteur(back));
  };
  draw();
}
