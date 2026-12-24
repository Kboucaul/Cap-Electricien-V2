/**
 * Ma boîte : ce qui fait vivre la partie entre deux missions
 *
 * BO_EV : la semaine en ville (météo, fête, prix). BO_TAL : les talents, avec un vrai effet, à choisir quand une compétence monte.
 * BO_AME : ce qu'on ajoute au dépôt. BO_TRO : les trophées. boDelegue : envoyer un salarié. viConseil : ce qui se dit en route.
 */

// ---------- la semaine en ville ----------
const BO_EV = {
  orage: {
    t: 'Orages sur la ville',
    x: 'La foudre est tombée près du poste. Les demandes arrivent, et un client pressé paie la soirée.',
    c: 'Un parafoudre protège mieux quand il est posé au plus près de l’arrivée, avec des fils courts et une bonne terre.',
    w: 'pluie',
    sa: ['ete', 'printemps'],
    n: 2,
    pa: ['fuite_ext', 'id_hs', 'reseau', 'cumul', 'open_L']
  },
  froid: {
    t: 'Moins dix cette nuit',
    x: 'Tous les radiateurs tournent. Des disjoncteurs de branchement tombent, et les ballons d’eau chaude souffrent.',
    c: 'Quand le disjoncteur général tombe le soir, regarde d’abord la puissance souscrite et ce qui tourne en même temps.',
    w: 'neige',
    sa: ['hiver'],
    n: 2,
    pa: ['linky', 'surch', 'ceres', 'cethermo', 'cehc']
  },
  canicule: {
    t: 'Canicule',
    x: 'Climatiseurs et ventilateurs partout, sur des multiprises. Les prises chauffent.',
    c: 'Une prise tiède, c’est un contact mal serré. On coupe, on ouvre, on resserre. On ne change pas le disjoncteur.',
    w: 'soleil',
    sa: ['ete'],
    n: 2,
    pa: ['borne', 'surch', 'cc_app', 'disj_faible']
  },
  vent: {
    t: 'Coup de vent',
    x: 'Des branches sur les lignes. Certains quartiers n’ont plus de courant du tout.',
    c: 'Un câble tombé au sol, on n’approche pas et on ne touche à rien. On prévient Enedis, et les secours s’il y a danger.',
    w: 'vent',
    sa: ['automne', 'hiver'],
    n: 1,
    pa: ['reseau', 'fuite_ext']
  },
  fete: {
    t: 'La fête de la ville',
    x: 'Tout le monde est dehors, et tout le monde te parle de ses travaux. Deux demandes de plus.',
    c: 'Une guirlande de rue se branche sur un circuit protégé en 30 mA, avec du matériel prévu pour la pluie.',
    sa: ['printemps', 'ete'],
    n: 0,
    ch: 2
  },
  promo: {
    t: 'Portes ouvertes au comptoir',
    x: 'Le grossiste brade ses fins de série : matériel de chantier à moins 15 % cette semaine.',
    c: 'On achète ce qu’on posera, pas ce qui est en promotion. Une étagère pleine, c’est de l’argent qui dort.',
    px: 0.85,
    d: 1
  },
  cher: {
    t: 'Le cuivre flambe',
    x: 'Les câbles prennent 12 % cette semaine. Les devis déjà signés, eux, ne bougent plus.',
    c: 'La durée de validité d’un devis sert à ça : écris-la, un mois par exemple.',
    px: 1.12,
    d: 1
  },
  calme: {
    t: 'Semaine calme',
    x: 'Pas de tempête, pas de fête. Le bon moment pour se former, ou pour ranger le camion.',
    c: 'Les semaines creuses servent à rappeler les anciens clients. Un sur trois a une prise qui l’agace.'
  }
};
function boEvSem() {
  const s = boS(),
    sa = boSaison(),
    L = Object.keys(BO_EV).filter(
      k => (!BO_EV[k].sa || BO_EV[k].sa.includes(sa)) && (!BO_EV[k].d || s.ch) && k !== (s.ev || {}).k
    ),
    k = pick([...L, ...L.filter(z => BO_EV[z].w), 'calme']),
    e = BO_EV[k];
  s.ev = { k, s: boSem(), vu: 0 };
  if (e.n) {
    const P = shuf(e.pa.filter(p => boPannes().includes(p) && !s.ap.some(a => a.p === p)));
    P.slice(0, e.n).forEach(p => {
      const cl = pick(boClis.filter(c => !s.ap.some(a => a.cl === c) && !s.ct.some(z => z.cl === c)));
      s.ap.unshift({
        id: s.id++,
        k: 'dep',
        cl,
        p,
        lim: s.t + ri(4, 9),
        nu: s.ch && Math.random() < 0.5 ? 1 : 0
      });
    });
  }
  if (e.ch) boPlus();
}
const boGazette = () => {
  const s = boS(),
    e = s.ev && BO_EV[s.ev.k];
  return e
    ? `<details class="vi-ga"${s.ev.vu ? '' : ' open'}><summary><small>La gazette, semaine ${(boSem() % 4) + 1}</small><b>${e.t}</b></summary><p>${boTx(e.x)}</p><p class="c"><b>Le conseil.</b> ${boTx(e.c)}</p></details>`
    : '';
};
/** Prix d'achat du matériel : la semaine, les talents. */
const boPrix = v => {
  const s = boS(),
    e = s.ev && BO_EV[s.ev.k];
  return v * ((e && e.px) || 1) * (boT('chute') ? 0.94 : 1) * (boT('remise') ? 0.92 : 1);
};

