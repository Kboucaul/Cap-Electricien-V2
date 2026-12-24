/**
 * Ma boîte : le jeu
 *
 * boiteHome(retour) : l'accueil (création, bureau). boBureau() : le jour, l'équipe, le dépôt, les comptes.
 */
let BO_BACK = null;
const boFrere = [
  'Karim',
  'Julie',
  'Sofiane',
  'Mathis',
  'Awa',
  'Thomas',
  'Inès',
  'Kevin',
  'Lucas',
  'Fatou',
  'Romain',
  'Nadia',
  'Hugo',
  'Yanis',
  'Clara',
  'Moussa'
];
const boGo = f => go(f);

/** Un message plein écran : personnage, texte, bouton. */
function boDit(o, fin) {
  bacDefsOn();
  // les personnages de l'histoire gardent toujours le même visage
  const hp = Object.keys(HI_PERSO).find(
    k => (o.qui || '').startsWith(HI_PERSO[k].n) || (k === 'nadia' && o.qui === 'Ta comptable')
  );
  app.innerHTML = `<div class="bo-at bo-msg"><div class="bo-sc" style="aspect-ratio:360/250">${hp ? `<svg viewBox="0 40 360 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${hiDecor(hp === 'delmas' || hp === 'nadia' ? 'bureau' : 'depot')}<g transform="translate(52,28) scale(1.07)">${hiPerso(hp, (o.art && o.art[1] && o.art[1].h) === 0 ? 'i' : 'c')}</g></svg>` : boSvg(o.art ? boArt(o.art) : boDecor(), 360, o.art ? 300 : 200, 'preserveAspectRatio="xMidYMid slice"')}</div><div class="bo-pa"><p class="bo-qui">${esc(o.qui || '')}</p><h2 class="bo-q">${boTx(o.t)}</h2>${(o.x || []).map(x => `<p class="bo-par">${boTx(x)}</p>`).join('')}${o.h || ''}<button class="btn y bo-go" id="bgo">${o.b || 'Continuer'}</button>${o.b2 ? `<button class="btn" id="bg2">${o.b2}</button>` : ''}</div></div>`;
  scrollTo(0, 0);
  $('#bgo').onclick = () => fin(true);
  if (o.b2) $('#bg2').onclick = () => fin(false);
}

function boiteHome(back = home) {
  BO_BACK = back;
  if (S.bo) return boBureau();
  bacDefsOn();
  app.innerHTML = `<div class="bo-in"><button class="back" id="bk">${ic('back')} Retour</button><div class="bo-in-h"><svg viewBox="0 30 360 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${hiDecor('depot')}<g transform="translate(40,42) scale(1.16)">${hiPerso('morel', 'r')}</g></svg><h1>Ma boîte</h1></div>
 <blockquote class="bo-dit">« Alors c’est toi, le petit nouveau ? Mireille Morel. Trente-cinq ans que je tire des câbles dans cette ville. Je t’apprends le métier, le vrai. Et un jour, tu me piqueras mes clients. »</blockquote>
 <ol class="bo-ch">${BO_CHAP.map(([a], i) => `<li><b>${a}</b><span>${['Dépannages et chantiers pour Morel. Une paie, des habilitations.', 'Ton enseigne, tes prix, tes devis, tes factures.', 'Une société, des salariés qui t’appellent du chantier.', 'Former celui ou celle qui prendra ta place.'][i]}</span></li>`).join('')}</ol>
 <label class="bo-nom">Ton prénom<input id="bnom" maxlength="16" value="${boAttr(S.nom || '')}" autocomplete="off"></label><button class="btn y bo-go" id="bgo">Premier jour de travail</button>
 <p class="bo-pt">Une carrière complète, qui se joue sur des semaines. Tout est sauvegardé. Les salaires, taxes et cotisations sont ceux de 2026, arrondis ; les prix sont des ordres de grandeur.</p></div>`;
  $('#bk').onclick = () => go(back);
  $('#bgo').onclick = () => {
    boNew($('#bnom').value.trim() || 'Alex');
    fxSound('win');
    boDit(
      {
        art: ['cli', { n: 'Mme Morel', h: 1 }],
        qui: 'Mme Morel',
        t: `Bienvenue, ${S.bo.nom}.`,
        x: [
          'Tu as ton CAP, moi j’ai le carnet d’adresses. Chaque matin, je t’affiche les missions du jour. Tu choisis.',
          'En dépannage, tu cherches, tu mesures, tu prouves. Sur un chantier, tu fais *tout* : tracer, tirer, raccorder, contrôler.',
          'Une seule règle, et je ne plaisante pas : *on ne touche à rien sans avoir vérifié l’absence de tension.*'
        ],
        b: 'Au boulot'
      },
      () => boBureau()
    );
  };
}

