/**
 * Ma boîte : le déroulé d'un chantier, le retour en garantie, l'équipe, le dépôt, les comptes, les paliers
 */
function boOuvre(c) {
  const s = boS();
  if (!c) return boBureau('jour');
  const J = boJ(c);
  if (c.et === 'att')
    return boDit(
      {
        art: ['cli', { n: c.cl, h: 1 }],
        qui: c.cl,
        t: 'Le client réfléchit à ton devis.',
        x: [`${boE(c.dv.ht)} hors taxes. Réponse ${boDans(c.rep)}.`],
        b: 'Retour au bureau'
      },
      () => boBureau('jour')
    );
  if (c.et === 'del')
    return boDit(
      {
        qui: s.eq.find(e => (c.eq || []).includes(e.id))?.p || 'L’équipe',
        t: '« Ça avance, patron. »',
        x: [`*${J.n}*, chez ${c.cl}. Fini ${boDans(c.fin)}.`],
        b: 'Retour au bureau'
      },
      () => boBureau('jour')
    );
  if (c.et === 'sig') {
    if (c.deb > s.t)
      return boDit(
        {
          art: ['cli', { n: c.cl, h: 1 }],
          qui: c.cl,
          t: 'Devis signé !',
          x: [
            `Contrat signé chez le client : il a *14 jours* pour changer d’avis. Tu commences ${boDans(c.deb)}.`,
            'La prochaine fois, propose-lui de demander par écrit un démarrage immédiat, s’il est pressé.'
          ],
          b: 'Retour au bureau'
        },
        () => boBureau('jour')
      );
    // une équipe libre peut le faire sans toi
    const E = s.ch >= 2 && !c.moi ? s.eq.filter(e => !e.oc && e.k !== 'app') : [];
    if (E.length && c.mat == null) return boQuiFait(c, J, E);
    if (c.mat == null) {
      c.mat = boR(boPrix(boMat(J)));
      boAchat(`Matériel, ${c.cl}`, c.mat);
      if (c.dv.ac)
        boVend(
          `Acompte, ${c.cl}`,
          c.dv.ht * c.dv.ac,
          J.tva != null ? J.tva : J.a.pro && c.ty !== 'immeuble' ? 0.2 : J.a.neuf ? 0.2 : 0.1,
          0
        );
    }
    c.et = 'on';
    save();
  }
  boEtape(c, J);
}
/** Un chantier signé, une équipe : qui le fait ? */
function boQuiFait(c, J, E) {
  const s = boS(),
    ap = s.eq.find(e => e.k === 'app' && !e.oc),
    paye = () => {
      c.mat = boR(boPrix(boMat(J)));
      boAchat(`Matériel, ${c.cl}`, c.mat);
      if (c.dv.ac)
        boVend(
          `Acompte, ${c.cl}`,
          c.dv.ht * c.dv.ac,
          J.tva != null ? J.tva : J.a.pro && c.ty !== 'immeuble' ? 0.2 : J.a.neuf ? 0.2 : 0.1,
          0
        );
    };
  app.innerHTML = `<div class="bo-at"><header class="bo-h"><button class="bo-x" id="bx" aria-label="Retour">${ic('x')}</button><div><b>Qui fait ce chantier ?</b><small>${esc(J.n)}, ${esc(c.cl)}</small></div></header><div class="bo-sc" style="aspect-ratio:360/250">${chSvg(J, 0)}</div><div class="bo-pa"><button class="bo-pe" id="bmo"><i>${ic('user')}</i><span><b>Moi</b><small>Tu mènes chaque étape. Tu contrôles tout, et tu apprends</small></span></button>${E.map(
    e =>
      `<button class="bo-pe" data-q="${e.id}"><i class="tete">${eqTete(e)}</i><span><b>${esc(e.p)}${ap ? ` et ${esc(ap.p)}` : ''}</b><small>${['', 'Débute : le client risque de le voir', 'Correct, à surveiller', 'Solide', 'Très solide', 'Aussi bien que toi'][e.niv]}. Environ ${(n => (n < 2 ? 'une demi-journée' : n < 3 ? 'une journée' : `${Math.ceil(n / 2)} jours`))(boDuree(J, ap ? [e, ap] : [e]))}</small></span></button>`
  ).join('')}</div></div>`;
  scrollTo(0, 0);
  $('#bx').onclick = () => boBureau('jour');
  $('#bmo').onclick = () => ((c.moi = 1), boOuvre(c));
  $$('[data-q]').forEach(
    b =>
      (b.onclick = () => {
        paye();
        boConfie(c, J, [E.find(e => e.id === +b.dataset.q), ...(ap ? [ap] : [])]);
      })
  );
}
/** Le visage d'un salarié. */
const eqTete = e => {
  const k = Object.keys(HI_PERSO).find(k => HI_PERSO[k].n === e.p);
  return k ? hiTete(k, e.mor > 45 ? 'c' : 'i') : pnjSvg((e.f ? 'Mme ' : 'M. ') + e.p, e.mor > 55 ? 1 : 0);
};
/** Lance l'étape en cours. */
function boEtape(c, J) {
  const s = boS(),
    p = J.ph[c.ip];
  if (!p) return boFinCt(c, J);
  const k = p[0].replace(/\d$/, '');
  J.ip = c.ip;
  J.np = J.ph.length;
  // tout ce qui se passe pendant l'étape nourrit le débriefing du chantier
  if (!c.ft) ((c.ft = []), (c.p0 = prPhoto()));
  PR_C = c.ft;
  PR_DANG = 0;
  J.quit = () => (save(), boBureau('jour'));
  const fin = r => {
    c.nt.push([k, rd(r.n, 2)]);
    if (PR_DANG) c.dang = 1;
    // vouloir toucher sans preuve d'absence de tension : la note de sécurité s'en ressent
    if (PR_PH[k])
      prNote(
        k === 'at' && J.at !== 'rj' ? 'norme' : PR_PH[k],
        k === 'secu' && PR_DANG ? 0.1 : r.n,
        k === 'secu' ? 1.4 : 1
      );
    c.h += r.h || 0;
    c.x.push(...(r.x || []));
    if (J.pos) c.pos = J.pos;
    if (J.su) c.su = J.su;
    if (J.dv) c.dv = J.dv;
    if (r.rate && r.rate.length) c.rate = r.rate;
    c.ip++;
    save();
    if (k === 'devis' && s.ch) return boEnvoie(c, J);
    // le temps passe à la fin des étapes qui prennent la demi-journée
    let d = p[1];
    if (d && s.ch > 1 && d > 1 && s.eq.some(e => e.k !== 'app' && !e.oc)) d = Math.ceil(d / 2);
    if (d && s.out.includes('rain') && k === 'pass') d = Math.max(0, d - 1);
    if (d && ((boT('rapide') && k === 'banc') || (boT('modele') && (k === 'tab' || k === 'at')))) d--;
    if (!d) return go(() => boEtape(c, J));
    boApres(d * (s.ch ? 1 : 2), () => boPause(c, J, r));
  };
  const nQ = n => {
    // situations : dans les familles du chantier, jamais deux fois de suite les mêmes
    const vu = s.vuS || (s.vuS = []),
      P = BO_CH[c.ty].g.flatMap(g => BO_SIT[g].map((q, i) => [g + i, q, PR_SI[g]])),
      L = [...shuf(P.filter(q => !vu.includes(q[0]))), ...shuf(P.filter(q => vu.includes(q[0])))].slice(0, n);
    L.forEach(q => vu.push(q[0]));
    if (vu.length > 40) vu.splice(0, vu.length - 40);
    return L.map(q => ({ ...boQ(q[1]), d: prDom(boQ(q[1]), q[2] || 'norme') }));
  };
  const lance = {
    visite: () => boVisite(J, fin),
    etude: () => boQuests(J, J.etu, fin, { t: 'Étude' }),
    devis: () => boDevis(J, fin),
    camion: () => boCamion(J, fin),
    secu: () => {
      // de temps en temps, l'étiquette du tableau ment
      const A = J.tb.L.flat().filter(m => m.k !== 'id' && m.k !== J.tb.c && m.k !== 'g');
      if (c.pi === undefined)
        c.pi = J.tb.c !== 'g' && A.length && Math.random() < 0.3 && !boT('reper') ? pick(A).k : null;
      J.piege = c.pi;
      boSecu(J, r => {
        if (r.n > 0.9) s.st.sec = Math.max(0, s.st.sec - 1);
        fin(r);
      });
    },
    impl: () => boImpl(J, fin),
    pass: () => boPassage(J, fin),
    fils: () => boFils(J, fin),
    brn: () => boBornes(J, fin),
    sit: () => boQuests(J, nQ(2), fin, { t: 'Imprévu' }),
    banc: () => {
      const cid = p[0] === 'banc2' && J.cir2 ? J.cir2 : J.cir;
      boAtelier(
        J,
        rev => bacOpen(bacFromCircuit(cid, false), rev, false, { atelier: cid, list: [cid] }),
        fin,
        {
          t: 'Câblage',
          non: `Le montage « ${CIRCUITS[cid].t} » n’est pas encore conforme. Dans l’atelier, touche Vérifier pour lancer les essais.`
        }
      );
    },
    tab: () => boTablo(J, fin),
    at: () =>
      J.at === 'rj'
        ? boAtelier(J, rev => rjView(rev), fin, {
            t: 'Prise réseau',
            non: 'La prise RJ45 n’est pas raccordée.'
          })
        : boAtelier(J, rev => tabBuild(mkBrief(), rev), fin, {
            t: 'Le nouveau tableau',
            non: 'Le tableau n’est pas validé.'
          }),
    ctl: () => {
      if (!c.def) {
        const K = J.ctl.map(q => q.k),
          mau = z => (c.nt.filter(n => n[0] === z).some(n => n[1] < 0.6) ? 1 : 0),
          D = new Set();
        if (Math.random() < 0.6) D.add(pick(K));
        if ((mau('banc') || mau('brn')) && K.includes('terre')) D.add('terre');
        if ((mau('pass') || mau('fils')) && K.includes('isol')) D.add('isol');
        if (mau('tab') && K.includes('dif')) D.add('dif');
        c.def = [...D].slice(0, 2);
      }
      J.def = [...c.def];
      boControle(J, fin);
    },
    niv: () => boNiveau(J, fin),
    den: () => boSerre(J, fin),
    net: () => boNettoie(J, fin),
    fin: () => boRecep(J, fin)
  }[k];
  // l'atelier de câblage s'annonce : on sait ce qu'on va monter
  if (k === 'banc' || k === 'at') {
    const cid = p[0] === 'banc2' && J.cir2 ? J.cir2 : J.cir;
    boCadre(J, {
      t: k === 'banc' ? 'Câblage' : J.at === 'rj' ? 'Prise réseau' : 'Le nouveau tableau',
      sc: boSvg(
        boArt(k === 'banc' ? ['moi', {}] : J.at === 'rj' ? ['rj', {}] : ['disj', { c: 'C20' }], J.F),
        360,
        300,
        'preserveAspectRatio="xMidYMin slice"'
      ),
      h: 236
    });
    boPa(
      k === 'banc'
        ? `<h2 class="bo-q">${esc(CIRCUITS[cid].t)}</h2><p class="bo-cons">${esc(CIRCUITS[cid].but)}</p><p class="bo-cons">Tire les fils de borne à borne, essaie, puis touche <b>Vérifier</b> pour lancer les essais. Une fois conforme, reviens au chantier.</p><button class="btn y bo-go" id="bgo">Câbler</button>`
        : `<h2 class="bo-q">${J.at === 'rj' ? 'Raccorde la prise en T568B' : 'Compose le tableau, puis fais-le valider'}</h2><p class="bo-cons">Quand c’est bon, reviens au chantier avec la flèche de retour.</p><button class="btn y bo-go" id="bgo">C’est parti</button>`
    );
    $('#bgo').onclick = lance;
    return;
  }
  lance();
}
/** Fin d'une demi-journée de chantier. */
function boPause(c, J, r) {
  const s = boS();
  chTableau(
    c,
    J,
    r,
    () => (s.ct.includes(c) ? go(() => boEtape(c, J)) : boBureau('jour')),
    () => boBureau('jour')
  );
}
/** Le devis part chez le client. */
function boEnvoie(c, J) {
  const s = boS(),
    r = boJuge(J);
  c.et = 'att';
  c.rep = s.t + ri(1, 4);
  c.jg = r.k;
  c.rt = rd(r.r, 2);
  boDit(
    {
      art: ['cli', { n: c.cl, h: 1 }],
      qui: c.cl,
      t: '« Je regarde ça et je vous réponds. »',
      x: [
        `Devis envoyé : *${boE(c.dv.ht)}* hors taxes. ${r.bas ? 'Entre nous, tu es très bas : tiens tes heures.' : ''}`
      ],
      b: 'Retour au bureau'
    },
    () => boApres(1)
  );
}
/** Réponse à un devis : renvoie l'événement à montrer. */
function boReponse(c) {
  const s = boS(),
    J = boJ(c),
    pro = J.a.pro,
    signe = () => {
      c.et = 'sig';
      c.deb = pro || c.dv.ex ? s.t : s.t + 20;
    };
  c.rep = 1e9;
  if (c.jg === 'oui') {
    signe();
    return {
      k: 'dit',
      o: {
        art: ['cli', { n: c.cl, h: 1 }],
        qui: c.cl,
        t: '« C’est d’accord, on y va ! »',
        x: [
          `Devis signé : *${boE(c.dv.ht)}* hors taxes.`,
          c.deb > s.t
            ? 'Signé à son domicile : 14 jours de rétractation avant de commencer.'
            : pro
              ? 'Client professionnel : il paiera à 30 jours.'
              : 'Il t’a demandé par écrit de commencer tout de suite.'
        ]
      }
    };
  }
  if (c.jg === 'nego') {
    const p = Math.round(((c.dv.ht * 0.9) / 10) * 1) * 10;
    return {
      k: 'dit',
      o: {
        art: ['cli', { n: c.cl, h: 0 }],
        qui: c.cl,
        t: `« J’ai un autre devis à ${boE(p)}. Vous pouvez faire un effort ? »`,
        x: [
          'Baisser le prix, c’est travailler le même temps pour moins. Tu peux aussi expliquer ce que ton prix contient.'
        ],
        b: `Accepter ${boE(p)}`,
        b2: 'Expliquer mon prix'
      },
      f: oui => {
        if (oui) {
          c.dv.ht = p;
          signe();
          return toast('Signé');
        }
        // expliquer marche mieux quand on sait parler et qu'on est bien noté
        if (
          Math.random() <
          0.25 + (boT('nego') ? 0.25 : 0) + boCp('cli').n * 0.09 + Math.max(0, boNote() - 3.5) * 0.2
        ) {
          signe();
          toast('Il a compris, et il signe à ton prix');
          boXp({ cli: 12 });
        } else {
          s.ct = s.ct.filter(x => x !== c);
          toast('Il a choisi l’autre artisan');
        }
      }
    };
  }
  s.ct = s.ct.filter(x => x !== c);
  return {
    k: 'dit',
    o: {
      art: ['cli', { n: c.cl, h: 0 }],
      qui: c.cl,
      t: '« Merci, mais c’est trop cher pour nous. »',
      x: [
        `Ton prix est environ *${Math.round((c.rt - 1) * 100)} % au-dessus* de ce qui se pratique pour ce travail. Regarde tes heures, ton coefficient, ton taux horaire.`
      ]
    }
  };
}
/** Bilan d'un chantier : note, facture, retour éventuel. */
function boFinCt(c, J) {
  const s = boS(),
    PD = {
      banc: 3,
      brn: 2,
      ctl: 3,
      secu: 2,
      tab: 2,
      at: 3,
      impl: 2,
      pass: 1.5,
      etude: 1.5,
      sit: 1.5,
      fin: 1,
      camion: 1,
      fils: 1,
      niv: 1,
      den: 1.5,
      net: 0.5,
      visite: 1,
      devis: 0.5
    },
    sp = c.nt.reduce((a, [k]) => a + (PD[k] || 1), 0),
    q = c.nt.reduce((a, [k, n]) => a + n * (PD[k] || 1), 0) / sp,
    et = Math.max(
      1,
      Math.min(
        5,
        1.6 + q * 3.5 - Math.min(0.8, c.h * 0.08) + (boT('propre') ? 0.2 : 0) + (boT('pedago') ? 0.1 : 0)
      )
    ),
    T = BO_CH[c.ty],
    AV =
      et >= 4.6
        ? [
            'Ponctuel, propre, et il explique. On le garde précieusement.',
            'Un travail d’orfèvre. Même les boîtes sont d’équerre.',
            'Il a tout mesuré devant moi. Je dors tranquille.'
          ]
        : et >= 3.7
          ? ['Bon travail, merci.', 'Un peu long, mais c’est bien fait.']
          : ['Il a fini par y arriver.', 'Des hésitations, et de la poussière.'];
  s.ct = s.ct.filter(x => x !== c);
  s.st.ch++;
  s.st.ok++;
  const xp = {};
  for (const [k, v] of Object.entries(T.cp)) xp[k] = v * (0.5 + q);
  xp.cli = (xp.cli || 0) + 8;
  if (s.ch) xp.ges = (xp.ges || 0) + 8;
  boXp(xp);
  boAvis(et);
  const av = pick(AV);
  boLivre(c.cl, et, av, 1, T.n);
  if (c.rate && c.rate.length)
    s.sav = [...(s.sav || []), { t: s.t + ri(14, 34), cl: c.cl, ty: c.ty, sd: c.sd, r: c.rate[0] }];
  bump(true, 30 + Math.round(q * 40));
  if (!s.ch) {
    const pr = Math.round(20 + q * 45);
    s.pri = (s.pri || 0) + (pr || Math.round(20 + q * 45));
    save();
    app.innerHTML = `<div class="bo-at bo-fact"><div class="bo-sc ch-fin">${chSvg(J, 5)}</div><div class="bo-fa"><small>Morel Électricité</small><h2>Chantier terminé</h2><p>${esc(J.n)}, ${esc(c.cl)}</p><p class="bo-av2"><span>${'★'.repeat(Math.round(et))}${'☆'.repeat(5 - Math.round(et))}</span> ${fr(rd(et, 1))} sur 5</p><blockquote>« ${esc(av)} »</blockquote></div><p class="bo-par">Prime de chantier : <b>${boE(Math.round(20 + q * 45))}</b>, sur ta prochaine paie.</p><button class="btn y bo-go" id="bgo">Débriefing</button></div>`;
    scrollTo(0, 0);
    if (et >= 4) fxConfetti($('.bo-fa'), 50);
    fxSound('win');
    $('#bgo').onclick = () => prFinChantier(c, J, et, () => boApres(1));
    return;
  }
  const tx = J.tva != null ? J.tva : J.a.pro && c.ty !== 'immeuble' ? 0.2 : J.a.neuf ? 0.2 : 0.1,
    reste = c.dv.ht * (1 - c.dv.ac),
    ttc = boVend(`${T.n}, ${c.cl}`, reste, tx, J.a.pro ? 40 : 0),
    hr = J.h * (1 + c.h * 0.05) * (1.25 - boCp('cab').n * 0.07),
    mg = c.dv.ht - c.mat;
  if (c.dv.ht >= 5000 && et >= 3.8) s.st.gros = 1;
  save();
  boFacture(
    {
      t: 'Chantier réceptionné',
      cl: `${J.n}, ${c.cl}`,
      L: [['Montant du devis', c.dv.ht], ...(c.dv.ac ? [['Acompte déjà reçu', -c.dv.ht * c.dv.ac]] : [])],
      ht: reste,
      tx,
      ttc,
      nt: et,
      av,
      sc: chSvg(J, 5),
      b: 'Encaisser, puis débriefing',
      x: `Matériel : ${boE(c.mat)}. Il reste ${boE(mg)} pour environ ${fr(Math.round(hr))} heures de travail : *${boE(mg / hr)} de l’heure*, avant tes charges.${J.a.pro ? ' Client professionnel : paiement à 30 jours.' : ''}`
    },
    () => prFinChantier(c, J, et, () => boApres(1))
  );
}
/** Un défaut laissé passer aux contrôles revient. */
function boSav(a) {
  const s = boS(),
    J = boJ({ ...a, ip: 0 }),
    c = J.ctl.find(q => q.k === a.r) || J.ctl[0];
  J.ctl = [c];
  J.def = [c.k];
  J.quit = () => boBureau('jour');
  boDit(
    {
      art: ['cli', { n: a.cl, h: 0 }],
      qui: a.cl,
      t: `« ${a.q} »`,
      x: [
        'Un défaut que tes contrôles auraient dû trouver. Tu reviens *à tes frais* : c’est la garantie de parfait achèvement.'
      ],
      b: 'Reprendre les mesures'
    },
    () =>
      boControle(J, r => {
        s.ap = s.ap.filter(x => x !== a);
        const ok = !(r.rate && r.rate.length);
        const n = ok ? (boT('dossier') ? 4.2 : 3.4) : 1;
        boAvis(n);
        if (s.ch && !boT('dossier')) ((s.eur -= 85), boLg(`Retour en garantie, ${a.cl}`, -85));
        boXp({ ctl: 10 });
        boDit(
          {
            art: ['cli', { n: a.cl, h: ok ? 1 : 0 }],
            qui: a.cl,
            t: ok ? '« Au moins, il est revenu. »' : '« J’appelle quelqu’un d’autre. »',
            x: [
              ok
                ? 'Réparé, mesuré, noté. La confiance revient.'
                : 'Deux fois le même défaut : l’avis est rude.'
            ]
          },
          () => boApres(1)
        );
      })
  );
}

