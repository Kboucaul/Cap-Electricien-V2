/**
 * Ma boîte : visite, devis, réception, dépannages, petits travaux
 */

/** Poste : la visite chez le client. Quatre questions seulement ; ce qu'on oublie coûte plus tard. */
function boVisite(J, fin) {
  const L = J.vis.map(k => boVi[k](J.a)),
    vu = {},
    NB = boT('ecoute') ? 5 : 4;
  boCadre(J, {
    t: 'La visite',
    h: 236,
    sc: boSvg(boArt(['cli', { n: J.cl, h: 1 }], J.F), 360, 300, 'preserveAspectRatio="xMidYMin slice"')
  });
  let der = J.q;
  const dess = () => {
    const n = Object.keys(vu).length;
    boPa(
      `<blockquote class="bo-dit">${boTx(der)}</blockquote><p class="bo-cons">${n < NB ? `Tu as le temps pour <b>${NB - n} question${NB - n > 1 ? 's' : ''}</b>. Lesquelles sont utiles pour chiffrer ?` : 'Le client regarde sa montre. La visite est finie.'}</p><div class="bo-r serre">${L.map((q, i) => `<button data-i="${i}" class="${vu[i] ? 'ok' : ''}"${vu[i] || n >= NB ? ' disabled' : ''}>${esc(q[0])}</button>`).join('')}</div>${n >= NB ? '<button class="btn y bo-go" id="bgo">Rentrer faire le devis</button>' : ''}`
    );
    $$('[data-i]').forEach(
      b =>
        (b.onclick = () => {
          const i = +b.dataset.i;
          vu[i] = 1;
          der = L[i][1];
          fxSound('pop');
          dess();
        })
    );
    if ($('#bgo'))
      $('#bgo').onclick = () => {
        const ut = L.map((q, i) => [q, i]).filter(([q]) => q[2]),
          ou = ut.filter(([, i]) => !vu[i]),
          su = L.filter((_, i) => vu[i]).map(q => q[4]);
        J.su = su;
        const E = ou.map(([q]) => q[3]).filter(Boolean),
          tot = Math.min(NB, ut.length),
          n2 = ut.length - ou.length;
        J.oubli = ou.map(([q]) => q[4]);
        if (n2 < tot)
          ou.slice(0, 2).forEach(
            ([q]) => q[3] && prFaute('devis', { p: 'La visite', q: `Question oubliée : ${q[0]}`, x: q[3] })
          );
        boPa(
          `<h2 class="bo-q">${n2 >= tot ? 'Rien d’important ne t’a échappé' : 'Une question utile a manqué'}</h2>${E.map(m => `<div class="bo-fb ko"><p>${boTx(m)}</p></div>`).join('') || '<div class="bo-fb ok"><p>Tu sais ce qu’il faut pour chiffrer juste.</p></div>'}<button class="btn y bo-go" id="bgo">Continuer</button>`
        );
        fxSound(n2 >= tot ? 'ok' : 'ko');
        $('#bgo').onclick = () => fin({ n: Math.max(0.3, n2 / tot), h: Math.min(2, E.length), x: [] });
      };
  };
  dess();
}

