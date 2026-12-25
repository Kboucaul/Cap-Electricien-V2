/**
 * Parcours métier : chantiers guidés et épreuves
 *
 * paChantier(type, retour, postes) : les postes de « Ma boîte » (69b, 69c, 69f, 69p) sans l'argent ni le calendrier.
 *   postes absent : le chantier complet, repris là où on l'a laissé (S.par.ch).
 * paTrois : trois pannes à la suite, seul. paEpreuve : le passage de niveau.
 */
const PA_ARDOISE = () => ({
  ch: 0,
  mq: null,
  tvaOn: 1, // la TVA apparaît sur les devis d'entraînement
  th: 48,
  dp: 35,
  out: [],
  tal: [],
  am: [],
  cp: {},
  veh: null,
  par: 50,
  ev: { k: 'calme' },
  rep: { n: 0, s: 0 },
  st: { ok: 0, dep: 0, ch: 0, ans: 0, ok2: 0, q: 0, qok: 0, sec: 0 }
});
/** Le chantier dessiné depuis sa graine : toujours le même quand on le reprend. */
function paJ(ty, sd) {
  const T = BO_CH[ty],
    J = withSeed(sd, T.f);
  return Object.assign(J, {
    ty,
    n: T.n,
    cl: withSeed(sd + 1, () => pick(boClis)),
    tva: T.tva,
    c: '#ffcf1a',
    F: { lieu: J.lieu, dec: 'jour' }
  });
}
/** Le carnet d'un atelier : les fautes s'y rangent (prFaute), et se relisent à la fin. */
const paCarnet = () => (PR_C = []);
function paFautes(n = 4) {
  const L = PR_C || [];
  PR_C = null;
  return L.length
    ? `<section class="pa-fau"><h3>Ce qu’on reprend</h3>${L.slice(0, n).map(prCarte).join('')}</section>`
    : '';
}
function paChantier(ty, back, postes) {
  paCarnet();
  if (!S.bo) BO_TMP = PA_ARDOISE();
  if (PA) PA.verrou = true;
  const s = paS(),
    rep = !postes && s.ch && s.ch.ty === ty ? s.ch : null,
    C = rep || { ty, sd: ri(1, 1e9), ip: 0, nt: [] },
    J = paJ(ty, C.sd),
    noms = Object.fromEntries(J.ph.map(p => [p[0], p[2]]));
  if (C.pos) J.pos = C.pos;
  // le chantier complet : tout sauf l'argent et la réception
  let L;
  if (postes) L = postes;
  else {
    L = J.ph.filter(p => !['visite', 'devis', 'fin'].includes(p[0])).map(p => [...p]);
    L = chGestes(L, C.sd % 9).map(p => (noms[p[0]] || (noms[p[0]] = p[2]), p[0]));
  }
  J.np = L.length;
  J.quit = () => {
    if (!postes && C.ip) s.ch = C;
    save();
    back();
  };
  const fin = r => {
      const k = L[C.ip].replace(/\d$/, '');
      C.nt.push([k, rd(r.n, 2)]);
      if (PR_PH[k]) prNote(PR_PH[k], r.n, 0.7);
      if (J.pos) C.pos = J.pos;
      C.ip++;
      if (!postes) s.ch = C;
      save();
      go(pas);
    },
    pas = () => {
      if (C.ip >= L.length) return bilan();
      const p = L[C.ip],
        k = p.replace(/\d$/, '');
      J.ip = C.ip;
      if (k === 'ctl') {
        // un défaut à trouver, une fois sur deux
        if (postes) J.ctl = shuf(J.ctl).slice(0, 2);
        J.def = Math.random() < 0.6 ? [pick(J.ctl).k] : [];
      }
      if (k === 'fils' && postes) J.fils = J.fils.slice(0, 2);
      if (k === 'secu') {
        const A = J.tb.L.flat().filter(m => m.k !== 'id' && m.k !== J.tb.c && m.k !== 'g');
        J.piege = J.tb.c !== 'g' && A.length && Math.random() < 0.35 ? pick(A).k : null;
      }
      if (k === 'banc' || k === 'at') return atelier(p, k);
      const Q = () => {
        const P = BO_CH[ty].g.flatMap(g => BO_SIT[g].map(q => [boQ(q), PR_SI[g]]));
        return shuf(P)
          .slice(0, 2)
          .map(([q, d]) => ({ ...q, d: prDom(q, d || 'norme') }));
      };
      ({
        visite: () => boVisite(J, fin),
        etude: () => boQuests(J, J.etu, fin, { t: 'Étude' }),
        devis: () => boDevis(J, fin),
        camion: () => boCamion(J, fin),
        secu: () => boSecu(J, fin),
        impl: () => boImpl(J, fin),
        pass: () => boPassage(J, fin),
        fils: () => boFils(J, fin),
        brn: () => boBornes(J, fin),
        sit: () => boQuests(J, Q(), fin, { t: 'Imprévu' }),
        tab: () => boTablo(J, fin),
        ctl: () => boControle(J, fin),
        niv: () => boNiveau(J, fin),
        den: () => boSerre(J, fin),
        net: () => boNettoie(J, fin)
      })[k]();
    },
    // un atelier du cahier s'ouvre au milieu du chantier
    atelier = (p, k) => {
      const cid = p === 'banc2' && J.cir2 ? J.cir2 : J.cir;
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
          ? `<h2 class="bo-q">${esc(CIRCUITS[cid].t)}</h2><p class="bo-cons">${esc(CIRCUITS[cid].but)}</p><p class="bo-cons">Tire les fils de borne à borne, puis touche <b>Vérifier</b>. Une fois conforme, reviens au chantier.</p><button class="btn y bo-go" id="bgo">Câbler</button>`
          : `<h2 class="bo-q">${J.at === 'rj' ? 'Raccorde la prise en T568B' : 'Compose le tableau, puis fais-le valider'}</h2><p class="bo-cons">Quand c’est bon, reviens au chantier avec la flèche de retour.</p><button class="btn y bo-go" id="bgo">C’est parti</button>`
      );
      $('#bgo').onclick = () =>
        k === 'banc'
          ? boAtelier(
              J,
              rev => bacOpen(bacFromCircuit(cid, false), rev, false, { atelier: cid, list: [cid] }),
              fin,
              {
                t: 'Câblage',
                non: `Le montage « ${CIRCUITS[cid].t} » n’est pas encore conforme. Dans l’atelier, touche Vérifier pour lancer les essais.`
              }
            )
          : J.at === 'rj'
            ? boAtelier(J, rev => rjView(rev), fin, {
                t: 'Prise réseau',
                non: 'La prise RJ45 n’est pas raccordée.'
              })
            : boAtelier(J, rev => tabBuild(mkBrief(), rev), fin, {
                t: 'Le nouveau tableau',
                non: 'Le tableau n’est pas validé.'
              });
    },
    bilan = () => {
      const n = C.nt.reduce((a, q) => a + q[1], 0) / Math.max(1, C.nt.length),
        bas = [...C.nt].sort((a, b) => a[1] - b[1])[0];
      if (!postes) s.ch = null;
      save();
      app.innerHTML = `<div class="bo-at"><div class="bo-sc" style="aspect-ratio:360/210">${boSvg(boArt(['cli', { n: J.cl, h: n >= 0.6 ? 1 : 0 }], J.F), 360, 300, 'preserveAspectRatio="xMidYMin slice"')}</div><div class="bo-pa"><p class="bo-qui">${esc(J.cl)}</p><h1 class="prf-h">${n >= 0.9 ? 'Un chantier propre, du début à la fin' : n >= 0.7 ? 'Bon travail, le client est content' : n >= 0.5 ? 'C’est fini, avec des reprises' : 'Ce chantier est à refaire'}</h1>${C.nt.length > 1 ? `<div class="bo-bi">${C.nt.map(([k, v]) => `<span><b>${PR_PN[k] || k}</b>${starsH(boEt(v))}</span>`).join('')}</div>` : ''}${C.nt.length > 1 && bas && bas[1] < 0.8 ? `<p class="bo-par">Ce qui a coûté le plus : <b>${(PR_PN[bas[0]] || '').toLowerCase()}</b>.</p>` : ''}${paFautes()}</div></div>`;
      scrollTo(0, 0);
      if (n >= 0.9) fxConfetti($('.prf-h'), 60);
      fxSound(n >= 0.6 ? 'win' : 'tick');
      paNote(n, true);
    };
  pas();
}