// ---------- objectifs ----------
/** Objectifs du chapitre : [texte, avancement de 0 à 1, valeur affichée]. */
function boObj() {
  const s = boS(),
    k = (a, b) => Math.min(1, a / b),
    nt = boNote();
  if (s.ch === 0)
    return [
      ['Réparer 4 pannes', k(s.st.dep, 4), `${Math.min(4, s.st.dep)} sur 4`],
      ['Mener 3 chantiers jusqu’à la réception', k(s.st.ch, 3), `${Math.min(3, s.st.ch)} sur 3`],
      [
        'Obtenir l’habilitation B1V BR',
        s.hab.includes('b1v') ? 1 : 0,
        s.hab.includes('b1v') ? 'fait' : 'au dépôt'
      ],
      [
        'Une note de 3,8 sur 5, avec 6 avis',
        Math.min(k(s.rep.n, 6), nt >= 3.8 ? 1 : nt / 3.8 - 0.01),
        `${s.rep.n ? fr(rd(nt, 1)) : '–'}, ${s.rep.n} avis`
      ],
      ['Mettre 3 500 € de côté', k(s.perso, 3500), boE(s.perso)]
    ];
  if (s.ch === 1)
    return [
      ['Facturer 25 000 €', k(s.caT || 0, 25000), boE(s.caT || 0)],
      [
        'Terminer 5 chantiers à ton compte',
        k(s.st.ch - (s.st.ch0 || 0), 5),
        `${Math.min(5, s.st.ch - (s.st.ch0 || 0))} sur 5`
      ],
      [
        'S’équiper d’un contrôleur d’installation',
        s.out.includes('ctrl') ? 1 : 0,
        s.out.includes('ctrl') ? 'fait' : 'au dépôt'
      ],
      ['Obtenir l’habilitation BC', s.hab.includes('bc') ? 1 : 0, s.hab.includes('bc') ? 'fait' : 'au dépôt'],
      ['Garder 4 sur 5', nt >= 4 ? 1 : nt / 4 - 0.01, fr(rd(nt, 1))],
      ['8 000 € sur le compte', k(s.eur, 8000), boE(s.eur)]
    ];
  if (s.ch === 2)
    return [
      [
        'Avoir 2 salariés et un apprenti',
        k(
          Math.min(2, s.eq.filter(e => e.k !== 'app').length) +
            Math.min(1, s.eq.filter(e => e.k === 'app').length),
          3
        ),
        `${s.eq.length} personnes`
      ],
      [
        'Répondre juste à 12 appels de tes salariés',
        k(s.st.tel || 0, 12),
        `${Math.min(12, s.st.tel || 0)} sur 12`
      ],
      ['Facturer 120 000 € depuis tes débuts', k(s.caT || 0, 120000), boE(s.caT || 0)],
      ['Réussir un chantier de plus de 5 000 €', s.st.gros ? 1 : 0, s.st.gros ? 'fait' : 'pas encore'],
      ['Garder 4,2 sur 5', nt >= 4.2 ? 1 : nt / 4.2 - 0.01, fr(rd(nt, 1))],
      ['25 000 € sur le compte', k(s.eur, 25000), boE(s.eur)]
    ];
  let ap = s.eq.find(e => e.id === s.lou);
  if (!ap && s.eq.length) {
    // celui que tu formais est parti : un autre prend sa place
    ap = s.eq.find(e => e.k === 'app') || [...s.eq].sort((x, y) => x.niv - y.niv)[0];
    s.lou = ap.id;
  }
  const cap = ap && ap.k !== 'app';
  return [
    [
      'Ton apprenti réussit son CAP',
      cap ? 1 : ap ? k(ap.x, 100) : 0,
      cap ? 'fait' : ap ? `${Math.min(100, Math.round(ap.x))} %` : 'recrute quelqu’un'
    ],
    [
      'Puis devient compagnon',
      ap && ap.k !== 'app' ? k(ap.niv, 3) : 0,
      ap ? (ap.k === 'app' ? 'après le CAP' : `niveau ${ap.niv}`) : '–'
    ],
    ['Facturer 300 000 € depuis tes débuts', k(s.caT || 0, 300000), boE(s.caT || 0)],
    ['60 000 € sur le compte', k(s.eur, 60000), boE(s.eur)]
  ];
}
const boPret = () => boObj().every(o => o[1] >= 1);

