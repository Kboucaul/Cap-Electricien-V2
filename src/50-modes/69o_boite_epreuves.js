/**
 * Ma boîte : les quatre grandes épreuves, une à la fin de chaque chapitre
 *
 * Une épreuve : plusieurs postes à la suite, une horloge. Bien travailler prend le temps prévu (m, en minutes) ; hésiter ou se
 * tromper en ajoute (jusqu'à r). Il faut finir avant l'heure. Ratée, on la retente deux demi-journées plus tard.
 * P : [nom du poste, m, r, (J, fin(n), quitte) => lance le poste]. n va de 0 à 1.
 */
const EP_LIEU = ['ehpad', 'marin', 'fete', 'depot'],
  EP_NOM = [
    'La nuit de l’orage',
    'La boulangerie ouvre demain',
    'Deux cents personnes à 18 heures',
    'La première de Lou'
  ];
const epQ = L => L.map(([q, a, b, c, x, art]) => ({ q, r: [a, b, c], x, a: art }));
const epOrdre = (t, dec, q, o, x) => (J, fin) => {
  let e = 0;
  boScene({ id: 'ep', t, dec, L: [{ q, o, x, fin: n => (e = n) }] }, () => fin(Math.max(0.15, 1 - e * 0.2)), {
    libre: 1
  });
};
const epPanne = (p, cl) => (J, fin, quitte) =>
  boPanne({ p, cl }, r => (r.ab ? quitte() : fin(r.ok ? Math.min(1, 0.35 + r.note * 0.14) : 0.1)));
