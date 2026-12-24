/**
 * Mon profil de terrain et le débriefing d'après-chantier
 *
 * S.prof = { d: { domaine: { s, w, n, h: [dernières notes] } }, er: [fautes], ac: fautes corrigées, deb: [derniers débriefings] }
 * prNote(domaine, 0 à 1) : une note de plus, les récentes comptent davantage.
 * prFaute(domaine, { p: poste, q: de quoi il s'agissait, toi, b: ce qu'il fallait, x: pourquoi, r: réponses, a: image }) :
 *   rangée dans le chantier en cours (PR_C) et dans le profil. Une question ratée se rejoue ; juste deux fois, elle s'efface.
 */
const PR_D = {
    secu: {
      n: 'Sécurité',
      i: 'shield',
      t: 'Consigner, prouver l’absence de tension, dire non au danger.',
      o: 't-cons',
      on: 'Atelier consignation',
      m: 'securite'
    },
    norme: {
      n: 'Normes',
      i: 'book',
      t: 'Sections, calibres, hauteurs, volumes, tableau.',
      o: 't-tab',
      on: 'Atelier tableau',
      m: 'pieces'
    },
    devis: {
      n: 'Devis',
      i: 'euro',
      t: 'Poser les bonnes questions, chiffrer, choisir la TVA.',
      o: 't-devis',
      on: 'Atelier devis'
    },
    pose: {
      n: 'Pose',
      i: 'schema',
      t: 'Préparer, implanter, tracer, choisir fils et gaines.',
      o: 't-pf',
      on: 'Les fils dans les gaines',
      m: 'cables'
    },
    cab: {
      n: 'Câblage',
      i: 'plug',
      t: 'Le bon fil sur la bonne borne, et bien serré.',
      o: 't-su',
      on: 'Suivre le courant',
      m: 'schemas'
    },
    mes: {
      n: 'Mesures',
      i: 'meter',
      t: 'Choisir l’appareil, mesurer, conclure juste.',
      o: 't-mm',
      on: 'Labo multimètre',
      m: 'mesures'
    },
    cli: {
      n: 'Client',
      i: 'user',
      t: 'Expliquer, décider, tenir parole.',
      o: 't-ecole',
      on: 'École du dépannage'
    },
    dep: {
      n: 'Dépannage',
      i: 'wrench',
      t: 'Écouter, éliminer, mesurer, prouver.',
      o: 't-ecole',
      on: 'École du dépannage',
      m: 'depannage'
    }
  },
  PR_K = Object.keys(PR_D),
  // l'étape d'un chantier et le domaine qu'elle note (étude, imprévus et réception : question par question)
  PR_PH = {
    visite: 'devis',
    devis: 'devis',
    camion: 'pose',
    secu: 'secu',
    impl: 'pose',
    pass: 'pose',
    fils: 'pose',
    brn: 'cab',
    niv: 'pose',
    den: 'cab',
    net: 'cli',
    banc: 'cab',
    at: 'cab',
    tab: 'norme',
    ctl: 'mes'
  },
  PR_PN = {
    visite: 'Visite',
    etude: 'Étude',
    devis: 'Devis',
    camion: 'Camion',
    secu: 'Sécurité',
    impl: 'Implantation',
    pass: 'Gaines',
    fils: 'Fils',
    niv: 'Boîtes',
    den: 'Serrage',
    net: 'Mise en service',
    brn: 'Raccords',
    banc: 'Câblage',
    tab: 'Tableau',
    sit: 'Imprévus',
    ctl: 'Contrôles',
    at: 'Atelier',
    fin: 'Réception'
  },
  // les familles d'imprévus
  PR_SI = {
    mur: 'pose',
    occ: 'cli',
    gen: 'secu',
    tab: 'norme',
    cui: 'norme',
    sdb: 'norme',
    lum: 'cab',
    ext: 'pose',
    res: 'cab',
    ve: 'norme',
    pv: 'secu',
    mot: 'cab',
    pro: 'norme',
    anc: 'norme'
  };
let PR_C = null, // les fautes du chantier en cours
  PR_DANG = 0; // a voulu commencer sans preuve d'absence de tension