// ---------- demandes ----------
/** Chantiers que l'on peut proposer maintenant. */
function boDispo() {
  const s = boS();
  return Object.keys(BO_CH).filter(k => {
    const c = BO_CH[k];
    if (c.ch && s.ch < c.ch) return false;
    if (c.v && boCp('cab').n < Math.min(c.v, s.ch ? 4 : 3)) return false;
    if (c.hab && !s.hab.includes(c.hab)) return false;
    if (c.form && !s.hab.includes(c.form)) return false;
    if (s.ch && c.out && !s.out.includes(c.out)) return false;
    return true;
  });
}
function boOffres() {
  const s = boS(),
    vise =
      s.ch === 0
        ? 3
        : Math.min(7, 4 + Math.floor(Math.max(0, boNote() - 3.5) * 2) + (s.ch > 1 ? 1 : 0)) +
          (boT('bouche') ? 1 : 0) +
          (boA('neon') ? 1 : 0);
  // une panne dont on a demandé la solution revient, chez un autre client
  const R = sosRv().filter(p => !s.ap.some(a => a.p === p));
  if (R.length && s.t >= (s.rvT || 0) && !s.ap.some(a => a.rv)) {
    s.rvT = s.t + ri(12, 24);
    s.ap.unshift({
      id: s.id++,
      k: 'dep',
      rv: 1,
      cl: pick(boClis.filter(c => !s.ap.some(a => a.cl === c))),
      p: pick(R),
      lim: s.t + ri(8, 14)
    });
  }
  let g = 0;
  while (s.ap.length < vise && g++ < 30) {
    const nd = s.ap.filter(a => a.k === 'dep').length,
      nc = s.ap.filter(a => a.k === 'ch').length,
      pris = [...s.ap.map(a => a.ty || a.p), ...s.ct.map(c => c.ty)],
      clis = [...s.ap.map(a => a.cl), ...s.ct.map(c => c.cl)],
      cl = pick(boClis.filter(c => !clis.includes(c)));
    if (nd <= nc) {
      if (s.hab.includes('indus') && Math.random() < 0.22) {
        s.ap.push({
          id: s.id++,
          k: 'ind',
          cl: pick(['Menuiserie Aubry', 'Garage du Pont', 'Imprimerie Vidal', 'Boulangerie Marin']),
          p: pick(['auto', 'inv', 'sig', 'deuxpostes', 'gtbz']),
          lim: s.t + ri(3, 6)
        });
        continue;
      }
      const P = boPannes().filter(p => !pris.includes(p) && !(s.der || []).slice(0, 8).includes(p));
      if (!P.length) {
        s.der = [];
        continue;
      }
      const p = pick(P);
      s.ap.push({
        id: s.id++,
        k: 'dep',
        cl,
        p,
        lim: s.t + ri(2, 6),
        nu: Math.random() < (boT('nuit') ? 0.36 : 0.12) && s.ch ? 1 : 0
      });
    } else {
      const D = boDispo().filter(t => !pris.includes(t));
      if (!D.length) {
        s.ap.push({ id: s.id++, k: 'vis', cl, lim: s.t + ri(4, 9) });
        continue;
      }
      // les chantiers les moins faits d'abord
      const vu = s.vuC || (s.vuC = {}),
        t = D.map(k => [k, (vu[k] || 0) + Math.random() * 1.4]).sort((a, b) => a[1] - b[1])[0][0];
      s.ap.push({ id: s.id++, k: 'ch', cl, ty: t, sd: ri(1, 1e9), lim: s.t + ri(8, 16) });
    }
  }
}
/** Le chantier reconstruit à l'identique depuis sa graine. */
function boJ(c) {
  const T = BO_CH[c.ty],
    J = withSeed(c.sd, T.f);
  Object.assign(J, {
    ty: c.ty,
    n: T.n,
    cl: c.cl,
    tva: T.tva,
    c: boS().mq ? boS().mq.c : '#ffcf1a',
    F: { lieu: J.lieu, dec: 'jour' }
  });
  if (c.pos) J.pos = c.pos;
  if (c.su) J.su = c.su;
  if (c.dv) J.dv = c.dv;
  J.ph = J.ph.filter(
    ([k]) => boS().ch || c.ch0 === 0 || !['visite', 'devis', 'fin'].includes(k) || k === 'fin'
  );
  if (c.g != null) J.ph = chGestes(J.ph, c.g);
  return J;
}
/** Phrase d'appel d'une panne. */
const boAppelTx = a =>
  a.k === 'dep'
    ? {
        'Panne générale': 'Plus rien ne marche dans la maison.',
        Différentiel: 'Ça saute, et la moitié de la maison s’éteint.',
        Disjoncteur: 'Un disjoncteur n’arrête pas de tomber.',
        Prises: pick0(a, ['Une partie des prises est morte.', 'J’ai un souci avec une prise.']),
        Éclairage: 'Une lumière ne fait plus ce qu’on lui demande.',
        'Chauffe-eau et cuisson': pick0(a, [
          'On a un problème avec l’eau chaude ou la cuisson.',
          'Un gros appareil ne répond plus.'
        ])
      }[FAULTS.find(f => f.k === a.p).fam]
    : a.k === 'ind'
      ? 'La machine est arrêtée, l’équipe attend.'
      : a.k === 'vis'
        ? 'Je vends l’appartement. Vous pouvez contrôler le tableau ?'
        : a.k === 'sav'
          ? a.q
          : withSeed(a.sd, BO_CH[a.ty].f).q.replace(/\*/g, '');
const pick0 = (a, L) => L[a.id % L.length];
const BO_AN = {
  dep: 'Dépannage',
  ind: 'Dépannage industriel',
  vis: 'Contrôle d’un tableau',
  sav: 'Retour gratuit'
};