// ---------- talents ----------
const BO_TAL = [
  ['flair', 'dep', 'Flair', 'En dépannage, quatre pannes impossibles sont déjà barrées dans ton carnet.'],
  ['stock', 'dep', 'Camion bien garni', 'Les pièces d’un dépannage te coûtent moitié prix.'],
  ['nuit', 'dep', 'Numéro d’urgence', 'Trois fois plus d’appels en soirée, payés moitié plus.'],
  ['rapide', 'cab', 'Coup de main', 'Une demi-journée gagnée sur le câblage des chantiers.'],
  ['propre', 'cab', 'Travail propre', 'Chaque chantier reçoit deux dixièmes d’étoile de plus.'],
  ['chute', 'cab', 'Rien ne se perd', 'Tu réutilises les chutes : matériel de chantier à moins 6 %.'],
  ['reper', 'tab', 'Repérage soigné', 'Tu repères une étiquette de tableau qui ment avant de commencer.'],
  ['modele', 'tab', 'Tableau préparé', 'Une demi-journée gagnée quand un chantier touche au tableau.'],
  ['visite', 'tab', 'Œil d’expert', 'Tes contrôles de tableau sont payés une heure de plus.'],
  ['oeil', 'ctl', 'Rien ne m’échappe', 'Avant les contrôles, tu sais combien de défauts se cachent.'],
  [
    'dossier',
    'ctl',
    'Mesures écrites',
    'Un retour en garantie ne te coûte plus rien, et le client comprend.'
  ],
  ['pedago', 'ctl', 'Démonstration', 'Le client voit tes essais : un dixième d’étoile de plus partout.'],
  ['ecoute', 'cli', 'Bonne oreille', 'Une question de plus pendant chaque visite.'],
  ['nego', 'cli', 'Parler prix', 'Un client qui négocie accepte bien plus souvent ton prix.'],
  ['bouche', 'cli', 'Bouche-à-oreille', 'Toujours une demande de plus sur la carte.'],
  ['remise', 'ges', 'Compte pro', 'Le grossiste te fait 8 % sur le matériel de chantier.'],
  ['delai', 'ges', 'Relance polie', 'Les clients professionnels paient deux fois plus vite.'],
  ['assure', 'ges', 'Bons contrats', 'Assurances et véhicules coûtent 15 % de moins.']
];
const boT = k => (boS().tal || []).includes(k);
/** Talents encore à choisir, par compétence. */
const boTalPts = k =>
  Math.max(0, Math.min(3, boCp(k).n - 1) - BO_TAL.filter(t => t[1] === k && boT(t[0])).length);