// ---------- paliers ----------
function boPalier() {
  const s = boS();
  if (s.ch === 0) return boCreer();
  if (s.ch === 1)
    return boDit(
      {
        art: ['cli', { n: 'M. Delmas', h: 1 }],
        qui: 'M. Delmas, ta banque',
        t: 'Votre micro-entreprise est devenue trop petite pour vous.',
        x: [
          'Au-delà de *83 600 €* par an, ce régime s’arrête. Et pour embaucher, il vous faut une vraie société.',
          'Ce qui change : la *TVA* sur toutes tes factures, un expert-comptable, un local, l’impôt sur les bénéfices. Et des *salariés* : tu n’es plus seul.'
        ],
        b: 'Créer ma société',
        b2: 'Pas encore'
      },
      oui => {
        if (!oui) return boBureau('jour');
        s.ch = 2;
        s.okB = s.st.ok;
        s.hT = 0;
        s.pos = null;
        s.eur -= 1200;
        boLg('Création de la société : statuts, greffe, annonce', -1200);
        s.moi = 1900;
        s.st.tel = 0;
        fxSound('win');
        save();
        boDit(
          {
            qui: s.mq.n,
            t: 'Te voilà patron.',
            x: [
              'Un local, une enseigne qu’on voit de la route. Et un onglet *Équipe* : c’est là que tu recrutes.',
              'Tes salariés vont t’appeler du chantier. Réponds juste : *ils feront ce que tu dis*.'
            ]
          },
          () => boBureau('eq')
        );
      }
    );
  if (s.ch === 2) {
    const lou = s.eq.find(e => e.p === 'Lou') || s.eq.find(e => e.k === 'app') || s.eq[0];
    return boDit(
      {
        art: ['cli', { n: 'Mme Morel', h: 1 }],
        qui: 'Mme Morel',
        t: 'Je pose la caisse à outils. Cette fois, c’est vrai.',
        x: [
          'Trente-sept ans de métier, et deux genoux en mauvais état. Mes clients demandent *à qui je les laisse*. J’ai dit ton nom.',
          `Un conseil : la dernière chose qu’un bon artisan construit, c’est *celui qui le remplace*. Regarde ${lou.p}.`
        ],
        b: 'Merci pour tout, Mireille'
      },
      () => {
        s.ch = 3;
        s.hT = s.t + 1;
        s.lou = lou.id;
        lou.x = lou.x || 0;
        for (const n of [5, 4.7, 4.8, 4.5]) boAvis(n);
        for (let i = 0; i < 2; i++) boPlus();
        fxSound('win');
        save();
        boDit(
          {
            qui: 'La clientèle Morel est à toi',
            t: 'Quatre nouvelles demandes sur ton bureau.',
            x: [
              `Ton dernier objectif : faire de *${lou.p}* un vrai compagnon. Plus tu lui expliques, plus vite ça vient.`
            ]
          },
          () => boBureau('jour')
        );
      }
    );
  }
  const l = s.eq.find(e => e.id === s.lou) || { p: 'Lou' };
  boDit(
    {
      qui: `${BO_CHAP[3][0]}, ${boDate2()}`,
      t: `« ${s.nom}, c’est quoi, le secret ? » demande ${l.p}, les clés à la main.`,
      x: [
        `« *On ne touche à rien sans avoir vérifié l’absence de tension.* » Tu souris. C’était la première phrase, il y a ${boMois()} mois.`,
        `Ton entreprise : ${boE(s.caT || 0)} facturés, ${s.st.dep} pannes réparées, ${s.st.ch} chantiers, une note de ${fr(rd(boNote(), 1))}. Et quelqu’un pour continuer.`
      ],
      b: 'Transmettre l’entreprise',
      b2: 'Rester encore un peu'
    },
    oui => {
      if (oui) {
        s.fini = 1;
        bump(true, 500);
        save();
        return boScene(
          { id: 'fin', t: 'Quelques années plus tard', dec: 'depot', L: hiFin(s) },
          () => (
            setTimeout(() => fxConfetti(app, 160), 60),
            boDit(
              {
                qui: 'Carrière accomplie',
                t: `De salarié à patron, et de patron à maître.`,
                x: [
                  'Tu peux continuer à prendre des missions, autant que tu veux. Ou recommencer une nouvelle carrière, depuis l’onglet Progrès.'
                ],
                b: 'Retour au bureau'
              },
              () => boBureau('moi')
            )
          ),
          { libre: 1 }
        );
      }
      boBureau('jour');
    }
  );
}
/** Création de la micro-entreprise : les démarches dans l'ordre, l'enseigne, l'équipement. */
function boCreer() {
  const s = boS(),
    J = { n: 'Création d’entreprise', quit: () => boBureau('jour') },
    Q = [
      {
        q: 'Qu’est-ce qui te donne *le droit* d’exercer comme électricien à ton compte ?',
        r: [
          'Un CAP, ou trois ans d’expérience dans le métier',
          'Rien de particulier, il suffit de s’inscrire',
          'Une carte professionnelle de la mairie'
        ],
        x: 'L’électricité est une activité *réglementée* : un diplôme (CAP, BP…) ou trois ans d’expérience. Tu as les deux.'
      },
      {
        q: 'Quelle assurance dois-tu avoir *avant le premier chantier* ?',
        r: [
          'La décennale et la responsabilité civile professionnelle',
          'L’assurance du camion suffit',
          'Aucune, tu verras après les premières factures'
        ],
        x: 'La *décennale* couvre dix ans tes travaux de construction, la *RC pro* les dégâts que tu causes. Leurs références figurent sur tes devis et factures.'
      },
      {
        q: 'Où s’inscrit-on ?',
        r: ['Sur le guichet unique des entreprises, en ligne', 'À la préfecture', 'Chez le grossiste'],
        x: 'Une seule porte d’entrée : le *guichet unique*. La micro-entreprise s’y crée gratuitement.'
      },
      {
        q: 'En micro-entreprise, tes cotisations se calculent sur :',
        r: ['Ce que tu encaisses : 21,2 %', 'Ton bénéfice', 'Un forfait identique pour tous'],
        x: '*21,2 % du chiffre d’affaires* encaissé. Même si le chantier t’a coûté cher en matériel : d’où l’importance de bien chiffrer.'
      }
    ];
  boQuests(J, Q, () => enseigne(), { t: 'Les démarches' });
  let c = BO_CO[0],
    nom = `${s.nom} Électricité`;
  const enseigne = () => {
      const s0 = { ch: s.ch, mq: s.mq, eq: s.eq, veh: s.veh };
      const vue = () => {
        Object.assign(s, { ch: 1, mq: { n: nom || 'Mon Électricité', c }, eq: [] });
        const h = boDecor();
        Object.assign(s, s0);
        return boSvg(h, 360, 200);
      };
      app.innerHTML = `<div class="bo-at"><header class="bo-h"><div><b>Ton enseigne</b><small>Elle sera sur le camion, les devis, le dépôt</small></div></header><div class="bo-sc" id="bsc" style="aspect-ratio:360/200">${vue()}</div><div class="bo-pa"><label class="bo-nom">Le nom<input id="ben" maxlength="24" value="${boAttr(nom)}" autocomplete="off"></label><div class="bo-cou">${BO_CO.map(q => `<button data-q="${q}" style="background:${q}" class="${q === c ? 'on' : ''}" aria-label="Couleur"></button>`).join('')}</div><button class="btn y bo-go" id="bgo">Choisir mon équipement</button></div></div>`;
      scrollTo(0, 0);
      $('#ben').oninput = e => {
        nom = e.target.value;
        $('#bsc').innerHTML = vue();
      };
      $$('[data-q]').forEach(
        b =>
          (b.onclick = () => {
            c = b.dataset.q;
            $$('[data-q]').forEach(z => z.classList.toggle('on', z === b));
            $('#bsc').innerHTML = vue();
          })
      );
      $('#bgo').onclick = () => equip();
    },
    C = new Set(['vat', 'caisse', 'multi']);
  let veh = 'occ';
  const equip = () => {
    const tot = [...C].reduce((a, k) => a + BO_OUT[k][1] * 1.2, 0),
      app2 = s.perso + 5000 - tot;
    app.innerHTML = `<div class="bo-at"><header class="bo-h"><div><b>L’équipement de départ</b><small>Ton épargne : ${boE(s.perso)}. Prêt possible : 5 000 €</small></div></header><div class="bo-pa"><p class="bo-cons">Sans VAT, sans outils isolés, sans multimètre, tu ne peux pas travailler. Le reste peut attendre.</p>${Object.entries(
      BO_OUT
    )
      .filter(([, o]) => o[3] === 1)
      .map(
        ([k, o]) =>
          `<label class="bo-ck gr"><input type="checkbox" data-k="${k}"${C.has(k) ? ' checked' : ''}${['vat', 'caisse', 'multi'].includes(k) ? ' disabled' : ''}><span><b>${o[0]}</b><small>${o[2]}</small></span><em>${boE(o[1] * 1.2)}</em></label>`
      )
      .join('')}<h2 class="bo-h2">Le véhicule, en location</h2>${Object.entries(BO_VEH)
      .map(
        ([k, v]) =>
          `<label class="bo-ck gr"><input type="radio" name="veh" data-v="${k}"${veh === k ? ' checked' : ''}><span><b>${v[0]}</b><small>${v[2]}</small></span><em>${boE(v[1])}/mois</em></label>`
      )
      .join(
        ''
      )}<div class="bo-tot"><span>Il te restera pour démarrer</span><b>${boE(app2)}</b></div><button class="btn y bo-go" id="bgo"${app2 < 500 ? ' disabled' : ''}>${app2 < 500 ? 'Garde au moins 500 €' : 'Ouvrir l’entreprise'}</button></div></div>`;
    $$('[data-k]').forEach(
      b => (b.onchange = () => (b.checked ? C.add(b.dataset.k) : C.delete(b.dataset.k), equip()))
    );
    $$('[data-v]').forEach(b => (b.onchange = () => ((veh = b.dataset.v), equip())));
    $('#bgo').onclick = () => {
      Object.assign(s, {
        ch: 1,
        okA: s.st.ok,
        hT: 0,
        pos: null,
        mq: { n: nom.trim() || `${s.nom} Électricité`, c },
        out: [...C],
        veh,
        eur: Math.round(app2),
        pret: { m: 222, n: 24 },
        perso: 0,
        ap: [],
        ct: [],
        ca: 0,
        caM: 0,
        gl: []
      });
      s.st.ch0 = s.st.ch;
      boLg('Ouverture du compte : épargne et prêt', app2);
      boOffres();
      fxSound('win');
      save();
      boDit(
        {
          qui: s.mq.n,
          t: 'Le téléphone est branché. À toi de jouer.',
          x: [
            'Maintenant, *tu fixes tes prix* : le taux horaire et le déplacement se règlent dans l’onglet Comptes.',
            'Chaque chantier commence par une *visite* et un *devis*. Trop cher, le client part. Trop bas, tu travailles pour rien.',
            'Mme Morel t’a laissé trois numéros. « Et n’oublie pas de facturer. »'
          ]
        },
        () => boBureau('jour')
      );
    };
  };
}

