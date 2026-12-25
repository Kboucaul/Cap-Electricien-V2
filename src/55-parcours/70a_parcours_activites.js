/**
 * Parcours métier : les activités
 *
 * Une étape de parcours est un code « genre:référence » (an:seuils, mm:3, so:ncross, po:bureau/impl…).
 * PA_K décrit chaque genre : titre, durée, réussite déjà acquise ailleurs dans l'application, et comment l'ouvrir.
 * Chaque atelier signale sa fin par paNote(0 à 1) ; la barre « Continuer » apparaît alors en bas de l'écran.
 *
 * S.par = { cur: parcours du moment, min: durée voulue, e: { code: { n: meilleure note, l: dernière note, d: date, b: boîte, r: fois } },
 *           p: { parcours: { nv: niveau validé, dep: niveau de départ, vu: date } }, se: séance en cours, hi: [séances finies] }
 */
const paS = () => {
  const s = S.par || (S.par = { cur: null, min: 20, e: {}, p: {}, se: null, hi: [] });
  for (const k of ['e', 'p']) if (!s[k]) s[k] = {};
  if (!s.hi) s.hi = [];
  return s;
};
const paP = id => paS().p[id] || (paS().p[id] = { nv: 0, dep: 0 });
/** Niveau validé, sans créer l'entrée : un parcours jamais ouvert reste « pas commencé ». */
const paNvOk = id => (paS().p[id] || { nv: 0 }).nv;

// ---------- l'activité ouverte ----------
let PA = null; // { code, back, n: note obtenue, verrou: un atelier est ouvert dans un chantier }
const paOn = () => !!PA;
/** Un atelier vient de finir. n de 0 à 1. fort : le chantier lui-même, pas un de ses ateliers. */
function paNote(n, fort) {
  if (!PA || (PA.verrou && !fort)) return;
  n = Math.max(0, Math.min(1, n));
  PA.n = PA.n == null ? n : Math.max(PA.n, n);
  PA.der = n;
  paBarre();
}
const paMot = n => (n >= 0.9 ? 'Parfait' : n >= 0.6 ? 'Réussi' : 'À reprendre');
const paEt = n => (n >= 0.9 ? 3 : n >= 0.75 ? 2 : n >= 0.5 ? 1 : 0);
/** La barre du bas : l'activité est finie, on peut continuer. */
function paBarre() {
  // le lecteur d'animations et de films a déjà son propre bouton
  if (document.querySelector('#app .lec')) return;
  let b = document.getElementById('pabar');
  if (!b) {
    b = document.createElement('div');
    b.id = 'pabar';
    document.body.append(b);
  }
  document.body.classList.add('pa-fini');
  b.innerHTML = `<span><b>${paMot(PA.n)}</b>${starsH(paEt(PA.n))}</span><button class="btn y">Continuer ${ic('back')}</button>`;
  $('button', b).onclick = () => paSortie();
}
/** Quitte l'atelier proprement et revient au parcours. */
function paSortie() {
  if (!PA) return;
  try {
    audioStop();
    voixStop();
    window.speechSynthesis && speechSynthesis.cancel();
  } catch (e) {}
  PA.back();
}
function paFerme() {
  const b = document.getElementById('pabar');
  if (b) b.remove();
  document.body.classList.remove('pa-fini', 'pa-on');
  if (PA && PA.apres) PA.apres();
  PA = null;
  BO_TMP = null;
  BO_EX = null;
  PR_C = null;
}
/** Ouvre l'activité d'un code. fin(note ou null si l'on est sorti avant la fin). */
function paOuvre(code, fin) {
  paFerme();
  const [k, ref] = paCode(code),
    K = PA_K[k];
  PA = { code, n: null, back: null, verrou: false };
  document.body.classList.add('pa-on');
  let fait = false;
  PA.back = () => {
    if (fait) return;
    fait = true;
    const n = PA ? PA.n : null;
    paFerme();
    if (n != null) paRange(code, n);
    go(() => fin(n));
  };
  go(() => K.go(ref, PA.back, paScore(code)));
}
const paCode = c => {
  const i = c.indexOf(':');
  return i < 0 ? [c, ''] : [c.slice(0, i), c.slice(i + 1)];
};