const boTalN = () => BO_CP.reduce((a, [k]) => a + boTalPts(k), 0);
/** L'écran des talents. */
function boTalents(fin) {
  const s = boS();
  app.innerHTML = `<div class="bo-at"><header class="bo-h"><button class="bo-x" id="bx" aria-label="Fermer">${ic('x')}</button><div><b>Tes talents</b><small>${boTalN() ? `${boTalN()} à choisir` : 'Une compétence qui monte en ouvre un nouveau'}</small></div></header><div class="bo-pa">${BO_CP.map(
    ([k, n, i]) => {
      const p = boTalPts(k);
      return `<section class="ta${p ? ' on' : ''}"><h3>${ic(i)}<span>${n}<small>niveau ${boCp(k).n}</small></span>${p ? `<em>${p} à choisir</em>` : ''}</h3>${BO_TAL.filter(
        t => t[1] === k
      )
        .map(
          t =>
            `<button data-t="${t[0]}" class="${boT(t[0]) ? 'ok' : ''}"${boT(t[0]) || !p ? ' disabled' : ''}><b>${t[2]}</b><span>${t[3]}</span>${boT(t[0]) ? ic('okc') : ''}</button>`
        )
        .join('')}</section>`;
    }
  ).join('')}</div></div>`;
  scrollTo(0, 0);
  $('#bx').onclick = fin;
  $$('[data-t]').forEach(
    b =>
      (b.onclick = () => {
        (s.tal || (s.tal = [])).push(b.dataset.t);
        save();
        fxSound('win');
        toast(`Talent : ${BO_TAL.find(t => t[0] === b.dataset.t)[2]}`);
        const y = scrollY;
        boTalents(fin);
        scrollTo(0, y);
      })
  );
}

// ---------- le dépôt s'aménage ----------
const BO_AME = {
  rayon: ['Rayonnages étiquetés', 380, 'Un oubli au chargement sur deux est évité.', 1, 'cards'],
  tri: [
    'Bacs de tri',
    240,
    'Le cuivre et les vieux appareils partent au recyclage : 45 € par mois.',
    1,
    'redo'
  ],
  neon: ['Enseigne lumineuse', 740, 'On te voit de la route : une demande de plus sur la carte.', 1, 'bolt'],
  show: ['Coin conseil', 1200, 'Les clients voient et touchent : ils acceptent mieux tes prix.', 1, 'user'],
  etabli: ['Établi d’essai', 560, 'L’équipe s’entraîne : elle progresse moitié plus vite.', 2, 'wrench'],
  cafe: ['Vrai coin repas', 290, 'Le moral de l’équipe s’use deux fois moins vite.', 2, 'heart'],
  pv: [
    'Panneaux sur le toit',
    4800,
    'Tu les poses toi-même : 95 € d’électricité en moins par mois.',
    2,
    'sun'
  ]
};
const boA = k => (boS().am || []).includes(k);
const boAmeHtml = () => {
  const s = boS();
  return `<h2 class="bo-h2">Aménager le dépôt</h2>${Object.entries(BO_AME)
    .filter(([, a]) => s.ch >= a[3])
    .map(([k, a]) => {
      const ok = boA(k),
        no = k === 'pv' && !s.hab.includes('pv');
      return `<button class="bo-pe${ok ? ' ok' : ''}" data-am="${k}"${ok || no ? ' disabled' : ''}><i>${ic(ok ? 'okc' : a[4])}</i><span><b>${a[0]}</b><small>${a[2]}</small><em>${ok ? 'en place' : no ? 'après la formation photovoltaïque' : boE(a[1]) + ' HT'}</em></span></button>`;
    })
    .join('')}`;
};
function boAmeClic() {
  const s = boS();
  $$('[data-am]').forEach(
    b =>
      (b.onclick = () => {
        const a = BO_AME[b.dataset.am];
        if (s.eur < a[1] * 1.2) return toast(`Il te faut ${boE(a[1] * 1.2)}`);
        boAchat(a[0], a[1]);
        (s.am || (s.am = [])).push(b.dataset.am);
        save();
        fxSound('win');
        boBureau('dep');
      })
  );
}