/** Poste : le devis. Heures, prix, TVA, conditions. Le client compare avec le prix du marché. */
function boDevis(J, fin) {
  const s = boS(),
    m = boMat(J),
    D =
      J.dv ||
      (J.dv = {
        h: Math.max(1, Math.round(J.h * pick([0.5, 0.6, 1.5]) * 2) / 2),
        k: 1.35,
        tv: null,
        ac: 0,
        ex: 0
      }),
    pro = J.a.pro,
    age = (J.su || []).includes('age') || pro,
    vrai = J.tva != null ? J.tva : pro && J.ty !== 'immeuble' ? 0.2 : J.a.neuf ? 0.2 : 0.1;
  let msg = null,
    err = 0;
  boCadre(J, { t: 'Le devis' });
  $('#bsc').remove();
  const ht = () => m * D.k + D.h * s.th + s.dp,
    dess = () => {
      const T = ht(),
        tv = boTva(),
        mar = T - m - s.dp * 0.5 - D.h * 14;
      boPa(
        `<div class="bo-dv"><header><b>${esc(s.mq ? s.mq.n : 'Morel Électricité')}</b><span>Devis pour ${esc(J.cl)}</span></header>
 <details><summary>Matériel <b>${boE(m * D.k)}</b></summary><ul>${J.mat.map(([k, n]) => `<li>${esc(BO_MAT[k][0])}<span>${n} × ${fr(rd(BO_MAT[k][1] * D.k, 2), 2)} €</span></li>`).join('')}</ul></details>
 <div class="bo-st"><span>Coefficient sur l’achat<small>acheté ${boE(m)}</small></span><div><button data-v="k-" aria-label="Moins">−</button><b>× ${fr(D.k, 2)}</b><button data-v="k+" aria-label="Plus">+</button></div></div>
 <div class="bo-st"><span>Heures prévues<small>à ${s.th} € de l’heure</small></span><div><button data-v="h-" aria-label="Moins">−</button><b>${fr(D.h, 1)} h</b><button data-v="h+" aria-label="Plus">+</button></div></div>
 <div class="bo-st"><span>Déplacement</span><div><b>${boE(s.dp)}</b></div></div>
 <div class="bo-lig"><span>TVA${age ? `<small>${pro ? 'client professionnel' : J.a.neuf ? 'logement livré l’an dernier' : 'logement ancien'}${J.tva != null ? ', borne de recharge' : ''}</small>` : '<small>âge du logement inconnu</small>'}</span><div class="bo-3">${[0.055, 0.1, 0.2].map(v => `<button data-t="${v}" class="${D.tv === v ? 'on' : ''}">${fr(v * 100)} %</button>`).join('')}</div></div>
 ${tv ? '' : '<p class="bo-pt">Tu es en franchise : la TVA n’apparaît pas sur ta facture (« TVA non applicable, article 293 B du CGI »). Choisis quand même le taux qui s’appliquerait.</p>'}
 <div class="bo-tot"><span>Total HT</span><b>${boE(T)}</b></div>${tv && D.tv != null ? `<div class="bo-tot pe"><span>Total TTC</span><b>${boE(T * (1 + D.tv))}</b></div>` : ''}
 <div class="bo-lig"><span>Acompte à la commande</span><div class="bo-3">${[0, 0.3, 0.5].map(v => `<button data-a="${v}" class="${D.ac === v ? 'on' : ''}">${v ? v * 100 + ' %' : 'aucun'}</button>`).join('')}</div></div>
 ${pro ? '' : `<label class="bo-ck"><input type="checkbox" id="bex"${D.ex ? ' checked' : ''}><span>Le client demande par écrit de commencer sans attendre la fin des 14 jours de rétractation</span></label>`}
 <p class="bo-pt">Il te resterait environ <b>${boE(Math.max(0, mar))}</b> avant charges si tu tiens tes ${fr(D.h, 1)} heures.</p></div>${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : ''}<button class="btn y bo-go" id="bgo"${D.tv == null ? ' disabled' : ''}>${D.tv == null ? 'Choisis la TVA' : 'Envoyer le devis'}</button>`
      );
      $$('[data-v]').forEach(
        b =>
          (b.onclick = () => {
            const [k, z] = b.dataset.v;
            if (k === 'k') D.k = Math.max(1, Math.min(2.2, rd(D.k + (z === '+' ? 0.05 : -0.05), 2)));
            else D.h = Math.max(0.5, D.h + (z === '+' ? 1 : -1) * (J.h > 16 ? 2 : 0.5));
            msg = null;
            fxSound('tick');
            dess();
          })
      );
      $$('[data-t]').forEach(b => (b.onclick = () => ((D.tv = +b.dataset.t), (msg = null), dess())));
      $$('[data-a]').forEach(b => (b.onclick = () => ((D.ac = +b.dataset.a), dess())));
      if ($('#bex')) $('#bex').onchange = e => (D.ex = e.target.checked ? 1 : 0);
      $('#bgo').onclick = () => {
        if (D.tv !== vrai) {
          err++;
          fxSound('ko');
          msg =
            J.tva != null
              ? 'Une borne chez un particulier, posée par une entreprise qualifiée : *5,5 %*.'
              : pro
                ? J.ty === 'immeuble'
                  ? 'Parties communes d’un immeuble d’habitation de plus de deux ans : *10 %*.'
                  : 'Client professionnel, ce n’est pas un logement : *20 %*.'
                : J.a.neuf
                  ? 'Logement achevé depuis *moins de deux ans* : le taux réduit ne s’applique pas, c’est 20 %.'
                  : 'Travaux d’amélioration dans un logement de plus de deux ans : *10 %*. À 20 %, tu fais payer ton client pour rien.';
          prFaute('devis', {
            p: 'Le devis',
            q: `TVA pour : ${J.n.toLowerCase()}`,
            toi: `${fr(D.tv * 100, 1)} %`,
            b: `${fr(vrai * 100, 1)} %`,
            x: msg
          });
          return dess();
        }
        J.dv.ht = ht();
        const q = D.h / J.h,
          x = [];
        // heures : trop peu, on travaille pour rien
        if (q < 0.8 || q > 1.4)
          prFaute('devis', {
            p: 'Le devis',
            q: 'Heures prévues',
            toi: `${fr(D.h, 1)} h`,
            b: `environ ${fr(J.h, 1)} h`,
            x:
              q < 0.8
                ? 'Tu as sous-estimé le temps : les heures en trop, c’est toi qui les offres.'
                : 'Tu as vu très large : un devis trop haut fait partir le client.'
          });
        fin({ n: Math.max(0.3, 1 - err * 0.2 - (q < 0.8 ? 0.3 : q > 1.4 ? 0.2 : 0)), h: 0, x });
      };
    };
  dess();
}
/** Réponse du client à un devis : 'oui', 'nego', 'non'. */
function boJuge(J) {
  const s = boS(),
    r = J.dv.ht / boPxM(J),
    tol =
      1.06 +
      (J.tol || 0) +
      Math.max(-0.1, (boNote() - 3.8) * 0.12) +
      (boCp('cli').n - 1) * 0.02 +
      ((s.par == null ? 50 : s.par) - 50) * 0.0012 +
      (boA('show') ? 0.05 : 0) +
      (s.veh === 'elec' ? 0.02 : 0);
  return { r, k: r <= tol ? 'oui' : r <= tol + 0.16 ? 'nego' : 'non', bas: r < 0.78 };
}