// ---------- ce qu'on retient ----------
const PA_J = [1, 3, 7, 16, 35, 80]; // jours avant de revoir une étape réussie
function paRange(code, n) {
  const e = paS().e,
    q = e[code] || (e[code] = { n: 0, l: 0, d: 0, b: 0, r: 0 });
  q.n = Math.max(q.n, rd(n, 2));
  q.l = rd(n, 2);
  q.d = Date.now();
  q.r++;
  q.b = n >= 0.6 ? Math.min(5, q.b + 1) : 0;
  save();
}
/** Meilleure note connue d'une étape, y compris celle gagnée hors des parcours. */
function paScore(code) {
  const [k, ref] = paCode(code),
    K = PA_K[k],
    q = paS().e[code];
  let a = 0;
  try {
    a = K && K.ok ? K.ok(ref) || 0 : 0;
  } catch (e) {}
  return Math.max(q ? q.n : 0, a);
}
const paFait = code => paScore(code) >= 0.5;
/** Étape ratée la dernière fois : elle revient en tête de la prochaine séance. */
const paRate = code => {
  const q = paS().e[code];
  return !!q && q.r > 0 && q.l < 0.6 && !PA_K[paCode(code)[0]].p;
};
/** Étape réussie depuis assez longtemps pour mériter un rappel. */
const paDue = code => {
  const q = paS().e[code];
  return !!q && q.l >= 0.6 && !PA_K[paCode(code)[0]].p && Date.now() - q.d > PA_J[q.b] * 864e5;
};