// ---------- livre d'or ----------
const BO_AVD = [
  [
    4.5,
    [
      'Il a cherché, il a mesuré, il a trouvé. Et il m’a montré où.',
      'Une demi-heure, tout remarche, et il a essuyé ses chaussures.',
      'Le premier qui m’explique au lieu de me faire peur.',
      'Prix annoncé, prix payé. Je garde son numéro.'
    ]
  ],
  [
    3.4,
    [
      'Sérieux. Un peu long, mais c’est réparé.',
      'Bien. J’aurais aimé qu’il m’explique plus.',
      'Rien à redire, la panne n’est pas revenue.'
    ]
  ],
  [0, ['Il a tâtonné. Beaucoup.', 'Réparé, mais je n’ai rien compris.', 'On va dire que ça marche.']]
];
const boAvisTx = n => pick(BO_AVD.find(a => n >= a[0])[1]);
/** Garde un avis dans le livre d'or, et se souvient du client. */
function boLivre(cl, n, x, ok, q) {
  const s = boS(),
    L = s.lo || (s.lo = []);
  L.unshift({ cl, n: rd(n, 1), x, q, t: s.t });
  L.length = Math.min(L.length, 40);
  if (viSouvenir(cl, ok, n)) {
    const v = viServis();
    toast(`${cl} rejoint tes clients : ${v} foyer${v > 1 ? 's' : ''} sur ${viTous()}`);
  }
}

// ---------- trophées ----------
const BO_TRO = [
  ['p1', 'Première panne', 'Réparer une panne', s => s.st.dep >= 1],
  ['p10', 'Dix de moins', 'Réparer dix pannes', s => s.st.dep >= 10],
  ['p50', 'Le docteur est là', 'Réparer cinquante pannes', s => s.st.dep >= 50],
  ['c1', 'Première réception', 'Terminer un chantier', s => s.st.ch >= 1],
  ['c10', 'Dix chantiers', 'Terminer dix chantiers', s => s.st.ch >= 10],
  ['c40', 'Bâtisseur', 'Terminer quarante chantiers', s => s.st.ch >= 40],
  ['t23', 'Touche-à-tout', 'Terminer douze sortes de chantiers', s => Object.keys(s.vuC || {}).length >= 12],
  ['e5', 'Cinq étoiles', 'Recevoir un avis de 4,8 ou plus', s => (s.lo || []).some(l => l.n >= 4.8)],
  [
    'e10',
    'Chouchou',
    'Dix avis d’affilée à 4 ou plus',
    s => (s.lo || []).length >= 10 && s.lo.slice(0, 10).every(l => l.n >= 4)
  ],
  ['v8', 'Une rue allumée', 'Avoir servi huit foyers', () => viServis() >= 8],
  ['v18', 'La moitié de la ville', 'Avoir servi quatorze foyers', () => viServis() >= 14],
  ['vt', 'Toute la ville', 'Avoir servi tous les foyers', () => viServis() >= viTous()],
  [
    'fid',
    'Client fidèle',
    'Revenir trois fois chez la même personne',
    s => Object.values(s.clt || {}).some(c => c.b >= 3)
  ],
  ['par', 'Parole d’artisan', 'Une parole à 80 ou plus', s => (s.par || 0) >= 80],
  ['ava', 'Après lui, moi', 'Réparer trois fois derrière Vasseur', s => (s.st.vs || 0) >= 3],
  ['sav', 'Le bon geste', 'Avoir arrêté Sofiane à temps', s => s.hf && s.hf.sauve],
  ['hab', 'Bien habillé', 'Obtenir quatre habilitations ou formations', s => s.hab.length >= 5],
  ['tal', 'Neuf talents', 'Choisir neuf talents', s => (s.tal || []).length >= 9],
  ['out', 'Caisse complète', 'Posséder tous les outils', s => s.out.length >= Object.keys(BO_OUT).length],
  ['ame', 'Beau dépôt', 'Installer cinq aménagements', s => (s.am || []).length >= 5],
  ['eq', 'Une vraie équipe', 'Être quatre à la même table', s => s.eq.length >= 3],
  ['dl', 'Confiance', 'Dix missions réussies par l’équipe', s => (s.st.dl || 0) >= 10],
  ['g', 'Gros chantier', 'Réussir un chantier de plus de 5 000 €', s => s.st.gros],
  ['ep', 'La nuit de l’orage', 'Réussir la première épreuve', s => (s.epo || {})[0]],
  ['ep4', 'La relève', 'Réussir les quatre épreuves', s => [0, 1, 2, 3].every(i => (s.epo || {})[i])],
  ['his', 'Une vraie histoire', 'Vivre quinze scènes', s => Object.keys(s.hv || {}).length >= 15]
];
/** Nouveaux trophées : renvoie leurs noms, une seule fois. */
function boTrophees() {
  const s = boS(),
    T = s.tro || (s.tro = {}),
    N = BO_TRO.filter(([k, , , f]) => !T[k] && f(s));
  N.forEach(([k]) => (T[k] = s.t || 1));
  if (N.length) {
    save();
    fxSound('win');
    toast(N.length > 1 ? `${N.length} trophées gagnés` : `Trophée : ${N[0][1]}`);
  }
  return N.length;
}
/** Ta parole : ce que tes choix ont construit. */
const boParTx = p =>
  p >= 80
    ? 'On te confie ses clés les yeux fermés.'
    : p >= 60
      ? 'On te croit sur parole.'
      : p >= 40
        ? 'On te croit, et on vérifie.'
        : p >= 20
          ? 'On te demande une preuve pour tout.'
          : 'On se méfie de toi.';