// ---------- équipe ----------
function boOEquipe(h) {
  const s = boS();
  h.innerHTML = `${s.eq.length ? s.eq.map(e => `<div class="bo-sa"><span class="bo-pt2">${eqTete(e)}</span><div><b>${esc(e.p)}${e.oc ? ' <em class="bo-oc">en mission</em>' : ''}</b><small>${e.k === 'app' ? `Apprenti${e.f ? 'e' : ''}` : ['', 'Ouvrier professionnel', 'Ouvrier professionnel', 'Compagnon', 'Compagnon confirmé', 'Chef d’équipe'][e.niv]}, ${boE(boCout(e))} par mois</small><span class="bo-mi"><i>Savoir</i><i class="bo-bar"><u style="width:${e.k === 'app' ? Math.min(100, e.x) : ((e.niv - 1) / 4) * 100 + Math.min(20, e.x / 5)}%"></u></i></span><span class="bo-mi"><i>Moral</i><i class="bo-bar"><u style="width:${e.mor}%;background:${e.mor < 35 ? '#e53935' : e.mor < 60 ? '#f2b705' : '#1f9d55'}"></u></i></span></div><div class="bo-sb"><button class="btn" data-f="${e.id}">Former</button><button class="btn" data-g="${e.id}">Augmenter</button><button class="btn ko" data-r="${e.id}">Se séparer</button></div></div>`).join('') : '<p class="bo-par">Personne pour l’instant. Un salarié te coûte environ une fois et demie son salaire net, et te rapporte ses heures facturées, s’il est bien conseillé.</p>'}
 <h2 class="bo-h2">Recruter</h2><button class="bo-pe" id="brc"><i>${ic('user')}</i><span><b>Un électricien</b><small>Trois candidats, un entretien technique. Une demi-journée</small></span></button>${s.eq.some(e => e.k === 'app') ? '' : `<button class="bo-pe" id="bra"><i>${ic('book')}</i><span><b>Un apprenti</b><small>Il apprend avec toi, prépare son CAP, et coûte peu</small></span></button>`}
 <p class="bo-pt">Envoie-les sur un dépannage depuis sa fiche, ou confie-leur un chantier signé. Le reste du temps, ils font les petits travaux. Quand ils doutent, ils t’appellent.</p>`;
  $('#brc').onclick = boRecrute;
  if ($('#bra'))
    $('#bra').onclick = () => {
      const f = Math.random() < 0.5,
        libre = L => L.find(n => !s.eq.some(e => e.p === n)) || L[0],
        p = libre(f ? ['Lou', 'Jade', 'Nina', 'Zoé'] : ['Mathéo', 'Enzo', 'Sami', 'Noé']);
      boDit(
        {
          art: ['cli', { n: (f ? 'Mme ' : 'M. ') + p, h: 1 }],
          qui: `${p}, 17 ans`,
          t: '« Je veux apprendre pour de vrai. »',
          x: [
            'Contrat d’apprentissage : une semaine au centre de formation, trois avec toi. Payé une partie du Smic.',
            'Ses progrès dépendent de *toi* : chaque appel auquel tu réponds juste, chaque chantier mené ensemble.',
            'Un jeune de moins de 18 ans a des *travaux interdits* : le voisinage de pièces nues sous tension en fait partie, sauf dérogation et habilitation.'
          ],
          b: 'Signer le contrat',
          b2: 'Pas maintenant'
        },
        oui => {
          if (oui) {
            s.eq.push({ id: s.id++, p, f, k: 'app', br: 950, niv: 1, x: 0, mor: 80 });
            save();
          }
          boBureau('eq');
        }
      );
    };
  const E = id => s.eq.find(e => e.id === +id);
  $$('[data-f]').forEach(
    b =>
      (b.onclick = () => {
        const e = E(b.dataset.f);
        if (s.eur < 700) return toast('Il faut 700 € pour la formation');
        s.eur -= 700;
        boLg(`Formation de ${e.p}`, -700);
        boSavoir(e, 26);
        e.mor = Math.min(100, e.mor + 12);
        toast(`${e.p} revient avec des réponses`);
        boApres(1, () => boBureau('eq'));
      })
  );
  $$('[data-g]').forEach(
    b =>
      (b.onclick = () => {
        const e = E(b.dataset.g);
        e.br = Math.round(e.br * 1.05);
        e.mor = Math.min(100, e.mor + 22);
        save();
        toast(`${e.p} : ${boE(e.br)} brut`);
        boBureau('eq');
      })
  );
  $$('[data-r]').forEach(
    b =>
      (b.onclick = () => {
        const e = E(b.dataset.r);
        boDit(
          {
            art: ['cli', { n: (e.f ? 'Mme ' : 'M. ') + e.p, h: 0 }],
            qui: e.p,
            t: 'Une rupture conventionnelle ?',
            x: [
              `Un départ d’un commun accord, avec une indemnité : environ ${boE(e.br * 0.5)}. Et tu perds ce qu’${e.f ? 'elle' : 'il'} savait faire.`
            ],
            b: 'Confirmer',
            b2: 'Annuler'
          },
          oui => {
            if (oui) {
              s.eur -= boR(e.br * 0.5);
              boLg(`Départ de ${e.p}`, -e.br * 0.5);
              s.eq = s.eq.filter(x => x !== e);
              save();
            }
            boBureau('eq');
          }
        );
      })
  );
}
/** Un salarié progresse ; l'apprenti passe son CAP à 100. */
function boSavoir(e, x) {
  if (boA('etabli')) x *= 1.5;
  e.x += x;
  if (e.k === 'app') {
    if (e.x >= 100) {
      Object.assign(e, { k: 'cp', x: 0, niv: 2, br: 1899, mor: 100 });
      e.cap = 1;
    }
  } else if (e.x >= 100 && e.niv < 5) {
    e.x = 0;
    e.niv++;
    e.mor = Math.max(20, e.mor - 8);
  }
}
/** Entretien : le candidat répond à trois questions, tu juges ses réponses. */
function boRecrute() {
  const s = boS(),
    noms = shuf(boFrere.filter(p => !s.eq.some(e => e.p === p))).slice(0, 3),
    C = noms
      .map((p, i) => {
        const niv = [ri(1, 2), ri(2, 3), ri(3, 4)][i],
          br = [0, 1899, 1960, 2160, 2300][niv] + ri(-1, 8) * 20;
        return {
          p,
          f: ['Julie', 'Awa', 'Inès', 'Fatou', 'Nadia', 'Clara'].includes(p),
          niv,
          br,
          an: [0, 1, 4, 9, 16][niv] + ri(0, 3),
          vrai: Math.random() < 0.8
        };
      })
      .sort(() => Math.random() - 0.5);
  const J = { n: 'Recrutement', c: s.mq.c, quit: () => boBureau('eq') },
    liste = () => {
      boCadre(J, { t: 'Trois candidats' });
      $('#bsc').remove();
      boPa(
        C.map(
          (c, i) =>
            `<button class="bo-ap" data-i="${i}"><span class="bo-pt2">${pnjSvg((c.f ? 'Mme ' : 'M. ') + c.p, 1)}</span><span class="bo-ap-t"><b>${c.p}</b><em>${c.an} an${c.an > 1 ? 's' : ''} de métier sur le papier</em><span class="bo-ap-b">Demande ${boE(c.br)} brut<i>${c.vu ? `${c.ok} bonne${c.ok > 1 ? 's' : ''} réponse${c.ok > 1 ? 's' : ''} sur 3` : 'à rencontrer'}</i></span></span></button>`
        ).join('') +
          '<p class="bo-pt">Un CV se remplit facilement. Pose-leur des questions de chantier, et juge les réponses.</p>'
      );
      $$('[data-i]').forEach(b => (b.onclick = () => entretien(C[+b.dataset.i])));
    },
    entretien = c => {
      if (c.vu) return decide(c);
      const L = shuf(BO_SAQ).slice(0, 3);
      let i = 0;
      c.ok = 0;
      c.lu = 0;
      const pas = () => {
        if (i >= 3) {
          c.vu = 1;
          boXp({ ges: 8 });
          return decide(c);
        }
        const [q, a, b1, b2, x] = L[i],
          juste = Math.random() < 0.28 + c.niv * 0.17,
          rep = juste ? a : pick([b1, b2]);
        boCadre(J, {
          t: `${c.p}, question ${i + 1} sur 3`,
          h: 220,
          sc: boSvg(
            boArt(['cli', { n: (c.f ? 'Mme ' : 'M. ') + c.p, h: 1 }]),
            360,
            300,
            'preserveAspectRatio="xMidYMin slice"'
          )
        });
        boPa(
          `<p class="bo-cons">Tu lui racontes un appel de chantier : ${boTx(q)}</p><blockquote class="bo-dit">${boTx(rep)}</blockquote><div class="bo-2"><button class="btn" data-j="0">Il se trompe</button><button class="btn" data-j="1">C’est juste</button></div><div id="bfb"></div>`.replace(
            'Il se trompe',
            c.f ? 'Elle se trompe' : 'Il se trompe'
          )
        );
        $$('[data-j]').forEach(
          b =>
            (b.onclick = () => {
              const ok = !!+b.dataset.j === juste;
              $$('[data-j]').forEach(z => (z.disabled = true));
              if (juste) c.ok++;
              if (ok) c.lu++;
              fxSound(ok ? 'ok' : 'ko');
              bump(ok, ok ? 6 : 1);
              $('#bfb').innerHTML =
                `<div class="bo-fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bien jugé.' : juste ? 'C’était pourtant juste.' : 'C’était faux, et ça sonnait bien.'}</b><p>${juste ? '' : `La bonne réponse : ${boTx(a)}. `}${boTx(x)}</p></div><button class="btn y bo-go" id="bgo">Suite</button>`;
              $('#bgo').onclick = () => (i++, pas());
              $('#bgo').scrollIntoView({ block: 'nearest' });
            })
        );
      };
      pas();
    },
    decide = c =>
      boDit(
        {
          art: ['cli', { n: (c.f ? 'Mme ' : 'M. ') + c.p, h: 1 }],
          qui: c.p,
          t: `${c.ok} réponse${c.ok > 1 ? 's' : ''} juste${c.ok > 1 ? 's' : ''} sur 3.`,
          x: [
            `${c.f ? 'Elle' : 'Il'} demande ${boE(c.br)} brut : environ *${boE(boCout(c))} par mois* pour l’entreprise. À ${s.th} € de l’heure, il doit y avoir au moins *${Math.ceil(boCout(c) / s.th)} heures facturées* par mois pour couvrir son seul salaire.`
          ],
          b: `Embaucher ${c.p}`,
          b2: 'Voir les autres'
        },
        oui => {
          if (!oui) return liste();
          s.eq.push({ id: s.id++, p: c.p, f: c.f, k: 'cp', br: c.br, niv: c.niv, x: 0, mor: 72 });
          save();
          fxSound('win');
          boDit(
            {
              qui: s.mq.n,
              t: `${c.p} commence lundi.`,
              x: [
                'Avant le premier chantier : déclaration d’embauche, visite d’information, EPI, et *titre d’habilitation signé par toi*.'
              ]
            },
            () => boApres(1, () => boBureau('eq'))
          );
        }
      );
  liste();
}
/** Ce que l'équipe fait en une demi-journée ; peut renvoyer un appel ou un retour en garantie. */
function boEquipeBosse() {
  const s = boS(),
    ev = [];
  for (const g of (s.sav || []).filter(g => g.t <= s.t)) {
    const Q = {
      terre: 'Ça picote quand je touche le lave-linge !',
      isol: 'Le différentiel saute depuis hier soir.',
      dif: 'J’ai appuyé sur le bouton test : rien.',
      tens: 'La dernière prise ne marche pas.',
      pol: 'La chaudière se met en défaut depuis votre passage.',
      coupe: 'J’ai pris une décharge en changeant l’ampoule !'
    };
    s.ap.unshift({
      id: s.id++,
      k: 'sav',
      cl: g.cl,
      ty: g.ty,
      sd: g.sd,
      r: g.r,
      q: Q[g.r] || 'Il y a un souci avec votre travail.',
      lim: s.t + 6
    });
  }
  s.sav = (s.sav || []).filter(g => g.t > s.t);
  if (!s.eq.length) return ev;
  let ca = 0;
  for (const e of s.eq) {
    e.mor = Math.max(5, Math.min(100, e.mor - (boA('cafe') ? 0.12 : 0.25)));
    boSavoir(e, e.k === 'app' ? 0.35 : 0.22);
    if (e.cap === 1) {
      e.cap = 2;
      ev.push({
        k: 'dit',
        o: {
          art: ['cli', { n: (e.f ? 'Mme ' : 'M. ') + e.p, h: 1 }],
          qui: e.p,
          t: '« J’ai mon CAP ! »',
          x: [
            `${e.p} devient ouvrier professionnel, au coefficient 185. Tu signes son nouveau contrat, et son titre d’habilitation.`
          ]
        }
      });
    }
    if (e.oc) continue; // en mission : il ne fait pas de petits travaux
    if (e.k !== 'app')
      ca += (3.4 * s.th * (0.6 + e.niv * 0.1) * (0.6 + e.mor / 200) * (0.9 + Math.random() * 0.2)) / 1;
    else ca += 12;
  }
  s.prod = (s.prod || 0) + ca;
  if (s.t % 10 === 0) {
    const p = Math.round(s.prod);
    s.prod = 0;
    boVend('Travaux de l’équipe', p, 0.1);
    boAchat('Matériel de l’équipe', p * 0.16);
    ev.push({ k: 'eur', x: `L’équipe a facturé ${boE(p)} cette semaine` });
  }
  if (Math.random() < 0.13 + s.eq.length * 0.03 && !ev.some(e => e.k === 'dit'))
    ev.push({ k: 'tel', e: pick(s.eq).id });
  const part = s.eq.find(e => e.mor < 18 && e.k !== 'app');
  if (part && Math.random() < 0.2) {
    s.eq = s.eq.filter(e => e !== part);
    ev.push({
      k: 'dit',
      o: {
        art: ['cli', { n: (part.f ? 'Mme ' : 'M. ') + part.p, h: 0 }],
        qui: part.p,
        t: '« J’ai trouvé ailleurs. »',
        x: [
          'Un salarié qu’on n’écoute pas s’en va. Une réponse claire au téléphone, une formation, une augmentation : le *moral* se travaille.'
        ]
      }
    });
  }
  return ev;
}
/** Un salarié appelle. */
function boTel(ev, fin) {
  const s = boS(),
    e = s.eq.find(x => x.id === ev.e);
  if (!e) return fin();
  const vu = s.vuT || (s.vuT = []),
    L = BO_SAQ.map((_, i) => i).filter(i => !vu.includes(i));
  if (!L.length) ((s.vuT = []), L.push(ri(0, BO_SAQ.length - 1)));
  const i = pick(L);
  s.vuT.push(i);
  fxSound('pop');
  boQuest(
    { n: 'Au téléphone', c: s.mq.c, quit: fin },
    boQ(BO_SAQ[i]),
    ok => {
      if (ok) {
        s.st.tel = (s.st.tel || 0) + 1;
        e.mor = Math.min(100, e.mor + 6);
        boSavoir(e, e.k === 'app' ? 6 : 4);
        boXp({ ges: 8, cli: 3 });
      } else {
        const c = ri(80, 240);
        s.eur -= c;
        boLg(`Reprise d’un travail de ${e.p}`, -c);
        e.mor = Math.max(5, e.mor - 9);
        toast(`${e.p} a fait ce que tu as dit : reprise, − ${boE(c)}`);
      }
      save();
      fin();
    },
    {
      t: `${e.p} t’appelle`,
      qui: `${e.p}, depuis le chantier`,
      go: 'Raccrocher',
      sc: BO_SAQ[i][5]
        ? ''
        : (k => (k ? hiVig(k, 'i', 'chantier') : ''))(Object.keys(HI_PERSO).find(k => HI_PERSO[k].n === e.p))
    }
  );
}