// ---------- les genres d'activité ----------
const paEto = n => [0, 0.55, 0.8, 1][n || 0];
const paNb = o => (o && typeof o === 'object' ? Object.keys(o).length : 0);
/** n : nom du genre, i : icône, m : minutes, p : on regarde ou on lit (pas de note), t : titre, s : sous-titre, ok : note déjà gagnée ailleurs, go : ouvrir. */
const PA_K = {
  an: {
    n: 'Animation',
    i: 'lire',
    m: 2,
    p: 1,
    t: r => anGet(r).t,
    s: r => anGet(r).s,
    ok: r => (anS().vu[r] ? 1 : 0),
    go: (r, b) => animView(r, b)
  },
  fi: {
    n: 'Film de chantier',
    i: 'camera',
    m: 3,
    p: 1,
    t: r => filmGet(r).t,
    s: r =>
      filmGet(r).c === 'c'
        ? 'un chantier filmé, tu choisis avant de voir'
        : 'une panne filmée, tu devines avant de voir',
    ok: r => (flS().vu[r] ? 1 : 0),
    go: (r, b) => filmJoue(r, b)
  },
  lc: {
    n: 'Cours',
    i: 'book',
    m: 4,
    p: 1,
    t: r => paPart(r).s.h,
    s: r => paPart(r).m.t,
    ok: r => (luS(paPart(r).m.id).includes(paPart(r).s.h) ? 1 : 0),
    go: (r, b) => paLire(r, b)
  },
  ec: {
    n: 'Leçon du chef',
    i: 'user',
    m: 5,
    t: r => ECOLE.find(l => l.id === r).n,
    s: r => ECOLE.find(l => l.id === r).d,
    ok: r => ((S.ecole || {})[r] != null ? paEto(S.ecole[r]) : 0),
    go: (r, b) =>
      ecLecon(
        ECOLE.findIndex(l => l.id === r),
        b
      )
  },
  mm: {
    n: 'Labo multimètre',
    i: 'meter',
    m: 4,
    t: r => MM_M[+r].n,
    s: () => 'un appareil qui réagit comme un vrai',
    ok: r => paEto((S.mm || {})[+r]),
    go: (r, b) => mmMission(+r, b)
  },
  ap: {
    n: 'Appareil en main',
    i: 'gest',
    m: 4,
    t: r => apGet(r).n,
    s: () => 'tu fais les gestes, un par un',
    ok: r => ((S.app || {})[r] ? 0.8 : 0),
    go: (r, b) => apJoue(r, b, (apS()[r] || 0) > 0)
  },
  su: {
    n: 'Suivre le courant',
    i: 'schema',
    m: 5,
    t: r => SU_N[+r].n,
    s: () => 'le schéma, trait par trait, puis une panne',
    ok: r => paEto((S.su || {})[+r]),
    go: (r, b) => suJoue(+r, b)
  },
  pf: {
    n: 'Fils dans les gaines',
    i: 'cable',
    m: 4,
    t: r => PF_N[+r].n,
    s: () => 'sur le plan : combien de fils, lesquels, quelle gaine',
    ok: r => paEto((S.pf || {})[+r]),
    go: (r, b) => pfPlan(+r, b)
  },
  cb: {
    n: 'Câblage',
    i: 'plug',
    m: 7,
    t: r => CIRCUITS[r].t,
    s: () => 'tu tires les fils, puis tu lances les essais',
    ok: r => (S.wiring[r] ? 1 : 0),
    go: (r, b) => {
      S.cabSeen = 1;
      bacOpen(bacFromCircuit(r, false), b, false, { atelier: r, list: [r] });
    }
  },
  bx: {
    n: 'Expérience',
    i: 'sand',
    m: 5,
    t: r => BAC_EXP.find(e => e.id === r).t,
    s: r => BAC_EXP.find(e => e.id === r).d,
    ok: r => (((S.bac || {}).fini || {})[r] ? 1 : 0),
    go: (r, b, n) => {
      if (n >= 0.5 && S.bac && S.bac.pas) delete S.bac.pas[r]; // on la refait depuis le début
      bacOpen(bacFromExp(BAC_EXP.find(e => e.id === r)), b, false);
    }
  },
  bd: {
    n: 'Défi de câblage',
    i: 'sand',
    m: 7,
    t: r => BAC_DEFIS.find(e => e.id === r).t,
    s: r => BAC_DEFIS.find(e => e.id === r).d,
    ok: r => (((S.bac || {}).def || {})[r] ? 1 : 0),
    go: (r, b) => bacOpen(bacFromDefi(BAC_DEFIS.find(e => e.id === r)), b, false)
  },
  cs: {
    n: 'Consignation',
    i: 'lock',
    m: 7,
    t: r => CONS_SC[+r].t,
    s: () => 'les étapes dans l’ordre, puis la remise en service',
    go: (r, b) => consPlay(CONS_SC[+r], b)
  },
  ge: {
    n: 'Geste du métier',
    i: 'gest',
    m: 4,
    t: r => GST.find(g => g.id === r).n,
    s: r => `${GST.find(g => g.id === r).e.length} étapes, les pièges, puis l’entraînement`,
    ok: r => paEto(((S.xp2 || {}).g || {})[r]),
    go: (r, b) => gesteView(r, b)
  },
  rj: {
    n: 'Atelier',
    i: 'wifi',
    m: 6,
    t: () => 'Sertir une RJ45',
    s: () => 'les huit fils, puis le testeur',
    ok: () => paEto(((S.xp2 || {}).g || {}).rj45),
    go: (r, b) => rjView(b)
  },
  l3: {
    n: 'Labo 3D',
    i: 'lab3',
    m: 8,
    t: r =>
      ({
        choc: 'Le choc électrique, calculé',
        tri: 'Les trois phases en mouvement',
        msv: 'Mise en service en 3D',
        black: 'Évasion : remettre le courant',
        chaine: 'La chaîne de l’énergie'
      })[r] || L3_DEV[r].n,
    s: r => (L3_DEV[r] ? 'ouvert en 3D : chaque pièce, puis le test' : 'à manipuler avec le doigt'),
    ok: r => (L3_DEV[r] ? paEto((l3S().aut || {})[r]) : 0),
    go: (r, b) =>
      ({ choc: chocView, tri: triView, msv: msvView, black: blackView, chaine: chaineView })[r]
        ? { choc: chocView, tri: triView, msv: msvView, black: blackView, chaine: chaineView }[r](b)
        : autopsie(r, b)
  },
  xe: {
    n: 'Expertise',
    i: 'search',
    m: 12,
    t: r => (r === 'alea' ? 'Dossier surprise' : XE_L.find(d => d.id === r).t),
    s: r => (r === 'alea' ? 'une installation que tu n’as jamais vue' : XE_L.find(d => d.id === r).h),
    ok: r => (((S.exp || {}).best || {})[r] || 0) / 20,
    go: (r, b) => xeDossier(r === 'alea' ? xeSurprise() : XE_L.find(d => d.id === r), b)
  },
  nx: {
    n: 'Pièce en 3D',
    i: 'cube',
    m: 6,
    t: r => {
      const [p, m] = r.split('/');
      return m === 'vol'
        ? 'Viser les volumes de la salle de bains'
        : m === 'err'
          ? `${ROOMS[p].n} : trouver les fautes`
          : `Équiper : ${ROOMS[p].n.toLowerCase()}`;
    },
    s: r =>
      r.endsWith('err') ? 'une pièce déjà équipée, et des erreurs dedans' : 'NF C 15-100, en vrai volume',
    ok: r => (r.endsWith('place') ? paEto(((S.norme || {}).best || {})[r.split('/')[0]]) : 0),
    go: (r, b) => {
      const [p, m] = r.split('/');
      m === 'vol' ? normeVol(p, b, true) : m === 'err' ? normeErr(p, b) : normePlace(p, b);
    }
  },
  dg: {
    n: 'Appel de client',
    i: 'phone',
    m: 4,
    t: r => {
      const [f, l] = r.split('/');
      return `${f ? 'Au téléphone : ' + (Array.isArray(DFAM[f]) ? DFAM[f][0] : DFAM[f]) : 'Un client au téléphone'}${+l ? ['', '', ', un peu plus dur', ', corsé', ', pour expert'][+l] : ''}`;
    },
    s: () => 'tu poses les questions, puis tu donnes ton diagnostic',
    go: (r, b) => {
      const [f, l] = r.split('/');
      diagCall(f || null, b, +l || 0);
    }
  },
  so: {
    n: 'Dépannage chez un client',
    i: 'wrench',
    m: 9,
    t: r => {
      const [k, a] = r.split('/');
      return `${a ? 'Seul : ' : 'Avec le chef : '}${k === 'alea' ? 'une panne surprise' : (PA_SO[k] || 'une panne').toLowerCase()}`;
    },
    s: r => (r.endsWith('/seul') ? 'personne ne te souffle, à toi de prouver' : 'il te guide si tu bloques'),
    ok: r =>
      r.endsWith('/seul') || r.startsWith('alea') ? 0 : paEto(((S.sos || {}).best || {})[r.split('/')[0]]),
    go: (r, b) => {
      const [k, a] = r.split('/'),
        s = sosS(),
        av = s.aide;
      s.aide = a ? 0 : 1;
      PA.apres = () => (s.aide = av);
      const st = k === 'alea' ? sosNew(null) : newSim({ k });
      if (st.gr == null) st.gr = ri(0, 97);
      sosRun(st, b);
    }
  },
  ta: {
    n: 'Atelier tableau',
    i: 'tab',
    m: 8,
    t: r =>
      ({
        read: 'Lire un tableau',
        build: 'Monter un tableau complet',
        hunt: 'Trouver les erreurs d’un tableau',
        bal: 'Équilibrer les trois phases',
        mot: 'Choisir un départ moteur'
      })[r],
    s: r =>
      ({
        read: 'six questions, le doigt sur les modules',
        build: 'poser, alimenter, raccorder, puis faire valider',
        hunt: 'un coffret déjà monté, des fautes cachées',
        bal: 'répartir pour que le neutre respire',
        mot: 'plaque signalétique, relais, contacteur, câble'
      })[r],
    go: (r, b) =>
      ({
        read: readTab,
        build: x => tabBuild(mkBrief(), x),
        hunt: tabHuntVis,
        bal: balance,
        mot: departMoteur
      })[r](b)
  },
  dv: {
    n: 'Atelier devis',
    i: 'euro',
    m: 8,
    t: () => 'Chiffrer un chantier',
    s: () => 'métré, matériel, main-d’œuvre, TVA',
    go: (r, b) => devis(b)
  },
  ca: {
    n: 'Étude de cas',
    i: 'exam',
    m: 9,
    t: r => XPC.find(c => c.id === r).n,
    s: r => XPC.find(c => c.id === r).s,
    ok: r => paEto(((S.xp2 || {}).cas || {})[r]),
    go: (r, b) => casView(r, b)
  },
  ju: {
    n: 'Oral',
    i: 'phone',
    m: 7,
    t: r => `Explique-le à voix haute : ${JTH[r][0].toLowerCase()}`,
    s: () => 'cinq questions, tu réponds, tu te corriges',
    go: (r, b) => juryOral(shuf(JQ.filter(x => x.th === r)).slice(0, 5), b)
  },
  gn: {
    n: 'Calculs',
    i: 'calc',
    m: 5,
    t: r => PA_G[r][0],
    s: () => 'des nombres neufs à chaque fois',
    go: (r, b) => paSerie(genItems(PA_G[r][1], 6), PA_G[r][0], b)
  },
  qs: {
    n: 'Exercices',
    i: 'bolt',
    m: 5,
    t: r => PA_Q[r].t,
    s: () => 'huit questions choisies pour toi',
    go: (r, b) => paSerie(paTire(PA_Q[r], 8), PA_Q[r].t, b)
  },
  po: {
    n: 'Poste de chantier',
    i: 'gest',
    m: 4,
    t: r => {
      const [c, k] = r.split('/');
      return `${PA_PO[k]} : ${BO_CH[c].n.toLowerCase()}`;
    },
    s: r => PA_PS[r.split('/')[1]] || '',
    go: (r, b) => {
      const [c, k] = r.split('/');
      paChantier(c, b, k.split('+'));
    }
  },
  ch: {
    n: 'Chantier complet',
    i: 'helmet',
    m: 20,
    t: r => BO_CH[r].n,
    s: () => 'de l’étude à la mise en service, étape par étape',
    go: (r, b) => paChantier(r, b)
  },
  rf: {
    n: 'Refonte de tableau',
    i: 'tab',
    m: 7,
    t: r => {
      const [d, p] = r.split('/');
      return p === 'tout' ? `Refonte complète : ${rfGet(d).t.toLowerCase()}` : RF_PN[p][0];
    },
    s: r => {
      const [d, p] = r.split('/');
      return p === 'tout' ? 'sept étapes, du relevé au procès-verbal' : RF_PN[p][1];
    },
    ok: r => (r.endsWith('/tout') ? (((S.rf || {}).best || {})[r.split('/')[0]] || 0) / 20 : 0),
    go: (r, b) => {
      const [d, p] = r.split('/');
      p === 'tout' ? rfDossier(d, b) : rfSeul(d, p, b);
    }
  },
  rn: {
    n: 'Atelier rénovation',
    i: 'house',
    m: 5,
    t: r => {
      const [k, n] = r.split('/');
      return `${{ detective: 'Le détective de l’ancien', passage: 'Par où passer ?', tri: 'Le tri des priorités' }[k]}${n > 1 ? `, niveau ${n}` : ''}`;
    },
    s: r =>
      ({
        detective: 'on ouvre, on reconnaît, on décide',
        passage: 'un mur, trois tracés, un seul est bon',
        tri: 'aujourd’hui, dans les travaux, ou plus tard'
      })[r.split('/')[0]],
    ok: r => {
      const [k, n] = r.split('/');
      return ((S.rn || {})[{ detective: 'det', passage: 'pas', tri: 'tri' }[k]] || {})[n] || 0;
    },
    go: (r, b) => rnOuvre(r, b)
  },
  jo: {
    n: 'Journée de terrain',
    i: 'sun',
    m: 6,
    t: r => JO[r].t,
    s: r => JO[r].d,
    ok: r => (S.jo || {})[r] || 0,
    go: (r, b) => joJoue(r, b)
  },
  sq: {
    n: 'Épreuve',
    i: 'wrench',
    m: 25,
    t: () => 'Trois pannes à la suite, seul',
    s: () => 'trois clients, aucune aide : deux sur trois et c’est gagné',
    go: (r, b) => paTrois(b)
  },
  ce: {
    n: 'Cas d’école',
    i: 'exam',
    m: 5,
    t: r => ceGet(r).t,
    s: r => `une situation, ${ceGet(r).S.length} questions qui s’enchaînent`,
    ok: r => ceS()[r] || 0,
    go: (r, b) => ceJoue(r, b)
  },
  sf: {
    n: 'Sans filet',
    i: 'flame',
    m: 7,
    t: r => `Sans filet : ${PAR[r.split('/')[0]].n.toLowerCase()}`,
    s: () => 'dix questions parmi les plus dures de la compétence',
    go: (r, b) => {
      const [p, n] = r.split('/'),
        L = paPool(p);
      paSerie(
        shuf([
          ...shuf(L.filter(z => z.nv >= 4 && z.nv <= 5)).slice(0, 6),
          ...shuf(L.filter(z => z.nv > 5 && z.nv <= +n)).slice(0, 4)
        ]).map(z => z.e),
        `Sans filet, ${PAR[p].n.toLowerCase()}`,
        b
      );
    }
  },
  tp: {
    n: 'Labo théorique',
    i: 'sand',
    m: 6,
    t: r => TP[r].t,
    s: () => 'ton idée, trois missions, la loi, puis trois calculs sans aide',
    ok: r => tpS()[r] || 0,
    go: (r, b) => tpJoue(r, b)
  },
  gf: {
    n: 'Grande épreuve',
    i: 'trophy',
    m: 45,
    t: r => `La grande épreuve : ${PAR[r].n.toLowerCase()}`,
    s: () => 'questions, labo, pratique, oral : tout le parcours, sans aide',
    ok: r => ((gfS()[r] || {}).ok ? 1 : 0),
    go: (r, b) => gfEpreuve(r, b)
  },
  ex: {
    n: 'Passage de niveau',
    i: 'trophy',
    m: 6,
    t: r => `Épreuve : niveau ${PA_NV[+r.split('/')[1]].toLowerCase()}`,
    s: () => 'dix questions, huit bonnes réponses pour passer',
    go: (r, b) => paEpreuve(r, b)
  }
};
/** Comment on parle des pannes sans donner la réponse. */
const PA_SO = {
  cc_cable: 'Le disjoncteur saute aussitôt',
  cc_app: 'Un appareil fait tout sauter',
  surch: 'Ça coupe au bout d’un moment',
  disj_faible: 'Un disjoncteur trop nerveux',
  fuite_app: 'Le différentiel ne tient pas',
  fuite_ext: 'Ça saute les jours de pluie',
  ncross: 'Le différentiel saute sans fuite',
  npe: 'Il saute même tout débranché',
  cumul: 'Il saute sans coupable',
  id_hs: 'Le bouton test ne fait rien',
  id_amont: 'Il saute à vide',
  open_N: 'Des prises mortes, mais du 230',
  open_L: 'Deux prises mortes',
  borne: 'Une prise qui grésille',
  pique: 'Un appareil qui picote',
  lampe: 'Une lampe éteinte',
  inter: 'Un interrupteur sans effet',
  vvnav: 'Un va-et-vient à moitié',
  tlbob: 'Un couloir muet',
  tlbp: 'Un poussoir qui ne répond plus',
  tlcont: 'Ça claque, mais rien ne s’allume',
  cehc: 'Plus d’eau chaude le matin',
  cethermo: 'Le ballon s’est mis en sécurité',
  ceres: 'Le ballon ne chauffe plus',
  cefuite: 'Le ballon fait sauter le 30 mA',
  plaque: 'Une plaque qui sent le chaud',
  four: 'Un four qui refuse de chauffer',
  linky: 'Le compteur coupe tout',
  reseau: 'Plus rien dans la maison'
};
const PA_PO = {
  secu: 'Se protéger',
  impl: 'Implanter',
  pass: 'Tracer les gaines',
  'impl+pass': 'Implanter et tracer',
  fils: 'Choisir fils et gaines',
  brn: 'Raccorder',
  tab: 'Au tableau',
  ctl: 'Contrôler',
  visite: 'La visite',
  devis: 'Le devis',
  'visite+devis': 'Visite et devis',
  camion: 'Charger le camion',
  etude: 'L’étude',
  niv: 'Poser les boîtes',
  den: 'Dénuder et serrer',
  net: 'Mettre en service'
};
const PA_PS = {
  secu: 'couper, condamner, prouver qu’il n’y a plus de tension',
  impl: 'chaque appareil à sa place, à la bonne hauteur',
  pass: 'le trajet le plus court et le plus propre',
  'impl+pass': 'placer les appareils, puis tirer les gaines sur le mur',
  fils: 'quels conducteurs, quelle section, quelle gaine',
  brn: 'le bon fil sur la bonne borne, dénudé juste',
  tab: 'la bonne rangée, le bon calibre, la bonne section',
  ctl: 'le bon appareil, les bons points, la bonne conclusion',
  visite: 'quatre questions seulement, choisis bien',
  devis: 'heures, matériel, TVA, acompte',
  'visite+devis': 'écouter le client, puis chiffrer juste',
  camion: 'ne rien oublier, ne rien emporter pour rien',
  etude: 'les choix à faire avant de percer'
};
/** Séries de calculs. */
const PA_G = {
  ohm: ['Loi d’Ohm', ['ohm', 'serie', 'para', 'resistivite']],
  pui: ['Puissance et courant', ['pui', 'courantP', 'joule', 'conv']],
  nrj: ['Énergie et facture', ['energie', 'cout', 'rendement', 'eco']],
  tri: ['Triphasé et cos φ', ['tri', 'triV', 'cosphi', 'cosRel']],
  sec: ['Section et chute de tension', ['chute', 'sectionChoix', 'dimSection', 'chutePlus']],
  sec2: ['Longues lignes', ['xSection', 'xDuTri', 'xLong', 'xCorr']],
  dj: ['Calibres du logement', ['calibreDj', 'prisesCircuit', 'nbId', 'prisesPiece']],
  id: ['Différentiels et coffret', ['idCal', 'idAval', 'modules', 'nbId']],
  prot: ['Défauts et protections', ['contact', 'xRa', 'xDefaut', 'xQc', 'ipCode']],
  mes: ['Lire une mesure', ['contin', 'isolR', 'calibreMulti', 'mesureGen', 'conformite']],
  mot: ['Moteurs', ['iMoteur', 'aMcal', 'ac3', 'thermiqueRange', 'vitesse']],
  mot2: ['Moteurs, niveau expert', ['xMoteur', 'xGliss', 'xDuTri']],
  pv: ['Dimensionner du solaire', ['pv', 'pvVoc', 'pvNb', 'pvStr', 'pvAuto', 'pvProd2']],
  ve: ['Recharge : courant et temps', ['irveTemps', 'irveI', 'irveCout', 'irveSec', 'irvePwm']],
  lux: ['Lumière', ['lumen', 'xLux']],
  bil: ['Bilan de puissance', ['xBilan', 'puiPlus', 'coutPlus', 'thermique']],
  pct: ['Prix, remises et TVA', ['pct', 'regle3', 'pctPlus']],
  metre: ['Métré : longueurs et surfaces', ['aire', 'pytha', 'convL', 'echelle']],
  bus: ['Bus et adresses', ['daliL', 'knxAdr', 'gtbEco', 'co2']],
  diag: ['Raisonner sur une panne', ['diagGen', 'mesureGen', 'contact']]
};

