/**
 * Refonte de tableau : l'atelier
 *
 * Chaque étape est une fonction étape(D, J, fin) sur le modèle des postes de chantier (69b) : fin({ n: 0 à 1 }).
 * rfReleve juger l'existant · rfRepere trouver qui coupe quoi · rfNeutres apparier phases et neutres ·
 * rfDecide choisir protection ou ligne neuve · rfCompose monter le tableau (24c) · rfBascule le jour J (70g) · rfEssais contrôler.
 * rfDossier enchaîne tout, avec reprise (S.rf = { best: { id: note }, en: { id, ip, nt } }).
 */
const RF_PH = [
  ['releve', 'Relevé'],
  ['repere', 'Repérage'],
  ['neutres', 'Neutres'],
  ['decide', 'Choix'],
  ['compose', 'Tableau'],
  ['bascule', 'Le jour J'],
  ['essais', 'Essais']
];
const RF_PN = {
  releve: ['Le relevé', 'garder, refaire, ou couper tout de suite ?'],
  repere: ['Qui coupe quoi ?', 'un tableau muet, une maison allumée'],
  neutres: ['Le neutre de chaque phase', 'un pont au bout du circuit, et tu cherches le bip'],
  decide: ['Fil par fil', 'la bonne protection, ou une ligne neuve'],
  compose: ['Le nouveau tableau', 'poser, alimenter, raccorder'],
  bascule: ['Le jour J', 'la maison est coupée, chaque geste compte'],
  essais: ['Les essais', 'prouver avant de remettre le courant'],
  tout: ['Refonte complète', 'du vieux tableau au procès-verbal']
};
const rfS = () => S.rf || (S.rf = { best: {}, en: null });
const rfGet = id => (id === 'alea' ? pick(RF) : RF.find(d => d.id === id));
const RF_V = [
  ['On garde', '#1f7a43'],
  ['À refaire', '#b87400'],
  ['Danger, tout de suite', '#c2352b']
];
const rfJ = (D, back) => ({ n: D.t, cl: D.cl, c: '#ffcf1a', F: { lieu: 'maison', dec: 'jour' }, quit: back });

/** Un gros plan entier, étiquette comprise ; les personnages, eux, se cadrent plus serré. Rend { sc, h } pour boCadre. */
function rfZoom(art, F) {
  const [k, o] = art;
  if (k === 'cli' || k === 'moi')
    return { h: 226, sc: boSvg(boArt(art, F), 360, 300, 'preserveAspectRatio="xMidYMid slice"') };
  return {
    h: 296,
    sc: `<svg viewBox="0 ${k === 'mes' ? 100 : 54} 360 296" aria-hidden="true">${boArt(k === 'mes' ? [k, rfMuet(o)] : art, F)}</svg>`
  };
}
/** Une mesure à juger : l'appareil affiche sa valeur, sans dire si elle est bonne ni ce qu'on attendait. */
const rfMuet = o => {
  const { ok, at, ...me } = o.me;
  return { ...o, me };
};