const prS = () => S.prof || (S.prof = { d: {}, er: [], ac: 0, deb: [] });
/** Le domaine d'une question, d'après ses mots. */
function prDom(Q, def) {
  const t = Q.q + ' ' + Q.r[0];
  if (/saute dès|disjoncte|bourdonne|brillent encore|entre phase et/i.test(Q.q)) return 'dep';
  return /TVA|devis|acompte|assurance|trésorerie|marge|chiffre d’affaires|avenant|Consuel|relancer|avis d’une étoile/i.test(
    t
  )
    ? 'devis'
    : /VAT|cadenas|consign|hors tension|sans couper|amiante|harnais|escabeau|picot|secousse|arrêt d’urgence|balis|touret|enroulé|toiture|tournevis testeur|picotement|ouvrir un connecteur|connecteur est|coupe d’abord|tu coupes/i.test(
          t
        )
      ? 'secu'
      : /mégohm|ohmmètre|la pince|mesure[rs]? |\d Ω|ohms|vérificateur/i.test(t)
        ? 'mes'
        : def;
}
function prNote(d, n, w = 1) {
  const D = prS().d,
    q = D[d] || (D[d] = { s: 0, w: 0, n: 0, h: [] });
  n = Math.max(0, Math.min(1, n));
  q.s = q.s * 0.9 + n * w;
  q.w = q.w * 0.9 + w;
  q.n++;
  q.h.push(rd(n, 2));
  if (q.h.length > 12) q.h.shift();
}
/** De 0 à 100, ou null tant qu'il n'y a rien. */
const prPc = d => {
  const q = prS().d[d];
  return q && q.w ? Math.round((q.s / q.w) * 100) : null;
};
const prPhoto = () => Object.fromEntries(PR_K.map(k => [k, prPc(k)]));
const prMot = (p, n) =>
  p == null
    ? 'pas encore noté'
    : n < 3
      ? 'encore peu de mesures'
      : p < 55
        ? 'à travailler'
        : p < 75
          ? 'en progrès'
          : p < 90
            ? 'solide'
            : 'maîtrisé';
const prCoul = p =>
  p == null ? '#8d97a8' : p < 55 ? '#e0483b' : p < 75 ? '#e8a100' : p < 90 ? '#2f7fd6' : '#1f9d55';
const prCle = (d, f) => d + '|' + (f.r || f.toi ? f.q : (f.q || '') + (f.x || '').slice(0, 50));
function prFaute(d, f) {
  const e = { d, ...f },
    k = prCle(d, f),
    L = prS().er,
    v = L.find(z => z.k === k);
  if (PR_C) {
    const m = PR_C.find(z => prCle(z.d, z) === k);
    if (m) m.f = (m.f || 1) + 1;
    else PR_C.push(e);
  }
  if (v) {
    v.f++;
    v.ok = 0;
    L.splice(L.indexOf(v), 1);
    L.unshift(v);
  } else L.unshift({ ...e, k, f: 1, ok: 0 });
  if (L.length > 60) L.length = 60;
}
/** Une question de chantier vient d'être répondue. */
function prQuestion(Q, ok, choix, def, poste) {
  if (!Q.r || Q.nn) return;
  const d = Q.d || prDom(Q, def),
    L = prS().er,
    v = L.find(z => z.r && z.q === Q.q);
  prNote(d, ok ? 1 : 0, 0.5);
  if (!ok)
    return prFaute(d, {
      p: (poste || '').replace(/,.*/, ''),
      q: Q.q,
      toi: choix,
      b: Q.r[0],
      x: Q.x,
      r: Q.r,
      a: Q.a
    });
  if (v && ++v.ok >= 2) {
    L.splice(L.indexOf(v), 1);
    prS().ac = (prS().ac || 0) + 1;
  }
}
/** Le domaine le plus faible parmi ceux déjà notés au moins deux fois. */
function prFaible() {
  const D = prS().d,
    L = PR_K.filter(k => D[k] && D[k].n >= 2)
      .map(k => [k, prPc(k)])
      .sort((a, b) => a[1] - b[1]);
  return L.length ? L[0][0] : null;
}