// ---------- lire une partie de cours, puis vérifier ----------
/** « module/début du titre » → la partie. */
const PA_PT = {};
function paPart(r) {
  if (PA_PT[r]) return PA_PT[r];
  const i = r.indexOf('/'),
    m = MODS.find(x => x.id === r.slice(0, i)),
    h = nrm(r.slice(i + 1).replace(/\+/g, ' ')),
    S1 = carnetSecs(m),
    s = S1.find(x => nrm(x.h).startsWith(h)) || S1.find(x => nrm(x.h).includes(h));
  if (!s) throw new Error('partie introuvable : ' + r);
  return (PA_PT[r] = { m, s, i: S1.indexOf(s) });
}
function paLire(r, back) {
  const { m, s, i } = paPart(r),
    Q = shuf(secQs(m)[i] || []).slice(0, 2);
  let k = 0,
    ok = 0;
  app.innerHTML = `<div class="wrap" style="--c:${m.col};--on:${onC(m.col)}"><button class="back" id="bk">${ic('back')} Retour</button><p class="pa-src">${esc(m.t)}</p><article class="cours one">${md(s.md, FIGS[m.id])}</article>${anRow(anPour(m.id, s.h))}<section class="cr-q" id="crq"${Q.length ? '' : ' hidden'}><h4>${ic('qcm')} As-tu bien compris ?</h4><div id="crex"></div><div id="crfb"></div></section>${Q.length ? '' : `<button class="btn y rn-go" id="crn">J’ai compris</button>`}</div>`;
  $('#bk').onclick = back;
  const lu = () => {
    if (!luS(m.id).includes(s.h)) {
      S.lu[m.id] = [...luS(m.id), s.h];
      // lu dans un parcours : le « cours du moment » de l'accueil ne saute pas pour autant
      const P = paS().lu || (paS().lu = {});
      P[m.id] = [...(P[m.id] || []), s.h];
      dayS().lu++;
      bump(true, 5);
    }
    paNote(1);
  };
  const q1 = () => {
    const it = Q[k];
    R[it.k](it, $('#crex'), juste => {
      if (it.id) rec(it, juste);
      else bump(juste, juste ? 5 : 1);
      ok += juste ? 1 : 0;
      k++;
      fxSound(juste ? 'ok' : 'ko');
      $('#crfb').innerHTML =
        `<div class="fb ${juste ? 'ok' : 'ko'}"><span class="fbh">${juste ? '✓ Exactement' : 'Pas tout à fait'}</span>${explainHTML(it, juste, '')}</div>${k < Q.length ? '<button class="btn y" id="crs">Une dernière</button>' : ''}`;
      if (k < Q.length)
        $('#crs').onclick = () => {
          $('#crfb').innerHTML = '';
          q1();
          $('#crq').scrollIntoView({ block: 'start', behavior: 'smooth' });
        };
      else lu();
    });
  };
  if (Q.length) q1();
  else $('#crn').onclick = lu;
}