// ---------- 1. le relevé ----------
const RF_Z = {
  agcp: [52, 92],
  fus: [150, 84],
  disj: [150, 84],
  dif: [236, 84],
  neutre: [250, 176],
  terre: [250, 214],
  fils: [150, 160],
  capot: [312, 92],
  etiq: [312, 150]
};
/** Le vieux tableau, sur sa planche. vu : verdicts déjà donnés. */
function rfVieux(D, vu, ici) {
  const Z = D.rel.map(r => RF_Z[r[0]]);
  return `${flR(0, 0, 360, 250, 0, '#e9dfca')}${flR(12, 10, 336, 230, 8, '#9a7046', 'stroke="#6d4c2c" stroke-width="3"')}${[40, 88, 140, 196].map(y => flL(`M16 ${y}q80 -8 160 0t168 -2`, '#87603a', 1.5)).join('')}${flFil('M52 -6V44', '#8b4513', 7)}${flFil('M64 -6V44', FLC.N, 7)}${flR(28, 40, 58, 104, 6, '#23293a', 'stroke="#0f1422" stroke-width="2"')}${flR(38, 52, 38, 16, 2, '#c9d1df')}${flT(57, 64, D.tri ? '4 P' : '2 P', 10)}${flR(44, 78, 26, 42, 4, '#c62828')}${D.ci
    .map((c, i) => {
      const n = D.ci.length,
        w = Math.min(34, 172 / n - 4),
        x = 106 + i * (172 / n);
      return `${flFil(`M${x + w / 2} 122Q${x + w / 2 + (i % 2 ? 8 : -6)} 170 ${x + w / 2 + (i % 3) * 5 - 4} 246`, c.f ? '#7d6a55' : ['#8b4513', '#c2352b', '#1b2136'][i % 3], c.s > 3 ? 7 : c.s > 2 ? 5 : 3.6)}${flR(x, 52, w, 70, 5, D.an < 1990 ? '#f2ede1' : '#eef2f8', 'stroke="#a59a84" stroke-width="1.6"')}${flC(x + w / 2, 72, w * 0.26, D.an < 1990 ? '#d8cfbc' : '#232b42')}${flR(x + w * 0.24, 94, w * 0.52, 16, 2, '#c9bfa8')}`;
    })
    .join(
      ''
    )}${flR(196, 170, 108, 13, 3, '#c9a35a', 'stroke="#8f6a22"')}${D.ci.map((_, i) => flFil(`M${204 + i * (92 / D.ci.length)} 180Q${200 + i * (92 / D.ci.length)} 206 ${188 + i * 8} 246`, FLC.N, 3.4)).join('')}${flR(196, 206, 108, 13, 3, '#c9a35a', 'stroke="#8f6a22"')}${[0, 1, 2, 3].map(i => flFil(`M${212 + i * 24} 216V246`, 'T', 3.4)).join('')}${Z.map(
    ([x, y], i) =>
      `<g data-z="${i}" role="button" tabindex="0" aria-label="${esc(D.rel[i][1])}">${flC(x, y, 24, 'transparent')}${flC(x, y, 15, vu[i] == null ? '#ffcf1a' : RF_V[vu[i]][1], `stroke="#fff" stroke-width="3"${ici === i ? ' class="rf-ici"' : ''}`)}${flT(x, y + 5, vu[i] == null ? i + 1 : ['✓', '!', '✕'][vu[i]], 14, { c: vu[i] == null ? '#14204a' : '#fff' })}</g>`
  ).join('')}`;
}
function rfReleve(D, J, fin) {
  const vu = D.rel.map(() => null);
  let ok = 0;
  const plan = msg => {
    const n = vu.filter(v => v != null).length;
    boCadre(J, { t: 'Le relevé', h: 250 });
    $('#bsc').innerHTML = boSvg(rfVieux(D, vu, vu.indexOf(null)), 360, 250);
    boPa(
      n < vu.length
        ? `<h2 class="bo-q">${n ? `Encore ${vu.length - n} point${vu.length - n > 1 ? 's' : ''}` : 'Le tableau d’aujourd’hui'}</h2><p class="bo-cons">${n ? 'Touche un numéro jaune.' : 'Rien ne se démonte avant d’avoir tout regardé. Touche chaque numéro et donne ton avis.'}</p>${n ? '' : `<blockquote class="bo-dit">${esc(D.h)}</blockquote>`}`
        : `<h2 class="bo-q">${ok} avis justes sur ${vu.length}</h2><p class="bo-cons">${D.rel.filter(r => r[3] === 2).length} danger${D.rel.filter(r => r[3] === 2).length > 1 ? 's' : ''} à traiter aujourd’hui, ${D.rel.filter(r => r[3] === 1).length} point${D.rel.filter(r => r[3] === 1).length > 1 ? 's' : ''} à refaire, ${D.rel.filter(r => !r[3]).length} à garder. Le devis peut s’écrire.</p><button class="btn y bo-go" id="bgo">Continuer</button>`
    );
    $$('[data-z]').forEach(g => (g.onclick = () => vu[+g.dataset.z] == null && zoom(+g.dataset.z)));
    if ($('#bgo')) $('#bgo').onclick = () => fin({ n: ok / vu.length });
    if (msg) toast(msg);
  };
  const zoom = i => {
    const [, n, art, v, voit, x] = D.rel[i];
    boCadre(J, { t: n, ...rfZoom(art, J.F) });
    boPa(
      `<h2 class="bo-q">${esc(voit)}</h2><div class="rf-v">${RF_V.map((q, k) => `<button data-v="${k}" style="--q:${q[1]}">${q[0]}</button>`).join('')}</div><div id="bfb"></div>`
    );
    $$('[data-v]').forEach(
      b =>
        (b.onclick = () => {
          const k = +b.dataset.v,
            juste = k === v;
          vu[i] = v;
          if (juste) ok++;
          $$('[data-v]').forEach(z => {
            z.disabled = true;
            z.classList.toggle('ok', +z.dataset.v === v);
            z.classList.toggle('ko', z === b && !juste);
          });
          bump(juste, juste ? 5 : 1);
          fxSound(juste ? 'ok' : 'ko');
          if (!juste) prFaute('norme', { p: 'Le relevé', q: voit, toi: RF_V[k][0], b: RF_V[v][0], x });
          $('#bfb').innerHTML =
            `<div class="bo-fb ${juste ? 'ok' : 'ko'}"><b>${juste ? 'Bien vu.' : `C’était : ${RF_V[v][0].toLowerCase()}.`}</b><p>${esc(x)}</p></div><button class="btn y bo-go" id="bgo">Retour au tableau</button>`;
          $('#bgo').onclick = () => plan();
          $('#bgo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        })
    );
  };
  plan();
}

// ---------- 2. qui coupe quoi ----------
/** Le plan du logement. on(i) : le circuit i est-il alimenté ? */
function rfMaison(D, on) {
  const noir = {};
  D.ci.forEach((c, i) => c.u.forEach(([p, k]) => k === 'ec' && (noir[p] = (noir[p] || 0) + (on(i) ? 1 : 0))));
  return `${flR(0, 0, 340, 200, 0, '#8fa0b8')}${Object.entries(D.pi)
    .map(([id, [n, x, y, w, h]]) => {
      const eteint = noir[id] === 0;
      return `${flR(x, y, w, h, 3, eteint ? '#3a4460' : '#fff8e4', 'stroke="#56627a" stroke-width="2.5"')}${flT(x + 6, y + 13, n, 9.5, { a: 'start', c: eteint ? '#c3cde0' : '#4b5a78' })}`;
    })
    .join('')}${D.ci
    .flatMap((c, i) =>
      c.u.map(([p, k, dx, dy]) => {
        const [, x, y, w, h] = D.pi[p],
          X = x + w * dx,
          Y = y + h * dy,
          a = on(i),
          nuit = c.nuit;
        return `<g>${a && k === 'ec' ? flC(X, Y, 19, '#ffd84a', 'opacity=".5"') : ''}${flC(X, Y, 12.5, nuit ? '#dfe4ee' : a ? (k === 'ec' ? '#ffcf1a' : '#2e9d57') : '#1b2233', 'stroke="#fff" stroke-width="2"')}${flPic(k, X, Y, 0.95, nuit ? '#7c869a' : a ? (k === 'ec' ? '#14204a' : '#fff') : '#7f8ba4')}${!a && !nuit ? flL(`M${X - 9} ${Y + 9}L${X + 9} ${Y - 9}`, '#ff5a4d', 2.6) : ''}</g>`;
      })
    )
    .join('')}`;
}
function rfRepere(D, J, fin) {
  const N = D.ci.length,
    ord = shuf(D.ci.map((_, i) => i)), // disjoncteur k → circuit
    nom = Array(N).fill(null), // étiquette posée
    off = new Set();
  let man = 0,
    err = 0,
    sel = null,
    dit =
      'Tout est allumé. Rien n’est écrit sur ce tableau. Coupe un circuit, regarde ce qui s’éteint, puis donne-lui un nom.',
    cls = '';
  boCadre(J, { t: 'Qui coupe quoi ?', h: 318 });
  const dess = () => {
    const W = Math.min(46, 324 / N - 4),
      x0 = 180 - (N * (W + 4) - 4) / 2;
    $('#bsc').innerHTML = boSvg(
      `${flR(0, 0, 360, 318, 0, '#cbd8e4')}<g transform="translate(10,8)">${rfMaison(D, i => !off.has(ord.indexOf(i)))}</g>${flR(8, 216, 344, 96, 10, '#fbfcfe', 'stroke="#b7c0d0" stroke-width="2"')}${flR(12, 238, 336, 12, 0, 'url(#gMe)')}${ord
        .map((c, k) => {
          const x = x0 + k * (W + 4),
            o = off.has(k);
          return `<g data-k="${k}" role="button" tabindex="0" aria-label="Disjoncteur ${k + 1}">${flR(x - 2, 218, W + 4, 92, 4, 'transparent')}${flR(x, 222, W, 50, 4, 'url(#gGr)', `stroke="${sel === k ? '#f2b705' : '#aeb0ae'}" stroke-width="${sel === k ? 3 : 1}"`)}${flR(x + W / 2 - 9, 229, 18, 34, 3, 'url(#gDk)')}${flR(x + W / 2 - 7.5, o ? 246 : 231, 15, 15, 2, o ? '#c62828' : 'url(#gLv)')}${flR(x, 276, W, 30, 3, nom[k] != null ? '#fff' : '#ffe9a8', 'stroke="#d8c48a"')}${nom[k] != null ? flTx(x + W / 2, 287, D.ci[nom[k]].n, Math.max(8, Math.round(W / 4.9)), Math.min(8.6, (W - 3) / (Math.max(...D.ci[nom[k]].n.split(' ').map(z => z.length)) * 0.5))) : flT(x + W / 2, 296, '?', 15, { c: '#8a6414' })}</g>`;
        })
        .join('')}`,
      360,
      318
    );
    $$('[data-k]').forEach(g => (g.onclick = () => bascule(+g.dataset.k)));
    const reste = D.ci.map((_, i) => i).filter(i => !nom.includes(i)),
      fini = !reste.length;
    boPa(
      fini
        ? `<div class="bo-fb ok"><b>Tout a un nom.</b><p>${man} manœuvre${man > 1 ? 's' : ''}, ${err ? `${err} étiquette${err > 1 ? 's' : ''} reprise${err > 1 ? 's' : ''}` : 'aucune étiquette à reprendre'}. Tu remontes tout, et tu écris la liste dans la porte.</p></div><button class="btn y bo-go" id="bgo">Continuer</button>`
        : `<div class="bo-fb ${cls}"><p>${boTx(dit)}</p></div>${
            sel != null && off.has(sel) && off.size === 1
              ? `<h2 class="bo-q">C’est quel circuit ?</h2><div class="bo-r serre">${reste.map(i => `<button data-n="${i}">${esc(D.ci[i].n)}</button>`).join('')}</div>`
              : off.size > 1
                ? '<button class="btn" id="rem">Tout remonter</button>'
                : '<p class="bo-cons">Touche un disjoncteur.</p>'
          }`
    );
    $$('[data-n]').forEach(b => (b.onclick = () => nomme(+b.dataset.n)));
    if ($('#rem'))
      $('#rem').onclick = () => {
        man += off.size;
        off.clear();
        sel = null;
        cls = '';
        dit = 'Tout est rallumé. Un seul circuit à la fois.';
        fxSound('tick');
        dess();
      };
    if ($('#bgo'))
      $('#bgo').onclick = () =>
        fin({ n: Math.max(0.2, 1 - err * 0.17 - Math.max(0, man - N * 2 - 2) * 0.03) });
  };
  const bascule = k => {
    man++;
    fxSound('tick');
    if (off.has(k)) {
      off.delete(k);
      sel = null;
      dit = off.size ? 'Il en reste un de coupé.' : 'Remonté : tout est allumé.';
      cls = '';
      return dess();
    }
    off.add(k);
    sel = k;
    cls = '';
    if (off.size > 1) {
      dit = '*Deux circuits coupés à la fois* : tu ne sais plus lequel éteint quoi. Remonte le premier.';
      cls = 'ko';
    } else if (nom[k] != null) dit = `Celui-là a déjà son nom : ${D.ci[nom[k]].n.toLowerCase()}.`;
    else
      dit = D.ci[ord[k]].nuit
        ? 'Rien ne s’éteint… Quel appareil ne travaille pas à cette heure-ci ?'
        : 'Regarde le plan : qu’est-ce qui vient de s’éteindre ?';
    dess();
  };
  const nomme = i => {
    const k = sel,
      c = D.ci[ord[k]];
    if (i !== ord[k]) {
      err++;
      fxSound('ko');
      fxBuzz(30);
      dit = c.nuit
        ? `« ${D.ci[i].n} » se verrait sur le plan. Ici, *rien ne s’est éteint*.`
        : `Pas « ${D.ci[i].n} » : regarde ce qui est barré sur le plan.`;
      cls = 'ko';
      prFaute('dep', {
        p: 'Repérage',
        q: `Repérer le circuit « ${c.n} »`,
        toi: D.ci[i].n,
        b: c.n,
        x: 'On coupe un seul circuit, on regarde ce qui s’éteint, on écrit tout de suite.'
      });
      return dess();
    }
    nom[k] = i;
    off.delete(k);
    sel = null;
    man++;
    bump(true, 4);
    fxSound('ok');
    dit = `*${c.n}.* ${c.nuit ? 'Il ne chauffe que la nuit : on l’a trouvé par élimination.' : c.su || 'Étiquette collée, disjoncteur remonté.'}`;
    cls = 'ok';
    dess();
  };
  dess();
}

// ---------- 3. le neutre de chaque phase ----------
function rfNeutres(D, J, fin) {
  const C = D.ci.filter(c => !c.nn).slice(0, 6),
    P = D.nt && D.nt.every(i => i < C.length) ? D.nt : null, // deux circuits, un seul neutre
    ntr = C.map((_, i) => (P && i === P[1] ? P[0] : i)),
    bleus = shuf([...new Set(ntr)]),
    lien = Array(C.length).fill(null); // phase → neutre trouvé
  let pont = null,
    essais = 0,
    ph = 0, // 0 on cherche, 1 question du neutre partagé, 2 les ponts à retirer
    ponts = 0,
    err = 0,
    bip = null,
    dit =
      'Général coupé et condamné, appareils débranchés, neutres décrochés de la barrette. *Touche une phase* : ton collègue pose un pont phase-neutre au bout de ce circuit.',
    cls = '';
  boCadre(J, { t: 'Le neutre de chaque phase', h: 300 });
  const X = (i, n) => 180 + (i - (n - 1) / 2) * Math.min(56, 336 / n),
    COL = ['#c2352b', '#b8860b', '#1f7a43', '#5e35b1', '#c2561b', '#0277bd'];
  const dess = () => {
    const nP = C.length,
      nN = bleus.length;
    $('#bsc').innerHTML = boSvg(
      `${flR(0, 0, 360, 300, 0, '#cbd8e4')}${flR(8, 8, 344, 60, 10, '#fff8e4', 'stroke="#d8c48a" stroke-width="2"')}${flT(180, 26, pont == null ? 'Dans la maison' : `Au bout du circuit « ${C[pont].n} »`, 12.5)}${pont == null ? flT(180, 50, 'aucun pont posé', 12, { c: '#7c869a' }) : `${flC(140, 48, 8, '#8b4513')}${flC(220, 48, 8, FLC.N)}${flL('M148 48H212', '#d98849', 6)}${flT(180, 43, 'pont', 11, { c: '#8a4a10' })}`}${C.map(
        (c, i) => {
          const x = X(i, nP),
            f = lien[i] != null;
          return `<g data-p="${i}" role="button" tabindex="0" aria-label="Phase ${esc(c.n)}">${flR(x - 25, 76, 50, 100, 8, pont === i ? '#fff3c4' : 'transparent')}${flFil(`M${x} 74V152`, '#8b4513', 10)}${flL(`M${x} 152V166`, '#d98849', 6)}${flR(x - 26, 80, 52, 40, 5, f ? '#e2f4e6' : '#fff', `stroke="${f ? '#1f7a43' : '#b7c0d0'}" stroke-width="1.6"`)}${flTx(x, 92, c.n, 9, 9)}</g>`;
        }
      ).join('')}${lien
        .map((q, i) =>
          q == null
            ? ''
            : flL(
                `M${X(i, nP)} 168Q${X(i, nP)} 192 ${X(bleus.indexOf(q), nN)} 212`,
                COL[i],
                3.4,
                'stroke-dasharray="1 7"'
              )
        )
        .join('')}${bleus
        .map((q, i) => {
          const x = X(i, nN);
          return `<g data-b="${i}" role="button" tabindex="0" aria-label="Neutre ${i + 1}">${flR(x - 25, 204, 50, 94, 8, bip === i ? '#d8f7d0' : 'transparent')}${flFil(`M${x} 304V228`, FLC.N, 10)}${flL(`M${x} 228V214`, '#d98849', 6)}${flC(x, 262, 12, '#fff', 'stroke="#1e88e5" stroke-width="2"')}${flT(x, 266.5, i + 1, 13)}</g>`;
        })
        .join(
          ''
        )}${bip != null ? `${flR(136, 178, 88, 26, 13, '#1f9d55')}${flT(180, 196, 'BIP', 15, { c: '#fff' })}` : ''}`,
      360,
      300
    );
    $$('[data-p]').forEach(g => (g.onclick = () => ph === 0 && pose(+g.dataset.p)));
    $$('[data-b]').forEach(g => (g.onclick = () => ph === 0 && sonne(+g.dataset.b)));
    const n = lien.filter(q => q != null).length;
    boPa(
      ph === 1
        ? `<h2 class="bo-q">${esc(C[P[0]].n)} et ${esc(C[P[1]].n.toLowerCase())} : le même neutre. Que fais-tu ?</h2><div class="bo-r">${D.nqO.map(([t, i]) => `<button data-q="${i}">${esc(t)}</button>`).join('')}</div><div id="bfb"></div>`
        : ph === 2
          ? `<div class="bo-fb ok"><p>Chaque phase a son neutre. Tu les attaches par paire, et tu notes le nom dessus.</p></div><h2 class="bo-q">Et maintenant ?</h2><div class="bo-r">${D.fiO.map(([t, i]) => `<button data-f="${i}">${esc(t)}</button>`).join('')}</div><div id="bfb"></div>`
          : `<div class="bo-fb ${cls}"><p>${boTx(dit)}</p></div><div class="bo-met"><span><b>${n}</b> sur ${C.length} trouvés</span><span><b>${essais}</b> essai${essais > 1 ? 's' : ''}</span></div>`
    );
    $$('[data-q]').forEach(b => (b.onclick = () => partage(+b.dataset.q, b)));
    $$('[data-f]').forEach(b => (b.onclick = () => remise(+b.dataset.f, b)));
  };
  const pose = i => {
    if (lien[i] != null) return;
    pont = i;
    ponts++;
    bip = null;
    fxSound('tick');
    dit = `Pont posé sur « ${C[i].n} ». Une pointe sur cette phase : *touche les fils bleus* jusqu’au bip.`;
    cls = '';
    dess();
  };
  const sonne = b => {
    if (pont == null) {
      dit = 'Sans pont au bout, rien ne peut sonner. *Touche d’abord une phase.*';
      cls = 'ko';
      return dess();
    }
    const deja = lien.includes(bleus[b]);
    essais++;
    if (ntr[pont] === bleus[b]) {
      bip = b;
      lien[pont] = bleus[b];
      fxSound('ring');
      fxBuzz(30);
      bump(true, 4);
      dit = deja
        ? `*Bip* sur un bleu déjà attribué ! « ${C[pont].n} » partage son neutre avec un autre circuit.`
        : `*Bip.* Le neutre ${b + 1} revient bien de « ${C[pont].n} ».`;
      cls = 'ok';
      pont = null;
      const r = lien.findIndex(q => q == null);
      // le dernier se déduit… sauf quand un neutre peut être partagé
      if (r < 0) return fini();
      return dess();
    }
    bip = null;
    fxSound('tick');
    dit = deja
      ? 'Silence. Celui-là est déjà attribué, mais tu as bien fait de vérifier : un neutre peut servir deux fois.'
      : 'Silence : ce n’est pas lui. Le suivant.';
    cls = '';
    dess();
  };
  const fini = () => {
    D.nqO = P ? shuf(D.nq.r.map((t, i) => [t, i])) : null;
    D.fiO = shuf([
      ['Retirer le pont, puis vérifier que plus aucune phase ne sonne avec son neutre', 0],
      ['Remettre le courant pour voir si tout s’allume', 1],
      ['Rebrancher tous les bleus sur la barrette', 2]
    ]);
    dess();
    setTimeout(() => {
      if (!$('#bsc')) return;
      ph = P ? 1 : 2;
      dess();
    }, 1500);
  };
  const juge = (sel, i, b, bon, x, suite) => {
    $$(`[data-${sel}]`).forEach(z => {
      z.disabled = true;
      z.classList.toggle('ok', z.dataset[sel] === '0');
    });
    if (i) {
      err++;
      b.classList.add('ko');
    }
    bump(!i, i ? 1 : 6);
    fxSound(i ? 'ko' : 'ok');
    $('#bfb').innerHTML =
      `<div class="bo-fb ${i ? 'ko' : 'ok'}"><b>${i ? 'Non.' : bon}</b><p>${esc(x)}</p></div><button class="btn y bo-go" id="bgo">Continuer</button>`;
    $('#bgo').onclick = suite;
    $('#bgo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const partage = (i, b) =>
    juge('q', i, b, 'C’est la bonne solution.', D.nq.x, () => {
      ph = 2;
      dess();
    });
  const remise = (i, b) =>
    juge(
      'f',
      i,
      b,
      'Exactement.',
      i === 1
        ? 'Le dernier pont est encore en place : phase et neutre se touchent. À la remise du courant, c’est un court-circuit franc.'
        : i === 2
          ? 'Tout remettre sur la barrette, c’est perdre le travail d’une heure. Chaque neutre reste attaché à sa phase.'
          : 'Un pont oublié est un court-circuit à la remise sous tension. On les compte en les posant, on les recompte en les retirant.',
      () => {
        const mini = C.length + Math.floor((bleus.length * (bleus.length - 1)) / 3);
        fin({ n: Math.max(0.3, 1 - err * 0.25 - Math.max(0, essais - mini * 1.6) * 0.03) });
      }
    );
  dess();
}

// ---------- 4. fil par fil ----------
function rfDecide(D, J, fin) {
  const L = shuf(D.ci);
  let i = 0,
    ok = 0;
  const pas = () => {
    if (i >= L.length) return fin({ n: ok / L.length });
    const c = L[i],
      O = [
        ...['2', '16', '20', '32'].map(k => [k, `${k} A`]),
        ['S', 'Séparer en deux circuits'],
        ['R', 'Refaire la ligne']
      ];
    boCadre(J, {
      t: `Fil par fil, ${i + 1} sur ${L.length}`,
      h: 218,
      sc: boSvg(
        c.f
          ? boArt(['tissu', {}], J.F)
          : `${flR(0, 0, 360, 300, 0, '#cbd8e4')}${flR(24, 30, 312, 214, 14, '#fbfcfe', 'stroke="#b7c0d0" stroke-width="2"')}${flPic(c.u[0][1], 74, 78, 3.4)}${flT(126, 70, c.n.length > 22 ? c.n.slice(0, 21) + '…' : c.n, 17, { a: 'start' })}${flT(126, 94, c.nb, 14, { a: 'start', c: '#4b5a78' })}${flL('M44 124H316', '#d5dce8', 2)}${flFil('M44 164H150', '#8b4513', Math.max(8, c.s * 3.4))}${flL('M150 164H176', '#d98849', Math.max(5, c.s * 1.9))}${flT(196, 160, fr(c.s) + ' mm²', 22, { a: 'start' })}${flT(196, 182, 'mesuré au tableau', 11.5, { a: 'start', c: '#4b5a78' })}${flT(44, 226, 'Aujourd’hui : ' + c.a, 14, { a: 'start', c: '#8a4a10' })}`,
        360,
        262,
        'preserveAspectRatio="xMidYMid slice"'
      )
    });
    boPa(
      `<h2 class="bo-q">${esc(c.n)}</h2><p class="bo-cons">${esc(c.nb)}, ${c.f ? 'fils gainés de tissu' : `fils de ${fr(c.s)} mm²`}, protégés par un ${esc(c.a.replace(/^3 /, 'jeu de 3 '))}. Que mets-tu au nouveau tableau ?</p><div class="rf-c">${O.map(([k, t]) => `<button data-c="${k}" class="${k.length === 1 && isNaN(k) ? 'l' : ''}">${t}</button>`).join('')}</div><div id="bfb"></div>`
    );
    $$('[data-c]').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.c,
            juste = k === c.ok;
          if (juste) ok++;
          $$('[data-c]').forEach(z => {
            z.disabled = true;
            z.classList.toggle('ok', z.dataset.c === c.ok);
          });
          if (!juste) {
            b.classList.add('ko');
            prFaute('norme', {
              p: 'Refonte de tableau',
              q: `${c.n} : ${c.nb}, ${fr(c.s)} mm²`,
              toi: O.find(q => q[0] === k)[1],
              b: O.find(q => q[0] === c.ok)[1],
              x: c.x
            });
          }
          prNote('norme', juste ? 1 : 0, 0.4);
          bump(juste, juste ? 6 : 1);
          fxSound(juste ? 'ok' : 'ko');
          $('#bfb').innerHTML =
            `<div class="bo-fb ${juste ? 'ok' : 'ko'}"><b>${juste ? 'Oui.' : `Il fallait : ${O.find(q => q[0] === c.ok)[1].toLowerCase()}.`}</b><p>${esc(c.x)}</p></div><button class="btn y bo-go" id="bgo">${i + 1 < L.length ? 'Circuit suivant' : 'Continuer'}</button>`;
          $('#bgo').onclick = () => (i++, pas());
          $('#bgo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        })
    );
  };
  pas();
}

// ---------- 5 à 7 ----------
/** Le logement du dossier, au format de l'atelier tableau. */
function rfB(D) {
  const B = {
    kind: 'T3',
    maison: false,
    nCh: 2,
    sej: 26,
    cui: 8,
    heat: false,
    ce: false,
    lv: false,
    sl: false,
    congel: false,
    ve: false,
    volets: false,
    ext: false,
    kva: 9,
    ...D.B
  };
  B.agcp = B.kva * 5;
  B.lab = `${B.maison ? 'Maison' : 'Appartement'} ${B.kind}`;
  B.convW = B.heat ? B.nCh * 1000 + (B.sej > 30 ? 3000 : 2000) + 750 : 0;
  return B;
}
function rfCompose(D, J, fin) {
  boCadre(J, {
    t: 'Le nouveau tableau',
    h: 236,
    sc: boSvg(boArt(['disj', { c: 'C20' }], J.F), 360, 300, 'preserveAspectRatio="xMidYMin slice"')
  });
  boPa(
    `<h2 class="bo-q">Monte le nouveau tableau</h2><p class="bo-cons">Pose les différentiels et les disjoncteurs, alimente, raccorde les départs, puis fais valider. Les circuits sont ceux d’aujourd’hui, plus ceux que la norme ajoute.</p><button class="btn y bo-go" id="bgo">C’est parti</button>`
  );
  $('#bgo').onclick = () =>
    boAtelier(J, rev => tabBuild(rfB(D), rev), fin, {
      t: 'Le nouveau tableau',
      non: 'Le tableau n’est pas encore validé.'
    });
}
/** Les quatre contrôles d'un tableau remis à neuf (69d). */
function rfEssais(D, J, fin) {
  J.ctl = [boQT.terreP(), boQT.isol(), boQT.terre('la prise la plus éloignée'), boQT.dif()];
  J.def = Math.random() < 0.6 ? [pick(J.ctl).k] : [];
  boControle(J, fin);
}
const RF_F = {
  releve: rfReleve,
  repere: rfRepere,
  neutres: rfNeutres,
  decide: rfDecide,
  compose: rfCompose,
  bascule: (D, J, fin) => joPlace('bascule', J, fin, D.tri ? 9 : 7),
  essais: rfEssais
};

/** Une seule étape, pour s'entraîner. */
function rfSeul(id, ph, back) {
  const D = { ...rfGet(id) },
    J = rfJ(D, back);
  if (!S.bo) BO_TMP = PA_ARDOISE();
  bacDefsOn();
  paCarnet();
  RF_F[ph](D, J, r => {
    app.innerHTML = `<div class="wrap pa-b"><h2>${r.n >= 0.9 ? 'Rien à redire' : r.n >= 0.6 ? 'C’est du bon travail' : 'À refaire, plus calmement'}</h2><div class="dx-st">${starsH(paEt(r.n))}</div><p><b>${esc(RF_PN[ph][0])}</b>, chez ${esc(D.cl)}</p>${paFautes()}<div class="acts"><button class="btn" id="re">Refaire</button><button class="btn y pa-nx" id="fi">Terminé</button></div></div>`;
    scrollTo(0, 0);
    if (r.n >= 0.9) fxConfetti($('.dx-st'), 40);
    fxSound(r.n >= 0.6 ? 'win' : 'tick');
    $('#re').onclick = () => go(() => rfSeul(id, ph, back));
    $('#fi').onclick = () => go(back);
    paNote(r.n);
  });
}
/** Le dossier entier, repris là où on l'a laissé. */
function rfDossier(id, back) {
  const D = { ...rfGet(id) },
    s = rfS(),
    E = s.en && s.en.id === D.id ? s.en : { id: D.id, ip: 0, nt: [] },
    L = RF_PH.map(p => p[0]),
    J = rfJ(D, () => {
      if (E.ip) s.en = E;
      save();
      if (PA) PA.verrou = false;
      go(back);
    });
  J.np = L.length;
  if (!S.bo) BO_TMP = PA_ARDOISE();
  if (PA) PA.verrou = true;
  bacDefsOn();
  paCarnet();
  const etape = () => {
    if (E.ip >= L.length) return bilan();
    J.ip = E.ip;
    RF_F[L[E.ip]](D, J, r => {
      E.nt.push([L[E.ip], rd(r.n, 2)]);
      E.ip++;
      s.en = E;
      save();
      go(E.ip >= L.length ? bilan : pause);
    });
  };
  const liste = () =>
    `<ol class="rf-l">${RF_PH.map(([k, n], i) => `<li class="${i < E.ip ? 'ok' : i === E.ip ? 'on' : ''}"><b>${n}</b>${E.nt[i] ? starsH(paEt(E.nt[i][1])) : `<small>${RF_PN[k][1]}</small>`}</li>`).join('')}</ol>`;
  const pause = () => {
    app.innerHTML = `<div class="wrap pa-b"><button class="back" id="bk">${ic('back')} M’arrêter là</button><h2>${E.ip ? 'Étape suivante' : esc(D.t)}</h2>${E.ip ? '' : `<div class="xe-cl">${flPnj(pnjSvg(D.cl, 0), 0, 0, 160, 0)}<p><b>${esc(D.cl)}</b>${esc(D.h)}<small>Installation de ${D.an}</small></p></div>`}${liste()}<button class="btn y rn-go" id="go">${E.ip ? RF_PN[L[E.ip]][0] : 'Commencer le relevé'}</button></div>`;
    scrollTo(0, 0);
    $('#bk').onclick = J.quit;
    $('#go').onclick = () => go(etape);
  };
  const bilan = () => {
    const n = E.nt.reduce((a, q) => a + q[1], 0) / E.nt.length,
      note = Math.round(n * 40) / 2;
    s.best[D.id] = Math.max(s.best[D.id] || 0, note);
    s.en = null;
    save();
    app.innerHTML = `<div class="wrap pa-b"><h2>${n >= 0.9 ? 'Un tableau qu’on montre aux apprentis' : n >= 0.7 ? 'Refonte réussie' : n >= 0.5 ? 'Ça fonctionne, avec des reprises' : 'Ce tableau mérite une deuxième visite'}</h2><p class="pa-b-n"><b>${fr(note)}</b> sur 20</p><div class="rf-aa"><figure>${boSvg(rfVieux({ ...D, rel: [] }, [], -1), 360, 250)}<figcaption>${D.an}</figcaption></figure><figure>${boSvg(rfNeuf(D), 360, 250)}<figcaption>Aujourd’hui</figcaption></figure></div>${liste()}${paFautes(6)}<div class="acts"><button class="btn y pa-nx" id="fi">Terminé</button></div></div>`;
    scrollTo(0, 0);
    if (n >= 0.7) fxConfetti($('.pa-b-n'), 70);
    fxSound(n >= 0.6 ? 'win' : 'tick');
    $('#fi').onclick = () => go(back);
    paNote(n, true);
  };
  pause();
}
/** Le tableau refait : rangées propres, étiquettes, schéma dans la porte. */
function rfNeuf(D) {
  const L = [...D.ci.flatMap(c => (c.ok === 'S' ? [c, c] : [c]))],
    n = Math.ceil(L.length / 2),
    R2 = [L.slice(0, n), L.slice(n)];
  return `${flR(0, 0, 360, 250, 0, '#e9dfca')}${flR(24, 10, 312, 230, 12, '#fff', 'stroke="#b7c0d0" stroke-width="3"')}${R2.map(
    (r, j) => {
      const y = 26 + j * 106,
        w = Math.min(34, 220 / Math.max(1, r.length) - 3);
      return `${flR(34, y + 26, 292, 14, 0, 'url(#gMe)')}${flR(38, y, 54, 66, 4, 'url(#gGr)', 'stroke="#aeb0ae"')}${flT(65, y + 16, '30 mA', 10.5)}${flR(56, y + 26, 18, 26, 3, '#1f9d55')}${r.map((c, i) => `${flR(98 + i * (w + 3), y, w, 66, 4, 'url(#gGr)', 'stroke="#aeb0ae"')}${flT(98 + i * (w + 3) + w / 2, y + 16, 'C' + (isNaN(c.ok) ? (c.ok === 'R' && c.s === 2.5 && /Plaque/.test(c.n) ? 32 : 20) : c.ok), 9.5)}${flR(98 + i * (w + 3) + w / 2 - 6, y + 24, 12, 28, 2, 'url(#gDk)')}${flR(98 + i * (w + 3) + w / 2 - 5, y + 25, 10, 13, 2, 'url(#gLv)')}${flR(98 + i * (w + 3), y + 70, w, 20, 2, '#fff', 'stroke="#c4ccda"')}${flPic(c.u[0][1], 98 + i * (w + 3) + w / 2, y + 80, 0.95)}`).join('')}`;
    }
  ).join('')}`;
}

// ---------- la page de l'atelier ----------
function rfHome(back = home) {
  const s = rfS(),
    me = () => rfHome(back);
  bacDefsOn();
  app.innerHTML = `<div class="wrap pa-at" style="--c:#0f766e;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button><header class="ht"><h1>Refonte de tableaux</h1><p>Sept vieux tableaux à relever, repérer, démonter et refaire. Un dossier prend une demi-heure, et tu peux t’arrêter entre deux étapes.</p></header>
 ${s.en ? `<button class="btn y rn-go" id="rep">${ic('play')} Reprendre : ${esc(rfGet(s.en.id).t)}</button>` : ''}
 <div class="rf-d">${RF.map(d => `<button data-d="${d.id}">${boSvg(rfVieux({ ...d, rel: [] }, [], -1), 360, 250)}<b>${esc(d.t)}</b><small>${d.an}, ${d.ci.length} circuits${d.tri ? ', triphasé' : ''}</small>${s.best[d.id] ? `<em>${fr(s.best[d.id])}/20</em>` : ''}</button>`).join('')}</div>
 <h2 class="sec">S’entraîner sur une étape</h2><div class="pa-ex">${['releve', 'repere', 'neutres', 'decide', 'bascule'].map(k => `<button data-p="${k}"><b>${RF_PN[k][0]}</b><small>${RF_PN[k][1]}</small></button>`).join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  if ($('#rep')) $('#rep').onclick = () => go(() => rfDossier(s.en.id, me));
  $$('[data-d]').forEach(b => (b.onclick = () => go(() => rfDossier(b.dataset.d, me))));
  $$('[data-p]').forEach(b => (b.onclick = () => go(() => rfSeul('alea', b.dataset.p, me))));
}