// ---------- dépôt ----------
function boODepot(h) {
  const s = boS(),
    F = Object.entries(BO_FOR).filter(([, f]) => s.ch >= f[4]);
  h.innerHTML = `<h2 class="bo-h2">Habilitations et formations</h2>${F.map(([k, f]) => {
    const a = s.hab.includes(k),
      no = k === 'bc' && !s.hab.includes('b1v');
    return `<button class="bo-pe${a ? ' ok' : ''}" data-h="${k}"${a || no ? ' disabled' : ''}><i>${ic(a ? 'okc' : 'book')}</i><span><b>${f[0]}</b><small>${f[3]}</small><em>${a ? 'obtenue' : no ? 'après la B1V BR' : `${['', 'une demi-journée', 'une journée', 'une journée et demie', 'deux jours', '', 'trois jours'][f[2]]}, ${s.ch ? boE(f[1]) : 'payée par Mme Morel'}`}</em></span></button>`;
  }).join('')}
 ${
   s.ch
     ? `<h2 class="bo-h2">Outillage</h2>${Object.entries(BO_OUT)
         .filter(([, o]) => s.ch >= o[3])
         .map(
           ([k, o]) =>
             `<button class="bo-pe${s.out.includes(k) ? ' ok' : ''}" data-u="${k}"${s.out.includes(k) ? ' disabled' : ''}><i>${ic(s.out.includes(k) ? 'okc' : 'wrench')}</i><span><b>${o[0]}</b><small>${o[2]}</small><em>${s.out.includes(k) ? 'dans le camion' : boE(o[1]) + ' HT'}</em></span></button>`
         )
         .join('')}
 <h2 class="bo-h2">Véhicule</h2>${Object.entries(BO_VEH)
   .map(
     ([k, v]) =>
       `<button class="bo-pe${s.veh === k ? ' ok' : ''}" data-v="${k}"${s.veh === k ? ' disabled' : ''}><i>${ic(s.veh === k ? 'okc' : 'play')}</i><span><b>${v[0]}</b><small>${v[2]}</small><em>${s.veh === k ? 'le tien' : boE(v[1]) + ' HT par mois'}</em></span></button>`
   )
   .join('')}${boAmeHtml()}`
     : '<p class="bo-pt">Chez Morel, les outils et le camion sont à l’entreprise. Prends-en soin.</p>'
 }`;
  boAmeClic();
  $$('[data-h]').forEach(b => (b.onclick = () => boForme(b.dataset.h)));
  $$('[data-u]').forEach(
    b =>
      (b.onclick = () => {
        const o = BO_OUT[b.dataset.u];
        if (s.eur < o[1] * 1.2) return toast(`Il te faut ${boE(o[1] * 1.2)}`);
        boAchat(o[0], o[1]);
        s.out.push(b.dataset.u);
        save();
        fxSound('ok');
        boBureau('dep');
      })
  );
  $$('[data-v]').forEach(
    b => (b.onclick = () => ((s.veh = b.dataset.v), save(), fxSound('ok'), boBureau('dep')))
  );
}
/** Une formation se termine par un examen : six bonnes réponses sur huit. */
function boForme(k) {
  const s = boS(),
    f = BO_FOR[k],
    mo = {
      b1v: ['securite'],
      bc: ['securite'],
      irve: ['irve'],
      pv: ['pv'],
      indus: ['moteurs', 'industriel'],
      erp: ['maintenance', 'securite', 'comm']
    }[k];
  if (s.ch && s.eur < f[1]) return toast(`Il te faut ${boE(f[1])}`);
  boDit(
    {
      art: [
        'plaque',
        {
          t: 'FORMATION',
          l: [
            ['Durée', `${fr(f[2] / 2, 1)} jour${f[2] > 2 ? 's' : ''}`],
            ['Prix', s.ch ? boE(f[1]) : 'pris en charge'],
            ['Examen', '6 sur 8', 1]
          ]
        }
      ],
      qui: f[0],
      t: 'Prêt pour l’examen ?',
      x: [
        f[3],
        k === 'b1v' || k === 'bc'
          ? 'Le centre te forme. Ensuite, c’est *l’employeur* qui délivre le titre d’habilitation.'
          : 'Raté, tu pourras recommencer : la moitié du prix.'
      ],
      b: 'S’inscrire',
      b2: 'Plus tard'
    },
    oui => {
      if (!oui) return boBureau('dep');
      if (s.ch) {
        const p = (s.rat || {})[k] ? f[1] / 2 : f[1];
        s.eur -= p;
        boLg(f[0], -p);
      }
      boRapide({ n: f[0], t: 'Examen', m: mo, k: 8 }, r => {
        if (r.q) return boBureau('dep');
        const ok = r.bon >= 6;
        if (ok) {
          s.hab.push(k);
          boXp({ ges: 6, dep: k === 'b1v' ? 20 : 6, tab: k === 'b1v' ? 14 : 4 });
        } else (s.rat || (s.rat = {}))[k] = 1;
        save();
        const apres = () => boApres(s.ch ? f[2] : 4, () => boBureau('dep'));
        fxSound(ok ? 'win' : 'ko');
        boDit(
          {
            art: [
              'plaque',
              {
                t: ok ? 'REÇU' : 'AJOURNÉ',
                l: [
                  ['Résultat', `${r.bon} sur 8`, 1],
                  ['Il fallait', '6 sur 8']
                ]
              }
            ],
            qui: f[0],
            t: ok ? 'Formation validée.' : 'Il manque quelques bonnes réponses.',
            x: [ok ? f[3] : 'Relis le cours correspondant dans l’onglet Cours, puis reviens.'],
            b: 'Rentrer'
          },
          apres
        );
      });
    }
  );
}