// ---------- une série de questions ----------
/** Joue des exercices puis rend la note, sans passer par l'écran de score habituel. */
function paSerie(L, titre, back, o = {}) {
  if (!L.length) {
    paNote(1);
    return back();
  }
  play(L, {
    title: titre,
    c: (PAR[o.p] || {}).c || '#2457c5',
    back,
    showMod: false,
    onEnd: res => {
      const n = res.filter(Boolean).length / L.length;
      paBilanQ(L, res, titre, n, back, o);
    }
  });
}
function paBilanQ(L, res, titre, n, back, o = {}) {
  const KO = L.filter((_, i) => !res[i]);
  app.innerHTML = `<div class="wrap pa-b"><h2>${o.dit ? o.dit(n) : n === 1 ? 'Sans une faute' : n >= 0.75 ? 'C’est solide' : n >= 0.5 ? 'Ça vient' : 'On n’y est pas encore'}</h2><p class="pa-b-n"><b>${res.filter(Boolean).length}</b> sur ${L.length}</p><p>${esc(titre)}</p>${
    KO.length
      ? `<h3>À revoir</h3><p class="muted">Elles reviendront toutes seules dans tes prochaines séances.</p>${KO.map(
          it =>
            `<details class="rv ko"><summary><i>✗</i><span>${esc(exTitle(it))}</span></summary><div class="rvc">${explainHTML(it, false, '')}</div></details>`
        ).join('')}`
      : ''
  }</div>`;
  scrollTo(0, 0);
  if (n >= 0.75) {
    fxConfetti($('.pa-b-n'), 40);
    fxSound('win');
  }
  if (o.fin) o.fin(n);
  else paNote(n);
}