// ---------- le bureau ----------
let BO_ONG = 'jour';
function boBureau(ong) {
  PR_C = null;
  if (ong) BO_ONG = ong;
  bacDefsOn();
  const s = boS(),
    O = boObj(),
    fait = O.filter(o => o[1] >= 1).length,
    T = [
      ['jour', 'clock', 'Le jour'],
      ...(s.ch >= 2 ? [['eq', 'user', 'Équipe']] : []),
      ['dep', 'wrench', 'Dépôt'],
      ['moi', 'chart', 'Profil'],
      ['eur', 'euro', s.ch ? 'Comptes' : 'Ma paie']
    ];
  if (!T.some(t => t[0] === BO_ONG)) BO_ONG = 'jour';
  app.innerHTML = `<div class="bo" style="--mq:${s.mq ? s.mq.c : '#ffcf1a'}">${BO_ONG === 'jour' ? viHtml() : `<div class="bo-dec">${boSvg(boDecor(), 360, 200, 'preserveAspectRatio="xMidYMax slice"')}<button class="bo-x" id="bq" aria-label="Quitter le jeu">${ic('back')}</button></div>`}
 <section class="bo-tet"><div><b>${boDate()}</b><small>${boDate2()}</small></div><div class="bo-eur"><b>${boE(s.ch ? s.eur : s.perso)}</b><small>${s.ch ? 'sur le compte' : 'de côté'}</small></div><div class="bo-nt"><b>${s.rep.n ? fr(rd(boNote(), 1)) : '–'}</b><small>sur 5</small></div></section>
 <main id="bom"></main>
 <nav class="bo-nav">${T.map(([k, i, n]) => `<button data-o="${k}" class="${BO_ONG === k ? 'on' : ''}">${ic(i)}<span>${n}</span>${(k === 'moi' && boTalN()) || (k === 'dep' && s.ch >= 0 && 0) ? '<u class="bo-nv" aria-label="Nouveau"></u>' : ''}</button>`).join('')}</nav></div>`;
  scrollTo(0, 0);
  if (BO_ONG === 'jour') viBranche();
  boTrophees();
  $('#bq').onclick = () => go(BO_BACK || home);
  $$('[data-o]').forEach(b => (b.onclick = () => boBureau(b.dataset.o)));
  ({ jour: boOJour, eq: boOEquipe, dep: boODepot, moi: boOMoi, eur: boOComptes })[BO_ONG]($('#bom'), O, fait);
}
function boOJour(h, O, fait) {
  const s = boS(),
    pret = fait === O.length,
    // le chantier en cours passe avant tout
    act = s.ct.filter(c => c.et === 'on'),
    aVen = s.ct.filter(c => c.et !== 'on'),
    hi = hiPrete(),
    carte = a => {
      const J = a.k === 'ch' ? BO_CH[a.ty] : null,
        presse = a.lim - s.t <= 1;
      return `<button class="bo-ap${presse ? ' vite' : ''}" data-a="${a.id}"><span class="bo-pt2">${a.k === 'ind' || (J && J.pro) ? `<i class="pro">${ic('wrench')}</i>` : pnjSvg(a.cl, 0)}</span><span class="bo-ap-t"><small>${J ? 'Chantier' : BO_AN[a.k]}${a.rv ? ', à retravailler' : ''}${a.vs ? ', après Vasseur' : ''}${a.nu ? ', en soirée' : ''}</small><b>${esc(J ? J.n : a.cl)}</b><em>${boTx(`« ${boAppelTx(a)} »`)}</em><span class="bo-ap-b">${J ? `${esc(a.cl)}, ${J.d > 2 ? Math.ceil(J.d / 2) + ' jours' : 'une journée au plus'}` : a.k === 'sav' ? 'À ta charge' : 'Une demi-journée'}<i>${presse ? 'dernière chance' : 'jusqu’à ' + boDate(a.lim).toLowerCase()}</i></span></span></button>`;
    };
  h.innerHTML = `${
    pret
      ? `<button class="bo-gr" id="bpl"><b>${(s.epo || {})[s.ch] ? ['Tu es prêt à créer ton entreprise', 'Tu es prêt à créer ta société', 'Mme Morel veut te parler', 'L’heure de passer la main'][s.ch] : EP_NOM[s.ch]}</b><span>${(s.epo || {})[s.ch] ? 'L’épreuve est réussie' : 'Tous les objectifs sont atteints : la grande épreuve t’attend'}</span></button>`
      : `<button class="bo-ob" id="bob"><span><b>${BO_CHAP[s.ch][0]}</b><small>${fait} objectif${fait > 1 ? 's' : ''} sur ${O.length}</small></span><i class="bo-bar"><u style="width:${Math.max(3, (O.reduce((a, o) => a + o[1], 0) / O.length) * 100)}%"></u></i></button>`
  }
 ${hi ? `<button class="vi-hi" id="bhi"><i>${hiTete(hi.L.map(l => l[0]).find(q => HI_PERSO[q]) || 'morel', 'n')}</i><span><small>L’histoire</small><b>${esc(hi.t)}</b><em>${viGet(hi.ou || 'morel')[4]}</em></span></button>` : ''}
 ${boTalN() ? `<button class="bo-pe neuf" id="btal"><i>${ic('star')}</i><span><b>Un talent à choisir</b><small>Une de tes compétences vient de monter</small></span></button>` : ''}
 ${boGazette()}
 ${act.length ? `<h2 class="bo-h2">En cours</h2>${act.map(c => boCarteCt(c)).join('')}` : ''}
 ${aVen.length ? `<h2 class="bo-h2">Devis et chantiers à venir</h2>${aVen.map(c => boCarteCt(c)).join('')}` : ''}
 <h2 class="bo-h2">${s.ch ? 'Le téléphone sonne' : 'Le tableau de Mme Morel'}</h2>${s.ap.map(carte).join('') || '<p class="bo-pt">Rien pour l’instant. Avance d’une demi-journée.</p>'}
 <h2 class="bo-h2">Entre deux</h2><button class="bo-pe" id="bpt"><i>${ic('bolt')}</i><span><b>Petits travaux</b><small>${s.ch ? 'Trois questions rapides, une demi-journée, 90 à 170 €' : 'Trois questions rapides, une journée au côté de Sofiane, une prime'}</small></span></button>${s.ch ? `<button class="bo-pe" id="bpr"><i>${ic('phone')}</i><span><b>Se faire connaître</b><small>Une demi-journée : flyers, chantiers photographiés, clients rappelés</small></span></button>` : ''}`;
  if ($('#bpl')) $('#bpl').onclick = epFiche;
  if ($('#bhi')) $('#bhi').onclick = () => hiVa(hi);
  if ($('#btal')) $('#btal').onclick = () => boTalents(() => boBureau('jour'));
  if (s.ev) s.ev.vu = 1;
  if ($('#bob')) $('#bob').onclick = () => boBureau('moi');
  $$('[data-a]').forEach(b => (b.onclick = () => boFiche(s.ap.find(a => a.id === +b.dataset.a))));
  $$('[data-c]').forEach(
    b =>
      (b.onclick = () => {
        const c = s.ct.find(c => c.id === +b.dataset.c);
        c && (c.et === 'on' || (c.et === 'sig' && c.deb <= s.t)) ? viVaCt(c) : boOuvre(c);
      })
  );
  $('#bpt').onclick = boPetits;
  if ($('#bpr'))
    $('#bpr').onclick = () => {
      boXp({ cli: 6, ges: 4 });
      s.ap.length < 9 && ((s.ap = s.ap.slice()), boPlus());
      toast('Deux nouvelles demandes');
      boApres(1);
    };
}
/** Deux demandes de plus. */
function boPlus() {
  const s = boS(),
    L = s.ap;
  for (let i = 0; i < 2; i++) {
    const t = shuf(boDispo().filter(k => !L.some(a => a.ty === k) && !s.ct.some(c => c.ty === k)))[0],
      cl = pick(boClis.filter(c => !L.some(a => a.cl === c)));
    if (t) L.push({ id: s.id++, k: 'ch', cl, ty: t, sd: ri(1, 1e9), lim: s.t + ri(8, 16) });
  }
}
function boCarteCt(c) {
  const s = boS(),
    J = boJ(c),
    T = BO_CH[c.ty],
    p = J.ph[c.ip],
    et = {
      on: p ? `Étape : ${p[2].toLowerCase()}` : '',
      att: `Réponse attendue ${boDans(c.rep)}`,
      del: `${s.eq
        .filter(e => (c.eq || []).includes(e.id))
        .map(e => e.p)
        .join(' et ')} : fini ${boDans(c.fin)}`,
      sig: c.deb > s.t ? `Signé. Début possible ${boDans(c.deb)}` : 'Signé, à commencer'
    }[c.et];
  return `<button class="bo-ct ${c.et}" data-c="${c.id}"><span class="bo-pt2">${pnjSvg(/^M/.test(c.cl) ? c.cl : 'M. X', 1)}</span><span><b>${esc(T.n)}</b><small>${esc(c.cl)}${c.dv ? `, ${boE(c.dv.ht)} HT` : ''}</small><i class="bo-bar"><u style="width:${c.et === 'del' ? Math.max(6, Math.min(100, ((s.t - c.q0) / Math.max(1, c.fin - c.q0)) * 100)) : (c.ip / J.ph.length) * 100}%"></u></i><em>${et}</em></span>${ic('back')}</button>`;
}