// ---------- progrès ----------
function boOMoi(h, O) {
  const s = boS();
  h.innerHTML = `${boVieHtml()}<h2 class="bo-h2">Ton profil</h2><div id="prb"></div><h2 class="bo-h2">${BO_CHAP[s.ch][0]} : tes objectifs</h2><ol class="bo-obj">${O.map(([t, p, v]) => `<li class="${p >= 1 ? 'ok' : ''}"><b>${t}</b><span>${v}</span><i class="bo-bar"><u style="width:${Math.max(2, p * 100)}%"></u></i></li>`).join('')}</ol>
 <h2 class="bo-h2">Le chemin</h2><ol class="bo-ch">${BO_CHAP.map(([a, b], i) => `<li class="${i < s.ch || s.fini ? 'ok' : i === s.ch ? 'on' : ''}"><b>${a}</b><span>${i === 1 && s.mq ? esc(s.mq.n) : b}</span></li>`).join('')}</ol>
 <h2 class="bo-h2">En chiffres</h2><dl class="bo-pay"><dt>Pannes réparées</dt><dd>${s.st.dep}</dd><dt>Chantiers réceptionnés</dt><dd>${s.st.ch}</dd><dt>Bonnes décisions de terrain</dt><dd>${s.st.qok} sur ${s.st.q}</dd>${s.ch ? `<dt>Facturé depuis tes débuts</dt><dd>${boE(s.caT || 0)}</dd>` : ''}<dt>Temps passé</dt><dd>${boMois()} mois et ${boSem() % 4} semaine${boSem() % 4 > 1 ? 's' : ''}</dd></dl>
 <details class="fold"><summary>Ton expérience <small>elle monte à chaque mission</small></summary><div class="bo-cp">${BO_CP.map(
   ([k, n, i]) => {
     const c = boCp(k);
     return `<div><i>${ic(i)}</i><b>${n}</b><span>niveau ${c.n}</span><i class="bo-bar"><u style="width:${Math.max(3, c.p * 100)}%"></u></i></div>`;
   }
 ).join('')}</div></details>
 <details class="fold"><summary>Recommencer une carrière</summary><p class="bo-par">Efface l’entreprise, l’équipe et l’argent du jeu. Ton profil et le reste du cahier ne bougent pas.</p><button class="btn ko" id="brz">Tout effacer et recommencer</button></details>`;
  boVieClic();
  prPage($('#prb'), () => boBureau('moi'), 1);
  $('#brz').onclick = e => {
    if (!e.target.dataset.s) {
      e.target.dataset.s = 1;
      e.target.textContent = 'Toucher encore pour confirmer';
      return;
    }
    S.bo = null;
    save();
    boiteHome(BO_BACK || home);
  };
}