/** Le haut de l'onglet Profil : la ville, la parole, les talents, le livre d'or, les trophées. */
function boVieHtml() {
  const s = hiS(),
    T = s.tro || {},
    L = s.lo || [];
  return `<button class="bo-pe ta-b${boTalN() ? ' neuf' : ''}" id="bta"><i>${ic('star')}</i><span><b>Tes talents</b><small>${boTalN() ? `${boTalN()} talent${boTalN() > 1 ? 's' : ''} à choisir` : `${(s.tal || []).length} sur ${BO_TAL.length}. Une compétence qui monte en ouvre un`}</small></span></button>
 <div class="vi-pa"><b>Ta parole</b><span>${s.par} sur 100</span><i class="bo-bar"><u style="width:${s.par}%"></u></i><small>${boParTx(s.par)}</small></div>
 <h2 class="bo-h2">La ville te connaît <small>${viServis()} foyers sur ${viTous()}</small></h2><div class="vi-cl">${boClis
   .map(c => {
     const m = (s.clt || {})[c];
     return `<span class="${m && m.b ? 'ok' : ''}" title="${boAttr(c)}">${pnjSvg(c, m && m.b ? 2 : 1)}<small>${esc(c.replace(/^M(me|\.) /, ''))}</small></span>`;
   })
   .join('')}</div>
 ${
   L.length
     ? `<h2 class="bo-h2">Le livre d’or</h2>${L.slice(0, 3)
         .map(
           l =>
             `<blockquote class="vi-lo"><b>${'★'.repeat(Math.round(l.n))}<s>${'★'.repeat(5 - Math.round(l.n))}</s></b><p>« ${esc(l.x)} »</p><small>${esc(l.cl)}${l.q ? `, ${esc(l.q.toLowerCase())}` : ''}</small></blockquote>`
         )
         .join('')}`
     : ''
 }
 <details class="fold"><summary>Trophées <small>${Object.keys(T).length} sur ${BO_TRO.length}</small></summary><div class="vi-to">${BO_TRO.map(([k, n, x]) => `<div class="${T[k] ? 'ok' : ''}"><i>${ic('star')}</i><b>${n}</b><small>${x}</small></div>`).join('')}</div></details>
 <details class="fold"><summary>Revoir l’histoire <small>${Object.keys(s.hv).length} scène${Object.keys(s.hv).length > 1 ? 's' : ''}</small></summary>${
   HI.filter(h => s.hv[h.id])
     .map(
       h =>
         `<button class="bo-pe" data-hi="${h.id}"><i>${ic('book')}</i><span><b>${esc(h.t)}</b><small>${BO_CHAP[h.ch][0]}</small></span></button>`
     )
     .join('') || '<p class="bo-par">Les scènes vécues se rangent ici.</p>'
 }</details>`;
}
function boVieClic() {
  $('#bta').onclick = () => boTalents(() => boBureau('moi'));
  // revoir une scène ne change plus rien à la partie
  $$('[data-hi]').forEach(
    b =>
      (b.onclick = () => {
        const ph = JSON.stringify(S.bo),
          pr = JSON.stringify(S.prof || null);
        boScene(
          HI.find(h => h.id === b.dataset.hi),
          () => {
            S.bo = JSON.parse(ph);
            S.prof = JSON.parse(pr);
            save();
            boBureau('moi');
          },
          { libre: 1 }
        );
      })
  );
}