// ---------- le dessin du profil ----------
/** Radar à huit branches. av : la photo d'avant, en pointillé. */
function prRadar(av, ap = prPhoto()) {
  const C = [180, 158],
    R = 104,
    pt = (i, r) => {
      const a = ((i * 45 - 90) * Math.PI) / 180;
      return [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r];
    },
    pol = P =>
      PR_K.map((k, i) =>
        pt(i, 8 + ((P[k] == null ? 0 : P[k]) / 100) * (R - 8))
          .map(z => rd(z, 1))
          .join()
      ).join(' ');
  return `<svg class="prf-r" viewBox="0 0 360 316" role="img" aria-label="Profil : ${PR_K.map(k => `${PR_D[k].n} ${ap[k] == null ? 'pas noté' : ap[k] + ' sur 100'}`).join(', ')}">${[
    1, 0.75, 0.5, 0.25
  ]
    .map(
      z =>
        `<polygon points="${PR_K.map((_, i) =>
          pt(i, R * z)
            .map(q => rd(q, 1))
            .join()
        ).join(' ')}" class="g"/>`
    )
    .join(
      ''
    )}${PR_K.map((_, i) => `<path d="M${C}L${pt(i, R)}" class="g"/>`).join('')}${av ? `<polygon points="${pol(av)}" class="av"/>` : ''}<polygon points="${pol(ap)}" class="ap"/>${PR_K.map(
    (k, i) => {
      const [x, y] = pt(i, 8 + ((ap[k] || 0) / 100) * (R - 8)),
        [tx, ty] = pt(i, R + 17),
        an = [0, 4].includes(i) ? 'middle' : i < 4 ? 'start' : 'end';
      return `<circle cx="${x}" cy="${y}" r="5.5" fill="${prCoul(ap[k])}" class="pt"/><text x="${tx}" y="${ty + (i === 0 ? -9 : i === 4 ? 13 : 1)}" text-anchor="${an}">${PR_D[k].n}</text><text x="${tx}" y="${ty + (i === 0 ? 7 : i === 4 ? 29 : 17)}" text-anchor="${an}" class="v" fill="${prCoul(ap[k])}">${ap[k] == null ? '–' : ap[k]}</text>`;
    }
  ).join('')}</svg>`;
}
/** Une faute, telle qu'on la raconte au débriefing. */
const prCarte = e =>
  `<article class="prf-e"><small>${ic(PR_D[e.d].i)} ${PR_D[e.d].n}${e.p ? `, ${e.p.toLowerCase()}` : ''}${e.f > 1 ? ` <em>${e.f} fois</em>` : ''}</small><b>${boTx(e.q || '')}</b>${e.toi ? `<p class="ko"><i>Toi</i><span>${boTx(e.toi)}</span></p>` : ''}${e.b ? `<p class="ok"><i>Il fallait</i><span>${boTx(e.b)}</span></p>` : ''}${e.x ? `<p>${boTx(e.x)}</p>` : ''}</article>`;

// ---------- le débriefing ----------
/** Ce qu'on retient d'un chantier : la phrase d'ouverture, puis la priorité. */
function prVerdict(D) {
  const g = D.ft.filter(e => e.g).length,
    n = D.ft.length,
    dom = Object.entries(
      D.ft.reduce((a, e) => ((a[e.d] = (a[e.d] || 0) + (e.g ? 3 : e.d === 'secu' ? 2 : 1)), a), {})
    ).sort((a, b) => b[1] - a[1])[0],
    pr = D.dang ? 'secu' : g ? 'mes' : dom ? dom[0] : null;
  const T = D.dang
    ? [
        'Assieds-toi. On parle sécurité d’abord.',
        'Tu as voulu toucher aux fils *sans avoir prouvé l’absence de tension*. Ici, le jeu t’a arrêté. Sur un vrai chantier, personne ne t’arrête. Le reste passe après.'
      ]
    : g
      ? [
          'Tu as signé une mesure fausse.',
          'Un défaut est resté chez le client, avec *ta signature* en dessous. Il va rappeler. Une valeur se compare toujours à la limite, avant d’écrire « conforme ».'
        ]
      : !n
        ? [
            pick([
              'Rien à redire. Zéro faute.',
              'Propre du premier trait au dernier contrôle.',
              'Je n’ai rien noté sur mon carnet. C’est rare.'
            ]),
            'Quand tout va bien, on se demande *pourquoi* : tu as pris ton temps au bon moment. Garde ça.'
          ]
        : n <= 2
          ? [
              'Bon chantier. Un détail à reprendre.',
              `Ça s’est joué sur *${PR_D[pr].n.toLowerCase()}*. Regarde, corrige, et la prochaine fois tu n’y penseras même plus.`
            ]
          : D.et >= 3.6
            ? [
                'Le client est content. Moi, j’ai quelques remarques.',
                `Le travail est fini et il tient. Mais tu t’es repris *${n} fois*, surtout côté *${PR_D[pr].n.toLowerCase()}*.`
              ]
            : [
                'C’était dur, celui-là. On reprend calmement.',
                `*${n} points* à revoir. Ne retiens pas tout : commence par *${PR_D[pr].n.toLowerCase()}*, le reste suivra.`
              ];
  return { t: T[0], x: T[1], pr };
}
/** Écran de débriefing. D = { n, cl, et, nt, ft, x, dang, p0, p1, v, ch }. relire : on consulte un ancien. */
function prDebrief(D, fin, relire) {
  const v = D.v || (D.v = prVerdict(D)),
    ch = D.ch,
    B = [...new Set([...D.nt.filter(z => z[1] >= 0.92).map(z => z[0])])],
    BIEN = [
      ...new Set(D.x.filter(x => !/oublié|collègue|reprise/i.test(x))),
      ...(B.includes('secu') ? ['Consignation dans l’ordre, du premier coup.'] : []),
      ...(B.includes('ctl') ? ['Contrôles menés sans une erreur.'] : []),
      ...(B.includes('banc') || B.includes('brn') ? ['Câblage bon du premier coup.'] : []),
      ...(B.includes('pass') ? ['Gaines tracées proprement.'] : []),
      ...(B.includes('visite') ? ['À la visite, tu as posé les bonnes questions.'] : [])
    ].slice(0, 4),
    bouge = PR_K.filter(k => D.p1[k] != null && D.p1[k] !== D.p0[k]),
    G = [...D.ft].sort((a, b) => (b.g || 0) - (a.g || 0) || (b.d === 'secu') - (a.d === 'secu')),
    pr = v.pr;
  bacDefsOn();
  app.innerHTML = `<div class="bo-at prf-d" style="--mq:${(S.bo && S.bo.mq && S.bo.mq.c) || '#ffcf1a'}"><div class="bo-sc" style="aspect-ratio:360/196">${boSvg(boArt(ch < 3 ? ['cli', { n: 'Mme Morel', h: D.dang || (D.ft.length > 4 && D.et < 3.6) ? 0 : 1 }] : ['moi', {}]), 360, 300, 'preserveAspectRatio="xMidYMin slice"')}</div><div class="bo-pa">
 <p class="bo-qui">Débriefing, ${ch === 0 ? 'Mme Morel au dépôt' : ch < 3 ? 'Mme Morel au téléphone' : 'ton carnet du soir'}</p><h1 class="prf-h">${esc(v.t)}</h1><p class="bo-par">${boTx(v.x)}</p>
 <h2 class="bo-h2">Étape par étape</h2><div class="bo-bi">${D.nt.map(([k, n]) => `<span><b>${PR_PN[k]}</b>${starsH(boEt(n))}</span>`).join('')}</div>
 ${BIEN.length ? `<h2 class="bo-h2">Ce que tu as bien fait</h2><ul class="prf-b">${BIEN.map(x => `<li>${ic('okc')}<span>${esc(x)}</span></li>`).join('')}</ul>` : ''}
 ${G.length ? `<h2 class="bo-h2">Ce qu’on reprend</h2>${G.slice(0, 5).map(prCarte).join('')}${G.length > 5 ? `<details class="prf-p"><summary>Voir ${G.length - 5} autre${G.length > 6 ? 's' : ''} point${G.length > 6 ? 's' : ''}</summary>${G.slice(5).map(prCarte).join('')}</details>` : ''}` : ''}
 <h2 class="bo-h2">Ton profil après ce chantier</h2><div class="prf-c">${prRadar(D.p0, D.p1)}<p class="prf-l">${
   bouge.length
     ? bouge
         .map(k => {
           const d = D.p0[k] == null ? null : D.p1[k] - D.p0[k];
           return `<span class="${d == null ? 'nv' : d > 0 ? 'up' : 'dn'}">${PR_D[k].n} <b>${d == null ? D.p1[k] : d > 0 ? '+' + d : '−' + -d}</b></span>`;
         })
         .join('')
     : 'Ton profil n’a pas bougé.'
 }</p></div>
 ${pr ? `<section class="prf-n"><small>Ta priorité</small><b>${PR_D[pr].n}</b><p>${PR_D[pr].t}</p><button class="btn y" id="ptr">Trois exercices, maintenant</button>${PR_D[pr].m ? '<button class="btn" id="pco">Relire le cours</button>' : ''}</section>` : ''}
 <button class="btn ${pr ? '' : 'y '}bo-go" id="bgo">${relire ? 'Fermer' : ch ? 'Retour au bureau' : 'Rentrer au dépôt'}</button></div></div>`;
  scrollTo(0, 0);
  $('.bo-at').scrollTop = 0;
  $$('.confetti').forEach(z => z.remove());
  if (!relire && !D.ft.length) fxConfetti($('.prf-h'), 60);
  $('#bgo').onclick = fin;
  const rev = () => prDebrief(D, fin, relire);
  if ($('#ptr')) $('#ptr').onclick = () => go(() => prEntraine(pr, rev));
  if ($('#pco')) $('#pco').onclick = () => go(() => modView(PR_D[pr].m));
}
/** Fin de chantier : on range le débriefing, puis on le montre. */
function prFinChantier(c, J, et, fin) {
  const s = boS(),
    D = {
      n: J.n,
      cl: c.cl,
      et: rd(et, 1),
      nt: c.nt,
      ft: c.ft || [],
      x: [...new Set(c.x)],
      dang: c.dang || 0,
      p0: c.p0 || prPhoto(),
      p1: prPhoto(),
      ch: s.ch,
      j: boDate2()
    },
    P = prS();
  prVerdict(D);
  // pour relire plus tard, sans les images des questions
  P.deb.unshift({ ...D, ft: D.ft.map(({ a, r, ...e }) => e) });
  P.deb.length = Math.min(P.deb.length, 8);
  save();
  go(() => prDebrief(D, fin));
}

// ---------- s'entraîner ----------
/** Un chantier au hasard qui contient ce qu'il faut. */
function prJ(ok) {
  const T = shuf([
    ...new Set([...boDispo(), ...Object.keys(BO_CH).filter(k => !BO_CH[k].form && !BO_CH[k].hab)])
  ]);
  for (const ty of T) {
    const J = boJ({ ty, cl: pick(boClis), sd: ri(1, 1e9), ip: 0 });
    if (ok(J)) return J;
  }
  return null;
}
/** Des questions du domaine : d'abord celles que tu as ratées. */
function prQs(d, n) {
  const E = prS()
      .er.filter(e => e.d === d && e.r)
      .map(({ q, r, x, a }) => ({ q, r, x, a, d })),
    B = [
      ...Object.entries(BO_SIT).flatMap(([g, L]) => L.map(q => [boQ(q), PR_SI[g]])),
      ...BO_SAQ.map(q => [boQ(q), 'norme']),
      ...BO_BUR.map(q => [boQ(q), 'devis']),
      ...BO_REC.map(q => [{ ...boQ(q), d: 'cli' }, 'cli']),
      ...EC_CLI.map(q => [{ ...boQ(q), d: 'cli' }, 'cli']),
      ...EC_APP.map(([q, ...z]) => [{ ...boQ([q + ' Que sors-tu ?', ...z]), d: 'mes' }, 'mes']),
      ...[...EC_NEU, ...EC_MOT, ...EC_CHA].map(q => [{ ...boQ(q), d: 'dep' }, 'dep']),
      ...Object.entries(SOS_PQ).flatMap(([k, L]) =>
        L.filter(q => q[0] === 'k').map(q => [
          {
            ...boQ([`Panne : ${FAULTS.find(f => f.k === k).name.toLowerCase()}. ${q[1]}`, ...q.slice(2)]),
            d: 'dep'
          },
          'dep'
        ])
      )
    ]
      .map(([q, g]) => ({ ...q, d: q.d || prDom(q, g) }))
      .filter(q => q.d === d && !E.some(e => e.q === q.q));
  return [...shuf(E), ...shuf(B)].slice(0, n);
}
function prEntraine(d, back) {
  if (!S.bo) return boiteHome(back);
  const p0 = prPhoto(),
    ft = [],
    P = {
      secu: [
        ['q'],
        [
          'secu',
          J => {
            const A = J.tb.L.flat().filter(m => m.k !== 'id' && m.k !== J.tb.c && m.k !== 'g');
            J.piege = J.tb.c !== 'g' && A.length && Math.random() < 0.5 ? pick(A).k : null;
            return 1;
          }
        ],
        ['q']
      ],
      norme: [['tab', J => J.nb], ['q'], ['tab', J => J.nb]],
      devis: [['visite', J => J.vis], ['devis', J => J.mat], ['q']],
      pose: [
        ['impl', J => J.M],
        ['pass', J => J.M],
        ['fils', J => J.fils]
      ],
      cab: [['brn', J => J.brn], ['q'], ['brn', J => J.brn]],
      mes: [['ctl', J => J.ctl], ['q'], ['ctl', J => J.ctl]],
      cli: [['q'], ['q'], ['q']],
      dep: [['q'], ['q'], ['q']]
    }[d],
    Q = prQs(d, 3),
    F = {
      secu: boSecu,
      tab: boTablo,
      visite: boVisite,
      devis: boDevis,
      impl: boImpl,
      pass: boPassage,
      fils: boFils,
      brn: boBornes,
      ctl: boControle
    };
  let i = 0,
    tot = 0,
    dv = null;
  const cadre = J =>
      Object.assign(J, {
        n: `Entraînement : ${PR_D[d].n.toLowerCase()}`,
        cl: '',
        np: 3,
        ip: i,
        quit: () => go(back)
      }),
    suite = n => {
      tot += n;
      i++;
      save();
      go(pas);
    },
    pas = () => {
      PR_C = ft;
      if (i >= P.length) return bilan();
      const [k, ok] = P[i];
      if (k === 'q') {
        const q = Q.shift() || prQs(d, 1)[0];
        return boQuest(cadre({ F: { lieu: 'maison', dec: 'jour' } }), q, juste => suite(juste ? 1 : 0), {
          t: `Exercice ${i + 1} sur ${P.length}`,
          d
        });
      }
      // la visite et le devis se font chez le même client, le tracé suit l'implantation
      const J = ((k === 'devis' || k === 'pass') && dv) || prJ(ok);
      if (!J) return suite(1);
      if (k === 'visite' || k === 'impl') dv = J;
      if (k === 'ctl') {
        J.ctl = shuf(J.ctl).slice(0, 1);
        J.def = Math.random() < 0.5 ? [J.ctl[0].k] : [];
      }
      if (k === 'fils') J.fils = J.fils.slice(0, 2);
      F[k](cadre(J), r => {
        prNote(PR_PH[k], r.n, 0.7);
        suite(r.n);
      });
    },
    bilan = () => {
      PR_C = null;
      const n = tot / P.length,
        a = p0[d],
        b = prPc(d);
      save();
      app.innerHTML = `<div class="bo-at prf-d"><header class="bo-h"><div><b>${PR_D[d].n}</b><small>Entraînement terminé</small></div></header><div class="bo-pa"><h1 class="prf-h">${n >= 0.95 ? 'Trois sur trois. C’est rentré.' : n >= 0.6 ? 'Ça vient.' : 'Encore une fois, et ça ira mieux.'}</h1><p class="bo-par">${PR_D[d].n} : <b>${b}</b> sur 100${a == null || a === b ? '' : b > a ? `, tu gagnes ${b - a} point${b - a > 1 ? 's' : ''}` : `, tu perds ${a - b} point${a - b > 1 ? 's' : ''}`}.</p>${ft.map(prCarte).join('')}<div class="prf-c">${prRadar(p0)}</div><button class="btn y bo-go" id="bre">Trois autres</button><button class="btn" id="bgo">Terminé</button></div></div>`;
      $('#bre').onclick = () => go(() => prEntraine(d, back));
      $('#bgo').onclick = () => go(back);
      fxSound(n >= 0.6 ? 'win' : 'tick');
    };
  pas();
}
/** Toutes les questions ratées, l'une après l'autre. */
function prRefaire(back) {
  const L = prS()
    .er.filter(e => e.r)
    .slice(0, 8)
    .map(({ q, r, x, a, d }) => ({ q, r, x, a, d }));
  if (!L.length) return back();
  const n0 = L.length,
    ac = prS().ac || 0,
    J = {
      n: 'Mes questions ratées',
      cl: '',
      np: n0,
      ip: 0,
      F: { lieu: 'maison', dec: 'jour' },
      quit: () => go(back)
    };
  let bon = 0;
  PR_C = null;
  const pas = () => {
    if (J.ip >= n0) {
      save();
      const e = (prS().ac || 0) - ac;
      app.innerHTML = `<div class="bo-at prf-d"><div class="bo-pa"><h1 class="prf-h" style="margin-top:40px">${bon} sur ${n0}</h1><p class="bo-par">${e ? `<b>${e} question${e > 1 ? 's' : ''}</b> juste${e > 1 ? 's' : ''} pour la deuxième fois : ${e > 1 ? 'elles sortent' : 'elle sort'} de ta liste.` : 'Une question sort de la liste quand tu l’as réussie deux fois.'}</p><button class="btn y bo-go" id="bgo">Retour au profil</button></div></div>`;
      $('#bgo').onclick = () => go(back);
      return;
    }
    boQuest(
      J,
      L[J.ip],
      ok => {
        bon += ok ? 1 : 0;
        J.ip++;
        pas();
      },
      { t: `Question ${J.ip + 1} sur ${n0}` }
    );
  };
  pas();
}

// ---------- la page ----------
/** Le corps du profil, dans le jeu comme sur la page à part. rev : où revenir après un exercice. */
function prPage(h, rev, court) {
  const P = prS(),
    D = P.d,
    vus = PR_K.filter(k => D[k]),
    f = prFaible(),
    rat = P.er.filter(e => e.r).length;
  if (!vus.length) {
    h.innerHTML = `<div class="prf-c">${prRadar()}</div><p class="bo-par">Ton profil se remplit à chaque chantier, à chaque dépannage, et avec les ateliers de Pratique. Après un chantier, un débriefing te dit ce qui était bien et ce qu’il faut reprendre.</p>`;
    return;
  }
  h.innerHTML = `<div class="prf-c">${prRadar()}</div>
 ${f && prPc(f) < 90 ? `<section class="prf-n"><small>À travailler d’abord</small><b>${PR_D[f].n}</b><p>${PR_D[f].t}${P.er.some(e => e.d === f) ? ` Ta dernière erreur : ${boTx(P.er.find(e => e.d === f).q || '')}` : ''}</p><button class="btn y" data-pt="${f}">Trois exercices</button></section>` : f ? '<p class="bo-par"><b>Aucun point faible en ce moment.</b> Continue, et reviens voir après un chantier plus dur.</p>' : ''}
 ${rat ? `<button class="bo-pe" id="prr"><i>${ic('redo')}</i><span><b>Refaire mes questions ratées</b><small>${rat} question${rat > 1 ? 's' : ''} de chantier. Réussie deux fois, une question s’efface${P.ac ? `. Déjà ${P.ac} corrigée${P.ac > 1 ? 's' : ''}` : ''}</small></span></button>` : ''}${sosRv().length ? `<button class="bo-pe" id="prv"><i>${ic('wrench')}</i><span><b>Reprendre une panne ratée</b><small>${sosRvTx()}</small></span></button>` : ''}${court ? `<button class="bo-pe" id="prt"><i>${ic('chart')}</i><span><b>Voir tout mon profil</b><small>Domaine par domaine, mes erreurs, mes derniers débriefings</small></span></button>` : ''}