const epCtl = (ty, cl, nd) => (J, fin, quitte) => {
  const K = boJ({ ty, cl, sd: 7 + boS().t, ip: 0 });
  K.def = shuf(K.ctl.map(c => c.k)).slice(0, nd);
  K.n = J.n;
  K.quit = quitte;
  boControle(K, r => fin(r.n));
};
const EP = [
  {
    dec: 'ehpad_n',
    h: 20 * 60 + 10,
    f: 23 * 60 + 10,
    c: 'Les bouteilles d’oxygène tiennent jusqu’à 23 h 10',
    I: [
      [
        'morel',
        'Tu dors ? Habille-toi. L’orage a mis la moitié de la ville dans le noir, et j’ai deux équipes dehors.',
        'i'
      ],
      [
        'kaba',
        'Madame Kaba, résidence Les Glycines. L’aile des chambres est dans le noir. J’ai deux résidents sous oxygène.',
        'i'
      ],
      [
        'kaba',
        'On les a passés sur les bouteilles de secours. Elles tiennent trois heures. Pas une minute de plus.',
        't'
      ],
      ['morel', 'Je ne peux pas être partout. Cette nuit, c’est toi qui décides.', 'n']
    ],
    P: [
      [
        'Trier les appels',
        10,
        30,
        epOrdre(
          'Quatre appels en même temps',
          'ehpad_n',
          'Par quoi commences-tu ? Mets-les dans l’ordre.',
          [
            'Odeur de brûlé chez M. Pons : lui faire couper le général par téléphone, tout de suite',
            'Les Glycines : deux personnes sous oxygène',
            'Le congélateur de Mme Ricci, éteint depuis une heure',
            'Le portail de M. Texier, bloqué ouvert'
          ],
          'D’abord ce qui peut *brûler*, et qui se règle en une minute au téléphone : couper, et appeler le 18 s’il y a de la fumée. Puis les *personnes*. Puis les biens. Un congélateur fermé tient plusieurs heures.'
        )
      ],
      ['L’aile des chambres', 45, 50, epPanne('fuite_ext', 'Mme Kaba')],
      [
        'L’orage n’a pas fini',
        15,
        35,
        (J, fin) =>
          boQuests(
            J,
            epQ([
              [
                'Un câble est tombé dans la rue, devant la résidence. Il pleut. Que fais-tu ?',
                'Rester loin, éloigner les gens, prévenir Enedis et les secours',
                'Le pousser avec un manche à balai',
                'Le ranger contre le mur avec tes gants isolants',
                'Un câble de rue au sol peut être *sous tension*, et le sol mouillé autour aussi. On s’éloigne, on empêche d’approcher, on prévient.'
              ],
              [
                'Le gardien veut brancher un groupe électrogène sur une prise pour réalimenter l’aile.',
                'Refuser : sans inverseur, le courant repart vers le réseau',
                'D’accord, si le câble est assez gros',
                'D’accord, le temps de trouver la panne',
                'Sans *inverseur de source*, le groupe alimente aussi la rue : un agent qui répare la ligne peut être électrocuté.'
              ],
              [
                'Le voyant du parafoudre est passé au rouge. Qu’en conclus-tu ?',
                'Il a fait son travail, et il ne protège plus : à remplacer',
                'Il protège deux fois mieux, il est réveillé',
                'C’est lui qui a coupé le courant de l’aile',
                'Un parafoudre *se sacrifie*. Voyant rouge : la cartouche est morte, on la remplace.',
                ['disj', { c: 'PF' }]
              ]
            ]),
            r => fin(r.n),
            { t: 'La nuit de l’orage' }
          )
      ],
      ['L’odeur de brûlé, chez M. Pons', 40, 45, epPanne('borne', 'M. Pons')]
    ],
    ok: [
      [
        'nar',
        'Les couloirs se rallument, porte après porte. Quelqu’un applaudit au fond, sans savoir pourquoi.'
      ],
      ['kaba', 'Monsieur Albert me demande de vous dire que son émission a repris juste au bon moment.', 'c'],
      [
        'morel',
        'J’ai écouté tout ce que tu as fait. Je n’ai rien eu à dire. Tu sais ce que ça veut dire ?',
        'c'
      ],
      ['morel', 'Ça veut dire que tu n’as plus besoin de moi.', 'n']
    ],
    ko: [
      ['kaba', 'Le SAMU a pris le relais avec des bouteilles neuves. Tout le monde va bien. Soufflez.', 'n'],
      ['morel', 'Personne n’est blessé. Le reste, ça se travaille. On recommencera, et tu seras prêt.', 'n']
    ]
  },
  {
    dec: 'fournil',
    h: 6 * 60,
    f: 20 * 60,
    c: 'M. Marin allume son four à 20 heures',
    I: [
      ['marin', 'Le nouveau four est arrivé. Quinze kilowatts. Et le pétrin. Et rien n’est branché.', 'i'],
      [
        'marin',
        'L’électricien que j’avais pris a disparu avec l’acompte. J’ouvre demain matin. J’ai déjà vendu quatre cents croissants.',
        't'
      ],
      ['vasseur', 'Moi, je te le faisais en deux heures. Avec ce qu’il y a déjà aux murs.', 'r'],
      ['marin', 'Lui, je l’ai regardé travailler. Vous, je vous ai vu mesurer.', 'n']
    ],
    P: [
      [
        'Calculer avant de tirer',
        90,
        120,
        (J, fin) =>
          boQuests(
            J,
            epQ([
              [
                'Le four fait *15 kW*, en triphasé 400 V. Quel courant par phase, environ ?',
                '22 A',
                '65 A',
                '38 A',
                '15 000 ÷ (400 × 1,73) = *22 A* par phase. En monophasé, il en faudrait 65 : voilà pourquoi on passe en triphasé.'
              ],
              [
                'Dans un fournil, la farine vole partout. Quel appareillage choisis-tu ?',
                'Protégé contre la poussière : IP5X',
                'Le même que dans un salon : IP20',
                'N’importe lequel, avec du ruban adhésif autour',
                'La farine s’infiltre, chauffe et peut s’enflammer. Le premier chiffre de l’IP dit ce qui peut entrer : à 5, l’appareil est *protégé contre la poussière*.'
              ],
              [
                'Après une coupure de courant, le pétrin ne doit pas repartir tout seul. Comment fais-tu ?',
                'Un contacteur avec automaintien : il faut rappuyer sur Marche',
                'Un interrupteur à clé sur la porte',
                'Un disjoncteur plus sensible',
                'Le contacteur retombe à la coupure, et l’*automaintien* ne se referme qu’en appuyant. Personne n’a la main dans la cuve au mauvais moment.'
              ]
            ]),
            r => fin(r.n),
            { t: 'Le fournil' }
          )
      ],
      [
        'La commande du pétrin',
        270,
        140,
        (J, fin, quitte) => {
          J.quit = quitte;
          boAtelier(
            J,
            rev => bacOpen(bacFromCircuit('auto', false), rev, false, { atelier: 'auto', list: ['auto'] }),
            r => fin(r.n),
            {
              t: 'La commande du pétrin',
              non: `Le montage « ${CIRCUITS.auto.t} » n’est pas encore conforme. Dans l’atelier, touche Vérifier.`
            }
          );
        }
      ],
      ['Les contrôles', 150, 170, epCtl('moteur', 'M. Marin', 2)],
      [
        'La mise en service',
        60,
        90,
        epOrdre(
          'La mise en service',
          'fournil',
          'Il est tard. Dans quel ordre mets-tu en service ?',
          [
            'Contrôler hors tension : terre et isolement',
            'Mettre sous tension, puis essayer les différentiels',
            'Vérifier le sens de rotation du pétrin, à vide',
            'Essayer l’arrêt d’urgence, devant M. Marin'
          ],
          'Hors tension d’abord : un défaut trouvé là ne fait de mal à personne. Le pétrin se lance *à vide* : deux phases inversées, et il tourne à l’envers. L’arrêt d’urgence s’essaie avec celui qui s’en servira.'
        )
      ]
    ],
    ok: [
      [
        'nar',
        'Cinq heures du matin. La rue sent le pain chaud. Il y a déjà trois personnes devant la porte.'
      ],
      ['marin', 'Le premier est pour vous. Attention, il brûle.', 'c'],
      [
        'marin',
        'Mon beau-frère a un hôtel. Vingt-deux chambres. Il cherche quelqu’un. Mais il faudrait une équipe.',
        'n'
      ],
      ['nadia', 'Une équipe. Tu as entendu ? Il va falloir une vraie société.', 'c']
    ],
    ko: [
      ['marin', 'On ouvrira lundi. J’ai mis un mot sur la porte : « Travaux bien faits en cours ».', 'n'],
      ['nadia', 'Il ne t’en veut pas. Dors, et finis demain. Bien.', 'n']
    ]
  },
  {
    dec: 'fete',
    h: 8 * 60,
    f: 18 * 60,
    c: 'Les portes ouvrent à 18 heures',
    I: [
      [
        'delmas',
        'Le bal des pompiers, deux cents personnes, et la commission a refusé l’éclairage de secours. Le maire a pensé à vous.',
        'i'
      ],
      ['sofiane', 'Dix heures pour tout reprendre. À trois, ça passe. Tout seul, jamais.', 'n'],
      ['lou', 'On fait comment ? Qui fait quoi ? Je commence par quoi ?', 'c'],
      ['nar', 'Tout le monde te regarde.']
    ],
    P: [
      [
        'Répartir l’équipe',
        45,
        70,
        (J, fin) =>
          boQuests(
            J,
            epQ([
              [
                'Il faut reprendre des conducteurs dans le tableau de la salle. Qui envoies-tu ?',
                'Un compagnon habilité, qui consigne avant d’ouvrir',
                'Lou : elle a de petites mains',
                'Le président du comité, il bricole',
                'Dans un tableau, il faut *une habilitation* qui correspond au travail, et une consignation. La bonne volonté n’est pas une habilitation.'
              ],
              [
                'Les blocs de secours sont à cinq mètres. Comment les pose-t-on ?',
                'Depuis un échafaudage roulant, freins serrés',
                'Avec la grande échelle, à tour de rôle',
                'Debout sur la scène, en tendant les bras',
                'Plusieurs heures de travail en hauteur : il faut un *plancher et des garde-corps*. Une échelle sert à monter, pas à travailler.'
              ],
              [
                'Lou a moins de 18 ans. Que lui confies-tu aujourd’hui ?',
                'Repérer et étiqueter les circuits, hors tension, avec toi',
                'Les mesures sous tension, pour apprendre',
                'Le café. Elle est trop jeune pour le reste',
                'Un vrai travail, utile, *hors tension* et avec toi. C’est comme ça qu’on apprend, et c’est ce que le contrat demande.'
              ]
            ]),
            r => fin(r.n),
            { t: 'Répartir l’équipe' }
          )
      ],
      [
        'Une salle qui reçoit du public',
        60,
        90,
        (J, fin) =>
          boQuests(
            J,
            epQ([
              [
                'Le courant tombe pendant le bal. Qu’est-ce qui doit rester allumé ?',
                'Les blocs de secours : les sorties, et un éclairage d’ambiance',
                'La sonorisation, pour prévenir les gens',
                'Rien : tout le monde a un téléphone',
                'L’éclairage *d’évacuation* montre les sorties. Au-delà de 100 personnes dans une salle, l’éclairage *d’ambiance* évite la panique.'
              ],
              [
                'Combien de temps un bloc de secours doit-il tenir sur sa batterie ?',
                'Une heure au moins',
                'Dix minutes',
                'Toute la nuit',
                'Le temps d’évacuer et de laisser travailler les secours : *une heure*. On le vérifie en coupant vraiment le courant.'
              ],
              [
                'Pour gagner de la place, la buvette a mis un frigo devant une sortie de secours.',
                'Le faire déplacer avant l’ouverture, et le signaler',
                'Le laisser : il y a deux autres sorties',
                'Le brancher sur un autre circuit',
                'Une sortie de secours reste *dégagée*, toujours. Le nombre de personnes autorisées dépend de chacune d’elles.'
              ]
            ]),
            r => fin(r.n),
            { t: 'La salle des fêtes' }
          )
      ],
      [
        'Tes équipes t’appellent',
        40,
        80,
        (J, fin) =>
          boQuests(J, shuf(BO_SAQ).slice(0, 2).map(boQ), r => fin(r.n), {
            t: 'Au téléphone',
            go: 'Raccrocher'
          })
      ],
      ['Les contrôles de la salle', 120, 130, epCtl('immeuble', 'La mairie', 2)],
      ['La sono fait tout sauter', 75, 100, epPanne('npe', 'M. Hamon')]
    ],
    ok: [
      [
        'nar',
        '18 heures. Les portes s’ouvrent. À 22 heures, le courant est coupé trente secondes, pour l’essai : la salle reste éclairée.'
      ],
      ['nar', 'Personne ne remarque rien. C’est exactement ce que tu voulais.'],
      ['lou', 'Il y a un vieux monsieur qui danse avec Mireille. Elle rit !', 'c'],
      ['sofiane', 'Patron… Belle équipe.', 'c']
    ],
    ko: [
      [
        'delmas',
        'Le bal a commencé à 20 heures au lieu de 18. Les pompiers ont trouvé ça plutôt drôle.',
        'n'
      ],
      ['sofiane', 'On a mal lancé la journée. La prochaine, on prépare la veille.', 'i']
    ]
  },
  {
    dec: 'chantier',
    h: 9 * 60,
    f: 17 * 60,
    c: 'Le client rentre à 17 heures',
    I: [
      ['lou', 'Un appartement entier. Toute seule. Tu restes au dépôt, tu ne viens pas, tu as promis.', 'c'],
      ['sofiane', 'Il ne tiendra jamais.', 'r'],
      ['morel', 'Moi non plus, je n’ai pas tenu, la première fois. J’étais garée au bout de la rue.', 'c'],
      ['nar', 'Aujourd’hui, tu n’as pas d’outils. Seulement un téléphone. Et il sonne.']
    ],
    P: [
      [
        'Lou appelle. Fais-la réfléchir',
        150,
        200,
        (J, fin) =>
          boQuests(
            J,
            epQ([
              [
                '« Le VAT ne dit rien. Donc c’est bon, je peux y aller ? »',
                '« Comment sais-tu que ton VAT fonctionne ? »',
                '« Oui, vas-y. »',
                '« Ne touche à rien, j’arrive. »',
                'Elle retrouve seule la règle : *tester le VAT avant et après*. Une bonne question vaut mieux qu’une réponse, et bien mieux que de faire à sa place.'
              ],
              [
                '« J’ai 230 volts entre le fil bleu et la terre. C’est normal ? »',
                '« Que devrait-il y avoir ? Et par où ce 230 peut-il revenir ? »',
                '« Change le fil bleu. »',
                '« Mets du ruban marron dessus et continue. »',
                'Neutre coupé en amont : le 230 revient *à travers un appareil branché*. En cherchant le chemin, elle trouve la coupure.',
                [
                  'mes',
                  {
                    g: 'prise',
                    a: {},
                    me: { t: 'V', a: 'N', b: 'T', v: '230', n: 'Neutre et terre', at: '0 V', ok: false }
                  }
                ]
              ],
              [
                '« Le client veut une prise de plus. Le circuit en 2,5 mm² en a déjà douze. »',
                '« Combien ce circuit en accepte-t-il, au plus ? »',
                '« Ajoute-la, une de plus ne changera rien. »',
                '« Dis-lui non et raccroche. »',
                'En 2,5 mm² sous 20 A : *douze au plus*. Elle proposera donc un nouveau circuit, et saura dire pourquoi.'
              ],
              [
                '« J’ai fini le tableau. Je remets le courant ? »',
                '« Qu’as-tu mesuré avant ? »',
                '« Oui, on verra bien si ça saute. »',
                '« Attends-moi, je le ferai. »',
                'Terre et isolement *hors tension*, puis on remet. Elle l’avait oublié, elle s’en souviendra.'
              ],
              [
                '« Le client me demande si je suis vraiment électricienne. »',
                '« Qu’est-ce que tu pourrais lui montrer de ce que tu viens de faire ? »',
                '« Passe-le-moi, je vais lui parler. »',
                '« Ignore-le. »',
                'Elle lui montre ses mesures, écrites au propre. La question ne se posera plus. C’est *son* chantier, pas le tien.'
              ]
            ]),
            r => fin(r.n),
            { t: 'Au téléphone avec Lou', go: 'Raccrocher', sc: hiVig('lou', 'i', 'chantier') }
          )
      ],
      ['Relire ses mesures', 120, 130, epCtl('cuisine', 'M. Weber', 2)],
      [
        'Avant de rendre les clés',
        40,
        60,
        epOrdre(
          'Avant de rendre les clés',
          'chantier',
          'Lou te demande quoi faire avant de partir. Dans l’ordre ?',
          [
            'Essayer chaque appareil et chaque différentiel',
            'Étiqueter le tableau, ranger, balayer',
            'Montrer au client comment tout fonctionne',
            'Faire signer la réception des travaux'
          ],
          'On essaie avant de ranger, on range avant de montrer, on montre avant de faire signer. La *réception* signée fait démarrer les garanties.'
        )
      ]
    ],
    ok: [
      ['nar', 'À 17 heures, ton téléphone sonne une dernière fois.'],
      [
        'lou',
        'Il a signé. Il a demandé si je revenais pour la cuisine. Moi. Pas « votre patron ». Moi.',
        'c'
      ],
      ['morel', 'Voilà. Maintenant, tu sais ce que ça fait.', 'c']
    ],
    ko: [
      ['lou', 'J’ai dû y retourner le lendemain. Mais j’ai tout trouvé toute seule.', 'n'],
      ['morel', 'Pose-lui moins de réponses, et plus de questions.', 'r']
    ]
  }
];
const epH = m => `${Math.floor(m / 60) % 24} h ${String(m % 60).padStart(2, '0')}`;
/** La fiche de l'épreuve, ouverte depuis la carte. */
function epFiche() {
  const s = boS(),
    k = s.ch,
    E = EP[k];
  if ((s.epo || {})[k]) return boPalier();
  if (s.t < (s.epT || 0)) return toast(`Repose-toi un peu : on retente ${boDans(s.epT)}`);
  viFeuille(
    `<header class="ep"><i>${ic('star')}</i><div><small>La grande épreuve, ${BO_CHAP[k][0].toLowerCase()}</small><h2>${EP_NOM[k]}</h2></div></header><p class="bo-par">${boTx(E.c)}. Un travail juste prend le temps prévu, une erreur en prend davantage.</p><ol class="ep-l">${E.P.map(p => `<li>${p[0]}</li>`).join('')}</ol><button class="btn y bo-go" id="viy">Je suis prêt</button><p class="bo-pt">D’une traite, environ dix minutes. En la réussissant, tu passes au chapitre suivant.</p>`
  );
  document.getElementById('viy').onclick = () =>
    boCarteOu(() => viRoule(viGet(EP_LIEU[k]), () => epLance(k)));
}
function epLance(k) {
  const s = boS(),
    E = EP[k],
    J = { n: EP_NOM[k], c: viCoul(), F: {}, quit: () => boBureau('jour') };
  let h = E.h,
    i = 0,
    tot = 0;
  const sc = (L, f) => boScene({ id: 'ep', t: EP_NOM[k], dec: E.dec, L }, f, { libre: 1 }),
    quitte = () => boBureau('jour'),
    pas = d => {
      // l'horloge, entre deux postes
      const p = E.P[i],
        av = Math.min(1, (h - E.h) / (E.f - E.h));
      app.innerHTML = `<div class="ep-h${av > 0.75 ? ' vite' : ''}"><svg viewBox="0 0 360 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${hiDecor(E.dec)}</svg><div><p>${EP_NOM[k]}</p><b class="ep-c">${epH(h)}</b><i class="bo-bar"><u style="width:${av * 100}%"></u></i><small>${E.c}</small>${d ? `<p class="ep-d ${d[1] >= 0.75 ? 'ok' : d[1] >= 0.45 ? '' : 'ko'}">${d[0]} : ${d[2]} min${d[1] >= 0.75 ? ', bien mené' : d[1] >= 0.45 ? '' : ', beaucoup de temps perdu'}</p>` : ''}<ol>${E.P.map((q, j) => `<li class="${j < i ? 'ok' : j === i ? 'on' : ''}">${j < i ? ic('okc') : ''}${q[0]}</li>`).join('')}</ol><button class="btn y bo-go" id="bgo">${p ? (h >= E.f ? 'Trop tard…' : i ? 'Poste suivant' : 'Commencer') : 'Terminé'}</button></div></div>`;
      scrollTo(0, 0);
      fxSound('tick');
      $('#bgo').onclick = () => {
        if (h >= E.f) return fin(false);
        if (!p) return fin(true);
        go(() =>
          p[3](
            J,
            n => {
              const m = Math.round((p[1] + (1 - n) * p[2]) / 5) * 5;
              h += m;
              tot += n;
              i++;
              go(() => pas([p[0], n, m]));
            },
            quitte
          )
        );
      };
    },
    fin = ok => {
      if (!ok || h > E.f) {
        s.epT = s.t + 2;
        fxSound('ko');
        save();
        return sc(E.ko, () => boApres(1));
      }
      (s.epo || (s.epo = {}))[k] = s.t || 1;
      s.par = Math.min(100, (s.par == null ? 50 : s.par) + 6);
      if (k === 0) s.hf.ehpad = 1;
      boXp({ dep: 30, ctl: 30, cli: 20, ges: k ? 20 : 0 });
      bump(true, 150);
      save();
      sc(E.ok, () => {
        fxSound('win');
        const et = tot / E.P.length;
        boDit(
          {
            art: [
              'plaque',
              {
                t: 'ÉPREUVE RÉUSSIE',
                l: [
                  ['Terminé à', epH(h), 1],
                  ['Il restait', `${E.f - h} min`],
                  ['Travail', `${Math.round(et * 100)} %`]
                ]
              }
            ],
            qui: EP_NOM[k],
            t: et >= 0.9 ? 'Un sans-faute, ou presque.' : 'C’est passé.',
            x: ['La suite t’attend.'],
            b: 'Continuer'
          },
          () => boPalier()
        );
        fxConfetti(app, 120);
      });
    };
  hiS();
  sc(E.I, () => pas());
}