// ---------- envoyer quelqu'un ----------
const boPeut = (a, e) =>
  Math.max(
    0.2,
    Math.min(0.97, 0.42 + e.niv * 0.11 + e.mor / 700 - (a.k === 'ind' ? 0.15 : 0) - (a.vs ? 0.08 : 0))
  );
const boChance = (a, e) => {
  const p = boPeut(a, e);
  return p >= 0.82 ? 'à l’aise avec ça' : p >= 0.66 ? 'devrait y arriver' : 'risque de sécher';
};
function boDelegue(a, e) {
  const s = boS();
  s.ap = s.ap.filter(x => x !== a);
  e.oc = { cl: a.cl, a, t: s.t + (e.niv >= 3 ? 1 : 2) };
  save();
  fxSound('ok');
  toast(`${e.p} part chez ${a.cl}`);
  boBureau('jour');
}
/** Demi-journées pour une équipe : les heures prévues, selon le niveau du chef et le nombre de bras. */
const boDuree = (J, E) => {
  const niv = Math.max(...E.map(e => e.niv));
  return Math.max(1, Math.round(((J.h / 3.7) * (1.4 - niv * 0.09)) / (E.length > 1 ? 1.5 : 1)));
};
/** Confier un chantier signé à l'équipe. */
function boConfie(c, J, E) {
  const s = boS(),
    ch = E.reduce((a, e) => (e.niv > a.niv ? e : a)),
    d = boDuree(J, E);
  c.et = 'del';
  c.fin = s.t + d;
  c.q0 = s.t;
  c.eq = E.map(e => e.id);
  E.forEach(e => (e.oc = { cl: c.cl, ct: c.id, t: c.fin }));
  save();
  toast(`${E.map(e => e.p).join(' et ')} : retour prévu ${boDans(c.fin)}`);
  boBureau('jour');
}
/** À chaque demi-journée : qui a fini sa mission ? Renvoie les nouvelles. */
function boRetours() {
  const s = boS(),
    ev = [];
  for (const e of s.eq.filter(e => e.oc && !e.oc.ct && e.oc.t <= s.t)) {
    const a = e.oc.a,
      ok = Math.random() < boPeut(a, e);
    e.oc = null;
    boSavoir(e, ok ? 3 : 2);
    if (ok) {
      const ht = s.dp + s.th * (a.k === 'vis' ? 2.4 : 2.2) * (a.nu ? 1.5 : 1),
        n = Math.min(5, 3.4 + e.niv * 0.22 + Math.random() * 0.7);
      boVend(`${BO_AN[a.k]}, ${a.cl} (${e.p})`, ht, a.k === 'ind' ? 0.2 : 0.1);
      boAvis(n);
      boLivre(a.cl, n, boAvisTx(n), 1, BO_AN[a.k]);
      s.st.dl = (s.st.dl || 0) + 1;
      s.st.dep++;
      s.st.ok++;
      if (a.vs) s.st.vs = (s.st.vs || 0) + 1;
      e.mor = Math.min(100, e.mor + 3);
      ev.push({ k: 'eur', x: `${e.p} a réparé chez ${a.cl} : + ${boE(ht)}` });
    } else {
      e.mor = Math.max(5, e.mor - 4);
      s.ap.unshift({ ...a, lim: s.t + 5 });
      ev.push({ k: 'eur', x: `${e.p} n’a pas trouvé chez ${a.cl}. À toi de jouer.` });
    }
  }
  for (const c of s.ct.filter(c => c.et === 'del' && c.fin <= s.t)) {
    const J = boJ(c),
      T = BO_CH[c.ty],
      E = s.eq.filter(e => (c.eq || []).includes(e.id)),
      ch = E.reduce((a, e) => (e.niv > a.niv ? e : a), { niv: 1, p: 'L’équipe', mor: 50 }),
      q = Math.min(1, 0.42 + ch.niv * 0.1 + ch.mor / 600 + Math.random() * 0.12),
      n = Math.max(1, Math.min(5, 1.6 + q * 3.5)),
      tx = J.tva != null ? J.tva : J.a.pro && c.ty !== 'immeuble' ? 0.2 : J.a.neuf ? 0.2 : 0.1;
    s.ct = s.ct.filter(x => x !== c);
    s.st.ch++;
    s.st.ok++;
    s.st.dl = (s.st.dl || 0) + 1;
    boVend(`${T.n}, ${c.cl} (${ch.p})`, c.dv.ht * (1 - c.dv.ac), tx, J.a.pro ? (boT('delai') ? 20 : 40) : 0);
    boAvis(n);
    boLivre(c.cl, n, boAvisTx(n), 1, T.n);
    if (c.dv.ht >= 5000 && n >= 3.8) s.st.gros = 1;
    E.forEach(
      e => (
        (e.oc = null),
        boSavoir(e, (6 + T.d * 1.5) * (e.k === 'app' ? 0.35 : 0.55)),
        (e.mor = Math.min(100, e.mor + 5))
      )
    );
    boXp({ ges: 14 });
    ev.push({
      k: 'dit',
      o: {
        art: ['cli', { n: c.cl, h: n >= 3.6 ? 1 : 0 }],
        qui: c.cl,
        t:
          n >= 4
            ? '« Votre équipe a fait du beau travail. »'
            : '« C’est fini. Il a fallu leur rappeler deux ou trois choses. »',
        x: [
          `*${T.n}*, mené par ${ch.p}. ${boE(c.dv.ht)} hors taxes, dont ${boE(c.mat || 0)} de matériel. Avis : *${fr(rd(n, 1))} sur 5*.`
        ]
      }
    });
  }
  // ceux que Vasseur a « dépannés » te rappellent
  for (const v of (s.vsq || []).filter(v => v.t <= s.t))
    s.ap.unshift({ id: s.id++, k: 'dep', cl: v.cl, p: v.p, lim: s.t + ri(4, 8), vs: 1 });
  s.vsq = (s.vsq || []).filter(v => v.t > s.t);
  return ev;
}
/** Une demande a expiré : le client appelle quelqu'un d'autre. */
function boPerdu(a) {
  const s = boS();
  if (a.k !== 'dep' || a.vs || a.rv || (s.hf || {}).vfin || Math.random() > 0.4) return null;
  (s.vsq || (s.vsq = [])).push({ cl: a.cl, p: a.p, t: s.t + ri(3, 9) });
  return { k: 'eur', x: `${a.cl} a appelé Vasseur Dépann’` };
}