${
  court
    ? ''
    : `<h2 class="bo-h2">Domaine par domaine</h2>${[...PR_K]
        .sort((a, b) => (prPc(a) == null ? 101 : prPc(a)) - (prPc(b) == null ? 101 : prPc(b)))
        .map(k => {
          const p = prPc(k),
            q = D[k] || { n: 0, h: [] },
            L = P.er.filter(e => e.d === k),
            m = z => z.reduce((a, b) => a + b, 0) / z.length,
            te = q.h.length >= 6 ? m(q.h.slice(-3)) - m(q.h.slice(-6, -3)) : 0;
          return `<details class="prf-dm" style="--q:${prCoul(p)}"><summary><i>${ic(PR_D[k].i)}</i><span><b>${PR_D[k].n}</b><small>${prMot(p, q.n)}${te > 0.12 ? ', en hausse' : te < -0.12 ? ', en baisse' : ''}</small><u class="bo-bar"><u style="width:${p == null ? 0 : Math.max(3, p)}%"></u></u></span><em>${p == null ? '–' : p}</em></summary><div><p>${PR_D[k].t}</p>${q.h.length ? `<p class="prf-h12" aria-label="Dernières notes">${q.h.map(z => `<i style="height:${Math.round(8 + z * 30)}px;background:${prCoul(z * 100)}"></i>`).join('')}<small>tes ${q.h.length} dernières notes</small></p>` : ''}${L.length ? L.slice(0, 4).map(prCarte).join('') : p == null ? '' : '<p>Aucune erreur en attente.</p>'}<div class="bo-2"><button class="btn y" data-pt="${k}">M’entraîner</button><button class="btn" data-po="${k}">${PR_D[k].on}</button></div>${PR_D[k].m ? `<button class="btn prf-w" data-pm="${k}">Relire le cours</button>` : ''}</div></details>`;
        })
        .join('')}
 ${P.deb.length ? `<h2 class="bo-h2">Mes derniers débriefings</h2>${P.deb.map((d, i) => `<button class="bo-pe" data-pd="${i}"><i>${ic('book')}</i><span><b>${esc(d.n)}</b><small>${esc(d.cl)}, ${d.j}. ${fr(d.et)} sur 5, ${d.ft.length ? `${d.ft.length} point${d.ft.length > 1 ? 's' : ''} à revoir` : 'sans faute'}</small></span></button>`).join('')}` : ''}`
}`;
  if ($('#prt')) $('#prt').onclick = () => go(() => profilView(rev));
  $$('[data-pt]').forEach(b => (b.onclick = () => go(() => prEntraine(b.dataset.pt, rev))));
  $$('[data-po]').forEach(b => (b.onclick = () => toolOpen(PR_D[b.dataset.po].o)));
  $$('[data-pm]').forEach(b => (b.onclick = () => go(() => modView(PR_D[b.dataset.pm].m))));
  $$('[data-pd]').forEach(
    b => (b.onclick = () => go(() => prDebrief(P.deb[+b.dataset.pd], () => go(rev), 1)))
  );
  if ($('#prv')) $('#prv').onclick = () => go(() => sosReprend(rev));
  if ($('#prr')) $('#prr').onclick = () => go(() => prRefaire(rev));
}
/** La page « Mon profil de terrain », hors du jeu. */
function profilView(back = home) {
  const P = prS(),
    s = S.bo;
  app.innerHTML = `<div class="wrap prf"><button class="back" id="bk">${ic('back')} Retour</button><header class="prf-t"><span>${avatarSvg(null, 64)}</span><div><h1>${S.nom ? esc(S.nom) : 'Mon profil'}</h1><p>${titreNext().T[1]} ${esc(titreNext().T[2])}${s ? `, ${s.st.ch} chantier${s.st.ch > 1 ? 's' : ''} et ${s.st.dep} dépannage${s.st.dep > 1 ? 's' : ''} réussis` : ''}</p></div></header><div id="prb"></div>${Object.keys(P.d).length ? '' : `<button class="btn y bo-go" id="pgo">Commencer un chantier</button>`}</div>`;
  scrollTo(0, 0);
  $('#bk').onclick = () => go(back);
  if ($('#pgo')) $('#pgo').onclick = () => toolOpen('t-bo');
  prPage($('#prb'), () => profilView(back));
}
/** Le rappel du profil sur l'accueil : le point à travailler, en une ligne. */
function prLigne() {
  const f = prFaible();
  if (!f) return '';
  const p = prPc(f);
  return `<button class="prf-a" id="t-prof" style="--q:${prCoul(p)}"><i>${ic(PR_D[f].i)}</i><span><b>Mon profil de terrain</b><small>${p < 90 ? `À travailler d’abord : ${PR_D[f].n.toLowerCase()}, ${p} sur 100` : 'Aucun point faible en ce moment'}</small></span></button>`;
}