const BO_REC = [
  [
    'Le client demande : « À quoi sert ce bouton T ? »',
    '« À vérifier que le différentiel coupe. Appuyez dessus de temps en temps. »',
    '« C’est réservé aux professionnels. »',
    '« À remettre le courant. »',
    'Un client qui *sait se servir de son tableau* t’appelle moins, et mieux.',
    ['prise', {}]
  ],
  [
    'Que remets-tu avant de partir ?',
    'La facture, les notices, le schéma à jour et les valeurs mesurées',
    'Ta carte de visite',
    'Rien, il n’a rien demandé',
    'Les *valeurs mesurées* prouvent que ton travail était bon le jour où tu es parti.',
    [
      'plaque',
      {
        t: 'DOSSIER CLIENT',
        l: [
          ['Facture', 'oui'],
          ['Notices', 'oui'],
          ['Schéma', 'oui', 1],
          ['Mesures', 'oui', 1]
        ]
      }
    ]
  ],
  [
    'Le client veut signer la réception avec une *réserve* : une plaque de finition est rayée.',
    'La noter, donner une date, revenir la changer',
    'Refuser la réserve',
    'Lui dire que ça ne se voit pas',
    'Une réserve levée à la date promise vaut *mieux qu’une publicité*.',
    ['cli', { n: 'Mme Delorme' }]
  ],
  [
    'Le client demande combien de temps tes travaux sont *garantis*.',
    '« Un an pour tout, deux ans pour les équipements, dix ans si l’ouvrage devient inutilisable ou dangereux. »',
    '« Trois mois. »',
    '« Tant que je suis dans le quartier. »',
    'Parfait achèvement : *1 an*. Bon fonctionnement : *2 ans*. Décennale : *10 ans*.',
    ['cli', { n: 'M. Tessier' }]
  ],
  [
    'Il reste des chutes de gaines, des cartons, des gravats.',
    'Tout remporter et trier au dépôt',
    'Les laisser dans sa poubelle',
    'Les pousser derrière la haie',
    'Les déchets de chantier sont *à ta charge*. Le devis doit même dire où ils partent.',
    ['cli', { n: 'Mme Colas' }]
  ],
  [
    'Le client te demande : « Et si ça saute dans un mois ? »',
    '« Vous m’appelez. En attendant : tout baisser, réarmer, remonter un par un. »',
    '« Ça ne sautera pas. »',
    '« Vous mettez un plus gros disjoncteur. »',
    'Lui apprendre *la méthode* : au téléphone, elle fera la moitié du diagnostic.',
    ['disj', { c: 'C20' }]
  ]
];
/** Poste : la réception. Une question du client, puis le bilan du chantier. */
function boRecep(J, fin) {
  boQuest(J, { ...boQ(pick(BO_REC)), d: 'cli' }, ok => fin({ n: ok ? 1 : 0.4, h: 0, x: [] }), {
    t: 'Réception',
    go: 'Facture et débriefing'
  });
}