// ---------- ce qui se dit en route ----------
const VI_CON = [
  [
    'sofiane',
    'Un disjoncteur qui saute tout de suite, c’est un court-circuit. Au bout de dix minutes, c’est une surcharge. Demande toujours : tout de suite, ou après ?'
  ],
  [
    'sofiane',
    'Quand un différentiel tombe, débranche tout, réarme, puis rebranche un appareil à la fois. Le coupable se dénonce tout seul.'
  ],
  [
    'sofiane',
    'Une borne tiède, c’est une borne mal serrée. Une borne noire, c’est un incendie qui a raté son train.'
  ],
  ['sofiane', 'Ne crois jamais une étiquette. Crois ton VAT.'],
  [
    'sofiane',
    'Zéro volt entre phase et neutre, 230 entre phase et terre : c’est le neutre qui manque. Retiens ça, tu gagneras des heures.'
  ],
  [
    'sofiane',
    'Un neutre coupé en triphasé, et une télé peut recevoir presque 400 volts. Le neutre, on le serre deux fois.'
  ],
  ['sofiane', 'Le bouton T d’un différentiel, ça s’essaie. Personne ne le fait. Toi, tu le feras.'],
  ['sofiane', 'Une multiprise branchée sur une multiprise, c’est un radiateur. En moins bien.'],
  ['sofiane', 'Un cuivre qui a chauffé devient terne et cassant. On recoupe jusqu’au beau métal.'],
  [
    'sofiane',
    'Avant de percer, regarde où sont les prises. Les gaines montent et descendent à la verticale.'
  ],
  ['sofiane', 'Range ton camion le soir. Le matin, tu n’auras jamais le temps.'],
  [
    'sofiane',
    'Si toutes les lumières baissent quand le four démarre, regarde le serrage des grosses bornes avant de regarder le four.'
  ],
  ['morel', 'Le client ne se souvient pas du différentiel. Il se souvient que tu as passé l’aspirateur.'],
  ['morel', 'Annonce le prix avant d’ouvrir ta caisse. Après, c’est toujours trop cher.'],
  [
    'morel',
    'Compte le trajet, le stationnement et le balai. Une heure de travail, c’est rarement soixante minutes.'
  ],
  ['morel', 'Note tes mesures. Le jour d’un sinistre, ta mémoire ne vaudra rien, ton carnet vaudra tout.'],
  ['morel', 'La TVA sur ton compte, ce n’est pas ton argent. J’ai appris ça un trente et un mars.'],
  ['morel', 'Ne dis jamais : c’est bizarre. Dis : je mesure.'],
  ['morel', 'Un chantier se gagne au chargement. La pièce oubliée coûte une heure de route.'],
  [
    'morel',
    'Quand tu ne sais pas, dis-le. Puis cherche. Les clients pardonnent l’ignorance, jamais le bluff.'
  ],
  ['morel', 'Si tu trouves un danger chez quelqu’un, écris-le-lui. Même s’il refuse les travaux.'],
  [
    'lou',
    'Vert et jaune, c’est la terre, et rien d’autre. Même s’il ne reste plus que ce fil dans le camion.'
  ],
  ['lou', 'J’ai compté : huit prises par circuit en 1,5 mm², douze en 2,5 mm². C’est bien ça ?'],
  [
    'lou',
    'Pourquoi 2 300 watts, ça fait dix ampères ? Parce que 2 300 divisé par 230. Voilà. Je suis prête.'
  ],
  ['lou', 'Un télérupteur, c’est un interrupteur qui a de la mémoire.'],
  ['lou', 'Une gaine, ça se remplit au tiers. Après, c’est de la musculation.'],
  [
    'lou',
    'Un parafoudre, ça ne sert à rien si la terre est mauvaise. J’ai posé la question trois fois pour être sûre.'
  ],
  [
    'lou',
    'Le prof dit qu’un court-circuit, ça peut faire des milliers d’ampères. Je préfère les apprendre que les rencontrer.'
  ]
];
/** Un conseil de route : Sofiane chez Morel, Mireille au téléphone à ton compte, Lou et Sofiane quand tu es patron. */
function viConseil() {
  const s = boS(),
    qui = [['sofiane'], ['morel'], ['lou', 'sofiane'], ['lou', 'sofiane', 'morel']][s.ch],
    vu = s.vuV || (s.vuV = []),
    ok = i => qui.includes(VI_CON[i][0]) && (VI_CON[i][0] !== 'lou' || s.eq.some(e => e.p === 'Lou')),
    T = VI_CON.map((_, i) => i).filter(ok);
  let L = T.filter(i => !vu.includes(i));
  if (!L.length) ((s.vuV = vu.filter(i => !T.includes(i))), (L = T));
  const i = L.length ? pick(L) : 0,
    [q, t] = VI_CON[i];
  s.vuV.push(i);
  return { q, t, n: s.ch === 1 ? 'Mireille, au téléphone' : HI_PERSO[q].n };
}