// ---------- prendre une mission ----------
function boPrend(a) {
  if (!a) return boBureau('jour');
  const s = boS();
  if (a.k === 'ch') {
    if (s.ct.filter(c => c.et === 'on').length >= (s.ch ? 3 : 1))
      return toast(
        s.ch ? 'Trois chantiers ouverts : finis-en un d’abord' : 'Finis d’abord ton chantier en cours'
      );
    s.ap = s.ap.filter(x => x !== a);
    const c = {
      id: a.id,
      ty: a.ty,
      cl: a.cl,
      sd: a.sd,
      ip: 0,
      et: 'on',
      nt: [],
      h: 0,
      x: [],
      t0: s.t,
      g: ri(0, 5)
    };
    if (!s.ch) c.ch0 = 1;
    s.ct.unshift(c);
    (s.vuC || (s.vuC = {}))[a.ty] = (s.vuC[a.ty] || 0) + 1;
    save();
    return boOuvre(c);
  }
  if (a.k === 'sav') return boSav(a);
  // dépannage
  const J = { n: BO_AN[a.k], cl: a.cl, quit: () => boBureau('jour') };
  const suite = r => {
    if (r.ab) {
      // parti sans finir
      return boDit(
        {
          art: ['cli', { n: a.cl, h: 0 }],
          qui: a.cl,
          t: 'Tu repars sans avoir trouvé.',
          x: ['Le client gardera la demande ouverte encore un peu.']
        },
        () => boBureau('jour')
      );
    }
    s.ap = s.ap.filter(x => x !== a);
    s.der = [a.p, ...(s.der || [])].slice(0, 14);
    const et = r.ok ? Math.max(1, Math.min(5, r.note + (boT('pedago') ? 0.1 : 0))) : 1.8;
    boLivre(a.cl, et, boAvisTx(et), r.ok, BO_AN[a.k]);
    if (r.ok && a.vs) s.st.vs = (s.st.vs || 0) + 1;
    s.st.dep += r.ok ? 1 : 0;
    if (r.aban) s.rvT = s.t + ri(6, 12);
    s.st.ok += r.ok ? 1 : 0;
    boXp({ dep: r.ok ? 14 + et * 3 : 5, ctl: 4, cli: 4 });
    if (!s.ch) {
      boAvis(et);
      const pr = r.ok ? 10 + Math.round(et * 4) : 0;
      s.pri = (s.pri || 0) + pr;
      return boDit(
        {
          art: ['cli', { n: 'Mme Morel', h: r.ok ? 1 : 0 }],
          qui: 'Mme Morel',
          t: r.ok
            ? pick([
                'Le client vient de m’appeler. Il est content.',
                'Trouvé, prouvé, réparé. C’est comme ça qu’on fait.',
                'Joli. J’en connais qui auraient changé la moitié du tableau.'
              ])
            : r.aban
              ? 'Tu as demandé la solution. C’est fait pour ça.'
              : 'Ça arrive. J’ai envoyé Sofiane finir. Demain, tu recommences.',
          x: [
            `Avis du client : *${fr(rd(et, 1))} sur 5*.${pr ? ` Je te mets ${pr} € de prime sur la paie.` : ''}`,
            ...(r.aban
              ? ['Je te remettrai *une panne du même genre* cette semaine. Cette fois, tu la trouveras.']
              : []),
            ...(r.saf && r.saf.length
              ? [`*Par contre, on parle sécurité.* ${r.saf[0]} C’est noté dans ton profil.`]
              : [])
          ]
        },
        () => boApres(4)
      );
    }
    const pc = (a.k === 'dep' ? boPiece(a.p) : a.k === 'ind' ? 46 : 0) * (boT('stock') ? 0.5 : 1),
      h = a.k === 'vis' ? (boT('visite') ? 3 : 2) : r.ok ? Math.max(1, r.h || 1.5) : 1,
      maj = a.nu ? 1.5 : 1,
      mo = (r.ok ? h * s.th : 0.5 * s.th) * maj,
      ht = s.dp + mo + (r.ok ? pc * 1.6 : 0),
      tx = a.k === 'ind' ? 0.2 : 0.1;
    if (r.ok && pc) boAchat('Pièces, ' + a.cl, pc);
    const ttc = boVend(`${BO_AN[a.k]}, ${a.cl}`, ht, tx, a.k === 'ind' ? 40 : 0);
    boAvis(Math.max(1, et - Math.max(0, (s.th - 72) / 40)));
    // un client content rappelle pour un chantier
    const sup =
      r.ok && et >= 4.4 && a.k === 'dep' && Math.random() < 0.4
        ? shuf(boDispo().filter(k => !s.ap.some(z => z.ty === k)))[0]
        : null;
    if (sup) s.ap.unshift({ id: s.id++, k: 'ch', cl: a.cl, ty: sup, sd: ri(1, 1e9), lim: s.t + 16 });
    boFacture(
      {
        t: r.ok ? 'Dépannage terminé' : 'Panne non trouvée',
        cl: a.cl,
        L: [
          ['Déplacement', s.dp],
          [`Main-d’œuvre, ${fr(r.ok ? h : 0.5)} h${a.nu ? ', soirée +50 %' : ''}`, mo],
          ...(r.ok && pc ? [['Pièces', pc * 1.6]] : [])
        ],
        ht,
        tx,
        ttc,
        nt: et,
        x: sup
          ? `${a.cl} a une autre idée en tête : *${BO_CH[sup].n.toLowerCase()}*. La demande est sur ton bureau.`
          : r.aban
            ? 'Tu as demandé la solution : *la même panne reviendra* sur ton bureau, chez quelqu’un d’autre.'
            : a.k === 'ind'
              ? 'Client professionnel : il paiera à 30 jours.'
              : ''
      },
      () => boApres(1)
    );
  };
  if (a.k === 'dep') return boPanne(a, suite);
  if (a.k === 'ind')
    return boAtelier(
      J,
      rev => platine(a.p, rev),
      r => suite({ ok: r.n > 0.4, note: 2.4 + r.n * 2.6, h: 2 }),
      { t: 'Dépannage industriel', non: 'La machine est toujours arrêtée.' }
    );
  boAtelier(
    J,
    rev => tabHuntVis(rev),
    r => suite({ ok: r.n > 0.4, note: 2.4 + r.n * 2.6 }),
    { t: 'Contrôle du tableau', non: 'Le rapport n’est pas terminé.' }
  );
}
/** Écran de facture. */
function boFacture(o, fin) {
  const s = boS(),
    tv = boTva();
  app.innerHTML = `<div class="bo-at bo-fact">${o.sc ? `<div class="bo-sc ch-fin">${o.sc}</div>` : ''}<div class="bo-fa"><small>${esc(s.mq ? s.mq.n : '')}</small><h2>${esc(o.t)}</h2><p>${esc(o.cl)}</p><dl>${o.L.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${boE(b)}</dd>`).join('')}<dt class="t">Total HT</dt><dd class="t">${boE(o.ht)}</dd>${tv ? `<dt>TVA ${fr(o.tx * 100)} %</dt><dd>${boE(o.ht * o.tx)}</dd><dt class="t">Total TTC</dt><dd class="t">${boE(o.ttc)}</dd>` : '<dt class="p">TVA non applicable, article 293 B du CGI</dt>'}</dl>${o.nt ? `<p class="bo-av2"><span>${'★'.repeat(Math.round(o.nt))}${'☆'.repeat(5 - Math.round(o.nt))}</span> ${fr(rd(o.nt, 1))} sur 5</p>` : ''}${o.av ? `<blockquote>« ${esc(o.av)} »</blockquote>` : ''}</div>${o.R || ''}${o.x ? `<p class="bo-par">${boTx(o.x)}</p>` : ''}<button class="btn y bo-go" id="bgo">${o.b || 'Encaisser'}</button></div>`;
  scrollTo(0, 0);
  if (o.nt >= 4) fxConfetti($('.bo-fa'), 50);
  fxSound(o.nt >= 3 ? 'win' : 'tick');
  $('#bgo').onclick = fin;
}
/** Une journée de petites tâches. */
function boPetits() {
  const s = boS();
  boRapide(
    {
      n: 'Petits travaux',
      t: 'Petits travaux',
      sc: s.ch
        ? [
            'Une cliente te demande, pendant que tu poses son lustre',
            'Le grossiste, au comptoir',
            'Un message sur ton téléphone'
          ]
        : ['Sofiane, en conduisant', 'Un client, par-dessus ton épaule', 'Mme Morel, à la pause'],
      k: 3
    },
    r => {
      if (r.q) return boBureau('jour');
      boXp({ cli: 3, dep: 2, cab: 3 });
      if (s.ch) {
        const ht = 90 + r.bon * 26 + (s.th - 48) * 0.6;
        boVend('Petits travaux', ht, 0.1);
        toast(`+ ${boE(ht)}`);
      } else {
        s.pri = (s.pri || 0) + r.bon * 8;
        toast(r.bon ? `Prime : + ${r.bon * 8} €` : 'Demain sera meilleur');
      }
      boApres(s.ch ? 1 : 2);
    }
  );
}

// ---------- après une action : le temps passe, il se passe des choses ----------
function boApres(n, vers) {
  const s = boS(),
    E = boPasse(n),
    suite = () => {
      const e = E.shift();
      if (!e) return vers ? vers() : boBureau('jour');
      if (e.k === 'eur') return (toast(e.x), suite());
      if (e.k === 'mois') return boMoisFin(suite);
      if (e.k === 'tel') return boTel(e, suite);
      if (e.k === 'dit') return boDit(e.o, r => (e.f ? e.f(r) : 0, save(), suite()));
      if (e.k === 'q')
        return boQuest(
          { n: e.n || 'Au bureau', quit: suite, c: s.mq && s.mq.c },
          e.q,
          ok => (e.f && e.f(ok), save(), suite()),
          { t: e.t || 'Au bureau', qui: e.qui, d: 'devis' }
        );
      suite();
    };
  // une question de patron, de temps en temps
  if (s.ch >= 1 && Math.random() < 0.09 * Math.min(3, n)) {
    const vu = s.vuB || (s.vuB = []),
      L = BO_BUR.map((_, i) => i).filter(i => !vu.includes(i));
    if (!L.length) s.vuB = [];
    else {
      const i = pick(L);
      vu.push(i);
      E.push({
        k: 'q',
        q: boQ(BO_BUR[i]),
        t: 'Une question de patron',
        f: ok => (boXp({ ges: ok ? 14 : 4 }), ok || ((s.eur -= 60), boLg('Erreur de gestion', -60)))
      });
    }
  }
  if (s.ml.tva === 1) {
    s.ml.tva = 2;
    E.push({
      k: 'dit',
      o: {
        art: ['linky', { l1: '37 500 €', l2: 'SEUIL DE TVA' }],
        qui: 'Ta comptable',
        t: 'Tu viens de dépasser 37 500 € dans l’année.',
        x: [
          'À partir de maintenant, tu factures la *TVA*, et tu récupères celle de tes achats.',
          'L’argent qui arrive sur ton compte en contient une partie. *Elle n’est pas à toi* : elle repart chaque mois.'
        ]
      }
    });
  }
  suite();
}

// ---------- fin de mois ----------
function boMoisFin(fin) {
  const s = boS();
  if (!s.ch) {
    const n = BO_SAL.filter(b => s.st.ok >= b[3]).length - 1,
      up = n > s.niv;
    if (up) s.niv = n;
    const [co, em, br] = BO_SAL[s.niv],
      net = Math.round(br * 0.78),
      pr = s.pri || 0,
      vie = 980;
    s.perso += net + pr - vie;
    s.pri = 0;
    save();
    return boDit(
      {
        art: ['cli', { n: 'Mme Morel', h: 1 }],
        qui: 'Fin du mois',
        t: up ? `Augmentation : te voilà ${em.toLowerCase()}.` : 'Ta fiche de paie',
        h: `<dl class="bo-pay"><dt>${em}, coefficient ${co}</dt><dd>${boE(br)} brut</dd><dt>Cotisations salariales</dt><dd>− ${boE(br - net)}</dd><dt>Net avant impôt</dt><dd>${boE(net)}</dd>${pr ? `<dt>Primes</dt><dd>+ ${boE(pr)}</dd>` : ''}<dt>Loyer, courses, téléphone</dt><dd>− ${boE(vie)}</dd><dt class="t">Tu mets de côté</dt><dd class="t">${boE(net + pr - vie)}</dd></dl>`,
        x: up
          ? [
              'Le coefficient dit ce que tu sais faire seul. Il fixe un salaire *minimum*, négocié pour tout le bâtiment.'
            ]
          : []
      },
      fin
    );
  }
  const L = boCharges(),
    ca = s.caM || 0,
    tot = L.reduce((a, l) => a + l[1], 0),
    av = s.eur;
  s.eur += boR(tot);
  L.forEach(l => boLg(l[0], l[1]));
  s.caM = 0;
  s.tva = 0;
  if (s.pret && --s.pret.n <= 0) s.pret = null;
  s.eq.forEach(e => (e.mo = (e.mo || 0) + 1));
  boXp({ ges: 10 });
  save();
  app.innerHTML = `<div class="bo-at bo-fact"><div class="bo-fa"><small>${BO_MOIS[(boMois() + 11) % 12]}</small><h2>Le bilan du mois</h2><dl><dt>Tu as facturé</dt><dd>${boE(ca)}</dd></dl><h3>Ce que tu paies</h3><dl>${L.map(([a, b, x]) => `<dt>${esc(a)}${x ? `<small>${esc(x)}</small>` : ''}</dt><dd>${b < 0 ? '−' : '+'} ${boE(Math.abs(b))}</dd>`).join('')}<dt class="t">Total</dt><dd class="t">− ${boE(-tot)}</dd></dl><dl><dt class="t">Sur le compte</dt><dd class="t${s.eur < 0 ? ' ko' : ''}">${boE(s.eur)}</dd></dl></div><p class="bo-par">${s.eur < 0 ? 'Tu es à découvert. Facture vite, ou baisse tes charges.' : ca > -tot ? 'Le mois est positif : tes prix tiennent.' : av > 4000 ? 'Le mois te coûte plus qu’il ne rapporte. Ta réserve amortit, pas longtemps.' : 'Tu dépenses plus que tu ne gagnes. Regarde ton taux horaire et le nombre de demi-journées vides.'}</p><button class="btn y bo-go" id="bgo">Mois suivant</button></div>`;
  scrollTo(0, 0);
  const seuil = s.ch > 1 ? -6000 : -2500,
    pret = s.ch > 1 ? [12000, 535] : [6000, 268],
    // ce que coûte vraiment une heure : toutes les charges, divisées par les heures qu'on peut facturer
    gens = 1 + s.eq.filter(e => e.k !== 'app').length,
    cout = Math.round(-tot / (gens * 95));
  $('#bgo').onclick = () => {
    if (s.eur > seuil && ca < -tot * 1.08 && s.th < 66 && s.th < cout + 8) {
      const n = Math.min(66, s.th + 6);
      return boDit(
        {
          qui: 'Nadia, ta comptable',
          t: `Ton heure est à ${s.th} €. Sais-tu ce qu’elle te coûte ?`,
          x: [
            `Toutes tes charges du mois, divisées par les heures que vous pouvez vraiment facturer : *environ ${cout} € de l’heure*, avant le moindre bénéfice.`,
            'Les heures de route, de devis et de rangement ne se facturent pas. C’est le taux horaire qui les paie.'
          ],
          b: `Passer à ${n} €`,
          b2: 'Garder mon prix'
        },
        oui => {
          if (oui) s.th = n;
          save();
          fin();
        }
      );
    }
    if (s.eur > seuil) return fin();
    // la banque appelle
    if (!s.pret) {
      return boDit(
        {
          art: ['cli', { n: 'M. Delmas', h: 0 }],
          qui: 'M. Delmas, ta banque',
          t: 'Nous devons parler de votre découvert.',
          x: [
            `Je peux vous prêter *${boE(pret[0])}* sur deux ans, ${pret[1]} € par mois. Mais il va falloir facturer plus juste.`,
            'Un conseil : comptez vos heures *vraiment* passées, pas celles que vous espériez.'
          ],
          b: 'Accepter le prêt'
        },
        () => {
          s.eur += pret[0];
          s.pret = { m: pret[1], n: 24 };
          boLg('Prêt bancaire', pret[0]);
          save();
          fin();
        }
      );
    }
    // une société qui ferme : on repart seul, à son compte, sans perdre son métier
    if (s.ch > 1)
      return boDit(
        {
          qui: 'Nadia, ta comptable',
          t: 'On ferme la société. Proprement, avant de devoir de l’argent à tout le monde.',
          x: [
            'Tu gardes ton nom, ton camion, tes outils, tes talents et tes clients. L’équipe retrouve du travail chez des confrères.',
            'Tu repars seul, comme au début. *Beaucoup de bons patrons sont passés par là.* Cette fois, on regarde les comptes chaque semaine.'
          ],
          b: 'Repartir à mon compte'
        },
        () => {
          Object.assign(s, {
            ch: 1,
            eur: 3500,
            pret: null,
            eq: [],
            fac: [],
            ct: [],
            tva: 0,
            tvaOn: 0,
            ca: 0,
            caT: 12000,
            caM: 0,
            okA: s.st.ok,
            hT: s.t + 6
          });
          s.st.ch0 = s.st.ch;
          boOffres();
          save();
          boBureau('jour');
        }
      );
    boDit(
      {
        art: ['cli', { n: 'Mme Morel', h: 0 }],
        qui: 'Mme Morel',
        t: 'Viens t’asseoir. J’ai fermé deux fois avant d’y arriver.',
        x: [
          'Tu reviens chez moi quelques mois. Tu gardes *tout ce que tu as appris*, tes habilitations et tes outils. Et tu recommences, mieux.'
        ],
        b: 'Repartir avec Morel'
      },
      () => {
        Object.assign(s, {
          ch: 0,
          eur: 0,
          perso: 1200,
          pret: null,
          eq: [],
          fac: [],
          ct: [],
          ap: [],
          tva: 0,
          tvaOn: 0,
          ca: 0,
          caT: 0,
          caM: 0,
          mq: null,
          veh: null
        });
        s.rep = { n: 6, s: 6 * 3.6 };
        boOffres();
        save();
        boBureau('jour');
      }
    );
  };
}