/** Trois pannes différentes, sans le chef. Deux trouvées sur trois : gagné. */
function paTrois(back) {
  if (PA) PA.verrou = true;
  const K = shuf(FAM_ORDER.filter(f => f !== 'Panne générale')).slice(0, 3),
    s = sosS(),
    av = s.aide,
    R = [];
  s.aide = 0;
  if (PA) PA.apres = () => (s.aide = av);
  const ecran = () => {
    const i = R.length,
      ok = R.filter(Boolean).length;
    if (i >= 3) {
      app.innerHTML = `<div class="wrap pa-b"><h2>${ok === 3 ? 'Trois sur trois. Le métier rentre.' : ok === 2 ? 'Deux sur trois, c’est validé' : 'Pas encore'}</h2><p class="pa-b-n"><b>${ok}</b> sur 3</p><p>${ok >= 2 ? 'Seul, chez trois clients différents, sans personne pour te souffler.' : 'Reprends deux ou trois pannes avec le chef, puis reviens.'}</p></div>`;
      if (ok >= 2) fxConfetti($('.pa-b-n'), 60);
      return paNote([0.1, 0.4, 0.8, 1][ok], true);
    }
    app.innerHTML = `<div class="wrap pa-b"><button class="back" id="bk">${ic('back')} Arrêter</button><h2>Client ${i + 1} sur 3</h2><div class="pa-tr">${[0, 1, 2].map(k => `<i class="${k < i ? (R[k] ? 'ok' : 'ko') : k === i ? 'on' : ''}">${k < i ? (R[k] ? '✓' : '✗') : k + 1}</i>`).join('')}</div><p>${i ? 'On enchaîne. Nouvelle maison, nouvelle panne.' : 'Trois maisons, trois pannes de familles différentes. Le chef ne répond pas au téléphone.'}</p><button class="btn y rn-go" id="go">${ic('wrench')} ${i ? 'Client suivant' : 'Y aller'}</button></div>`;
    $('#bk').onclick = back;
    $('#go').onclick = () => {
      const n0 = s.ok || 0;
      go(() =>
        sosRun(sosNew(K[i]), () => {
          R.push((s.ok || 0) > n0);
          go(ecran);
        })
      );
    };
  };
  ecran();
}