// ---------- comptes ----------
function boOComptes(h) {
  const s = boS();
  if (!s.ch) {
    const [co, em, br] = BO_SAL[s.niv],
      nx = BO_SAL[s.niv + 1];
    h.innerHTML = `<h2 class="bo-h2">Ta paie</h2><dl class="bo-pay"><dt>${em}</dt><dd>coefficient ${co}</dd><dt>Salaire brut, 35 h</dt><dd>${boE(br)}</dd><dt>Net, environ</dt><dd>${boE(br * 0.78)}</dd><dt>Primes ce mois-ci</dt><dd>${boE(s.pri || 0)}</dd><dt class="t">De côté</dt><dd class="t">${boE(s.perso)}</dd></dl>${nx ? `<p class="bo-par">Prochain échelon : <b>${nx[1].toLowerCase()}</b>, ${boE(nx[2])} brut, après ${nx[3]} missions réussies. Tu en as ${s.st.ok}.</p>` : ''}<p class="bo-pt">Minima 2026 du bâtiment, arrondis. Ils varient d’une région à l’autre. La paie tombe toutes les quatre semaines.</p>`;
    return;
  }
  const L = boCharges(),
    tot = L.reduce((a, l) => a + l[1], 0);
  h.innerHTML = `<h2 class="bo-h2">Tes prix</h2><div class="bo-dv nu"><div class="bo-st"><span>Taux horaire HT<small>le marché : 45 à 80 €</small></span><div><button data-p="th-" aria-label="Moins">−</button><b>${s.th} €</b><button data-p="th+" aria-label="Plus">+</button></div></div><div class="bo-st"><span>Déplacement HT</span><div><button data-p="dp-" aria-label="Moins">−</button><b>${s.dp} €</b><button data-p="dp+" aria-label="Plus">+</button></div></div>${s.ch >= 2 ? `<div class="bo-st"><span>Ta rémunération<small>ce que tu touches par mois</small></span><div><button data-p="mo-" aria-label="Moins">−</button><b>${boE(s.moi || 1900)}</b><button data-p="mo+" aria-label="Plus">+</button></div></div>` : ''}</div>
 <h2 class="bo-h2">Fin de mois prévue <small>${boDans(Math.ceil((s.t + 1) / 40) * 40)}</small></h2><dl class="bo-pay">${L.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${b > 0 ? '+' : '−'} ${boE(Math.abs(b))}</dd>`).join('')}<dt class="t">Total</dt><dd class="t">− ${boE(-tot)}</dd></dl>${s.ch > 1 ? '<p class="bo-pt">L’impôt sur les bénéfices, une fois par an, n’est pas compté dans le jeu. En vrai, on le met de côté.</p>' : ''}${boTva() ? '' : `<p class="bo-pt">Chiffre d’affaires de l’année : ${boE(s.ca)}. Au-delà de 37 500 €, tu factures la TVA. Au-delà de 83 600 €, tu changes de régime.</p>`}
 ${s.fac.length ? `<h2 class="bo-h2">On te doit</h2><dl class="bo-pay">${s.fac.map(f => `<dt>${esc(f.q)}<small>${boDans(f.t)}</small></dt><dd>${boE(f.m)}</dd>`).join('')}</dl>` : ''}
 <h2 class="bo-h2">Derniers mouvements</h2><dl class="bo-pay">${
   s.gl
     .slice(0, 14)
     .map(
       ([, x, m]) =>
         `<dt>${esc(x)}</dt><dd class="${m < 0 ? 'mo' : 'pl'}">${m < 0 ? '−' : '+'} ${boE(Math.abs(m))}</dd>`
     )
     .join('') || '<dt>Rien encore</dt><dd></dd>'
 }</dl>`;
  $$('[data-p]').forEach(
    b =>
      (b.onclick = () => {
        const k = b.dataset.p.slice(0, 2),
          d = b.dataset.p[2] === '+' ? 1 : -1;
        if (k === 'th') s.th = Math.max(30, Math.min(120, s.th + d * 2));
        else if (k === 'dp') s.dp = Math.max(0, Math.min(90, s.dp + d * 5));
        else s.moi = Math.max(0, (s.moi || 1900) + d * 100);
        save();
        const y = $('.bo').scrollTop;
        boBureau('eur');
        $('.bo').scrollTop = y;
      })
  );
}