// ---------- dépannages ----------
/** Pannes proposées selon l'expérience : les plus simples d'abord. */
function boPannes() {
  const s = boS(),
    F = FAULTS.map(f => f.k),
    fac = [
      'lampe',
      'inter',
      'cc_app',
      'surch',
      'fuite_app',
      'linky',
      'reseau',
      'four',
      'open_L',
      'borne',
      'disj_faible',
      'cethermo'
    ],
    n = s.st.dep;
  return n < 4
    ? fac
    : n < 9
      ? F.filter(k => !['npe', 'cumul', 'ncross', 'pique', 'id_amont'].includes(k))
      : F;
}
/** Une panne du simulateur. fin({ ok, note, h }) */
function boPanne(ap, fin) {
  const S0 = { ...sosS() },
    st = newSim({ k: ap.p });
  st.gr = ri(0, 97);
  st.H.client = ap.cl;
  st.jeu = 1;
  // le flair : quatre pannes impossibles déjà barrées dans le carnet
  if (S.bo && boT('flair')) st.ec = shuf(FAULTS.filter(z => z.k !== ap.p).map(z => z.k)).slice(0, 4);
  const rev = () => {
    const a = sosS(),
      n = a.n - S0.n;
    if (!n) return fin({ ok: false, note: 0, ab: 1 });
    fin({
      ok: a.ok > S0.ok,
      note: a.som - S0.som,
      h: 1.5,
      saf: [...new Set(st.safety || [])],
      aban: st.aban
    });
  };
  go(() => sosRun(st, rev));
}
/** Prix des pièces d'un dépannage, selon la famille de panne. */
const boPiece = p => {
  const f = FAULTS.find(x => x.k === p);
  return (
    {
      Différentiel: ['id_hs', 'id_amont'].includes(p) ? 84 : 18,
      Disjoncteur: p === 'disj_faible' ? 14 : 12,
      Prises: 16,
      Éclairage: p === 'tlbob' || p === 'tlcont' ? 27 : 11,
      'Chauffe-eau et cuisson': p === 'ceres' || p === 'cefuite' ? 58 : p === 'plaque' ? 12 : 22,
      'Panne générale': 0
    }[f.fam] || 0
  );
};

// ---------- petits travaux ----------
/** Trois questions rapides tirées des cours, comme les petites tâches d'une journée. */
function boRapide(o, fin) {
  const J = { n: o.n, quit: () => fin({ q: 1 }) },
    id = o.m,
    L = shuf(
      (id
        ? MODS.filter(m => id.includes(m.id))
        : MODS.filter(
            m =>
              [
                'protections',
                'cables',
                'eclairage',
                'logement',
                'pieces',
                'tableau',
                'securite',
                'depannage',
                'mesures',
                'schemas'
              ].includes(m.id) &&
              (isPro() || ORDER.slice(0, FREE.modules).includes(m.id))
          )
      ).flatMap(m => m.ex.filter(e => ['qcm', 'vf'].includes(e.k)))
    )
      .sort((a, b) => ((S.items[a.id] || {}).b || 0) - ((S.items[b.id] || {}).b || 0) + Math.random() - 0.5)
      .slice(0, o.k || 3);
  let i = 0,
    bon = 0;
  const pas = () => {
    if (i >= L.length) return fin({ bon, n: L.length });
    const it = L[i];
    boCadre(J, { t: `${o.t}, ${i + 1} sur ${L.length}` });
    $('#bsc').remove();
    boPa(
      `${o.sc ? `<p class="bo-qui">${esc(o.sc[i % o.sc.length])}</p>` : ''}<div id="sqx"></div><div id="sqf"></div>`
    );
    R[it.k](it, $('#sqx'), r => {
      rec(it, r);
      if (r) bon++;
      fxSound(r ? 'ok' : 'ko');
      $('#sqf').innerHTML =
        `<div class="fb ${r ? 'ok' : 'ko'}">${explainHTML(it, r, '')}</div><button class="btn y bo-go" id="bgo">Suite</button>`;
      $('#bgo').onclick = () => (i++, pas());
      $('#bgo').scrollIntoView({ block: 'nearest' });
    });
  };
  go(pas);
}