// ---------- le passage de niveau ----------
/** Dix questions autour du niveau : à 8, il est validé. */
function paQNiv(p, nv, n) {
  const L = paPool(p),
    ici = L.filter(z => z.nv === nv),
    a = shuf(ici.filter(z => !S.items[z.e.id] || S.items[z.e.id].b < 3)).slice(0, n),
    b = shuf(ici.filter(z => !a.includes(z))).slice(0, n - a.length),
    c = shuf(L.filter(z => z.nv === nv - 1)).slice(0, n - a.length - b.length);
  return [...a, ...b, ...c].map(z => z.e);
}
function paEpreuve(r, back) {
  const [p, i] = r.split('/'),
    nv = +i + 1;
  paSerie(shuf(paQNiv(p, nv, 10)), `${PAR[p].n}, niveau ${PA_NV[i].toLowerCase()}`, back, {
    p,
    dit: n =>
      n >= 0.8
        ? `Niveau ${PA_NV[i].toLowerCase()} validé`
        : n >= 0.6
          ? 'Tout près. Il faut 8 sur 10'
          : 'Pas cette fois. Il faut 8 sur 10',
    fin: n => {
      const q = paP(p);
      if (n >= 0.8 && nv > q.nv) q.nv = nv;
      save();
      if (n >= 0.8) fxConfetti($('.pa-b-n'), 70);
      paNote(n >= 0.8 ? 1 : Math.min(0.55, n));
    }
  });
}
