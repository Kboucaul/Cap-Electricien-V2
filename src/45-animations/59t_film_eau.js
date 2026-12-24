/** Interventions filmées : eau chaude et chauffage (voir 59m_film_moteur.js) */
const FL_TBE = [
  ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ce:20', 'cj'],
  ['ID2:A', 'pl:32', 'cu:20', 'll:20']
];

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_secu',
  g: 'eau',
  n: 1,
  sim: 'cethermo',
  t: 'Plus d’eau chaude',
  s: 'La sécurité du chauffe-eau s’est déclenchée',
  cl: 'Mme Caron',
  h: 'Lundi, 7 h 30',
  dec: 'neige',
  tb: FL_TBE,
  hy: ['La résistance est coupée', 'La sécurité thermique s’est déclenchée', 'Le contacteur ne colle pas'],
  p: [
    0,
    arr('Lundi, 7 h 30. Douche froide chez madame Caron, en plein hiver.'),
    cli('Hier elle était *brûlante*, et ce matin, glacée.', 0, { b: ['froid', 'Brûlante, puis froide'] }),
    el('Brûlante la veille ? Vous venez peut-être de me donner la réponse.', { b: ['chaud', 'Trop chaude'] }),
    1,
    tab('Aucun disjoncteur tombé. Je force le contacteur sur I : il colle, *clac*. La commande est bonne.', [
      'cj!',
      'cj+'
    ]),
    hyp('Le courant part du tableau. La panne est *au ballon*.', '..x'),
    2,
    ...sec('C20 chauffe-eau', 0),
    3,
    gp(
      'Capot retiré. Je mesure d’abord la résistance : *24 ohms*. Pour 2 200 watts, c’est exactement ce qu’il faut.',
      'ceau',
      {
        a: { secu: 1 },
        me: { t: 'R', a: 'R1', b: 'R2', v: '24', n: 'Résistance du ballon', at: '24 Ω environ', ok: true }
      }
    ),
    gp(
      'Le petit bouton rouge est *sorti*. C’est la sécurité : elle coupe tout quand l’eau dépasse la température normale.',
      'ceau',
      { a: { secu: 1, lab: 'sécurité déclenchée' } }
    ),
    hyp('Je pourrais appuyer et partir. Mais elle a sauté *pour une raison*.', 'xox'),
    gp(
      'Le thermostat de régulation ne coupait plus : ses contacts sont collés. L’eau a chauffé, chauffé… jusqu’à la sécurité.',
      'ceau',
      { a: { calc: 1, lab: 'thermostat collé, tartre' } }
    ),
    4,
    gp(
      'Je remplace *le thermostat complet*, sonde bien enfoncée, réglé entre 55 et 60 degrés. Et je détartre.',
      'ceau',
      { a: { lab: 'thermostat neuf' } }
    ),
    5,
    tab('Remise en route, contacteur forcé. À la pince : *9,5 ampères*. Le ballon chauffe.', ['cj!'], {
      sur: 'ce',
      pres: 1,
      me: { t: 'A', a: 'ce.b', v: '9,5', n: 'Courant du chauffe-eau', at: '9,6 A environ', ok: true }
    }),
    tab('Et je remets le contacteur sur *AUTO* avant de partir.', ['cj+']),
    ess('Dernier tour.', 3),
    cr('J’explique : une eau brûlante est un signal, il faut appeler tout de suite.')
  ],
  es: [['Courant en chauffe', '9,5 A'], ['Thermostat réglé', '60 °C'], ['Contacteur sur AUTO']],
  cr: [
    'Eau brûlante, puis plus d’eau chaude.',
    'Thermostat collé : la sécurité a coupé.',
    'Thermostat remplacé, ballon détartré.',
    'Eau trop chaude : couper le ballon et appeler.'
  ],
  ret: 'Une sécurité thermique ne saute pas sans raison. Réarmer sans chercher la cause, c’est laisser un ballon monter en température sans gardien.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_resistance',
  g: 'eau',
  n: 1,
  sim: 'ceres',
  t: 'Le ballon qui ne chauffe plus',
  s: 'Une résistance coupée, prouvée à l’ohmmètre',
  cl: 'M. Meunier',
  h: 'Mardi, 8 h 30',
  tb: FL_TBE,
  hy: ['Le contacteur heures creuses', 'La sécurité thermique', 'La résistance est coupée'],
  p: [
    0,
    arr('Mardi, 8 h 30. Monsieur Meunier n’a plus d’eau chaude depuis trois jours.'),
    cli('Elle est devenue tiède, puis *froide*. Rien n’a sauté.', 0, { b: ['froid', 'Tiède, puis froide'] }),
    1,
    tab(
      'Contacteur sur I : il colle. Je passe la pince sur la phase du chauffe-eau : *zéro ampère*.',
      ['cj!'],
      {
        sur: 'ce',
        pres: 1,
        me: { t: 'A', a: 'ce.b', v: '0,00', n: 'Courant du chauffe-eau', at: '9,6 A environ', ok: false }
      }
    ),
    hyp('Il est alimenté et ne consomme rien. Le circuit est ouvert *quelque part dans le ballon*.', 'x..'),
    2,
    ...sec('C20 chauffe-eau', 2),
    3,
    gp('Capot retiré. La sécurité est *enclenchée*, le bouton n’est pas sorti.', 'ceau', { a: {} }),
    gp(
      'Fils de la résistance débranchés, je mesure entre ses deux bornes : *infini*. Le fil chauffant est rompu.',
      'ceau',
      {
        a: {},
        me: { t: 'R', a: 'R1', b: 'R2', v: 'OL', n: 'Résistance du ballon', at: '24 Ω environ', ok: false }
      }
    ),
    hyp('Pas de fuite vers la cuve, juste une coupure : voilà pourquoi rien n’a sauté.', 'xxo'),
    4,
    gp(
      'Eau fermée, *groupe de sécurité ouvert* pour vider. Dépose, détartrage, résistance neuve, joint neuf.',
      'ceau',
      { a: { calc: 1, lab: '15 ans de calcaire' } }
    ),
    gp('Avant de refermer, je mesure la neuve : *24 ohms*. Une pièce neuve se contrôle aussi.', 'ceau', {
      a: {},
      me: { t: 'R', a: 'R1', b: 'R2', v: '24', n: 'Résistance neuve', at: '24 Ω environ', ok: true }
    }),
    el(
      'Je remplis d’abord, robinet d’eau chaude ouvert, jusqu’à ce que l’eau coule *sans air*. Et seulement après, le courant.',
      { b: ['eau', 'D’abord l’eau'] }
    ),
    5,
    tab('Contacteur forcé, pince sur la phase : *9,6 ampères*. Ça chauffe.', ['cj!'], {
      sur: 'ce',
      pres: 1,
      me: { t: 'A', a: 'ce.b', v: '9,6', n: 'Courant du chauffe-eau', at: '9,6 A environ', ok: true }
    }),
    ess('Contacteur remis sur AUTO, joint sec.', 4),
    cr('Eau chaude ce soir, le temps d’une chauffe complète.')
  ],
  es: [
    ['Courant en chauffe', '9,6 A'],
    ['Isolement vers la cuve', '> 100 MΩ'],
    ['Aucune fuite au joint'],
    ['Contacteur sur AUTO']
  ],
  cr: [
    'Plus d’eau chaude, rien n’a sauté.',
    'Résistance coupée : mesure infinie.',
    'Résistance et joint remplacés.',
    'Manœuvrer le groupe de sécurité une fois par mois.'
  ],
  ret: 'Résistance = tension au carré divisée par la puissance. 230 × 230 ÷ 2 200 = 24 Ω. Infini : coupée. Et on remplit toujours avant de mettre sous tension.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_contacteur',
  g: 'eau',
  n: 2,
  sim: 'cehc',
  t: 'Le contacteur muet',
  s: 'Suivre la commande heures creuses pas à pas',
  cl: 'M. Olivier',
  h: 'Mercredi, 22 h 45',
  dec: 'nuit',
  tb: FL_TBE,
  m: {
    cir: 'ce',
    on: ['Q', 'Q2', 'T'],
    open: ['T.C2~K.A1'],
    lab: { Q: 'C20 ballon', Q2: 'C2 commande', T: 'Compteur', K: 'Contacteur', CE: 'Ballon' }
  },
  hy: ['La résistance du ballon', 'La bobine du contacteur', 'L’ordre du compteur n’arrive pas'],
  p: [
    0,
    arr('Mercredi, 22 h 45. Les heures creuses ont commencé. Monsieur Olivier attend son *clac*.'),
    cli('Depuis qu’on a changé mon compteur, plus d’eau chaude, sauf si je mets *le bouton sur I*.', 0, {
      b: ['temps', 'Depuis le compteur']
    }),
    1,
    ban(
      'Deux circuits à ne pas confondre : la *puissance*, du disjoncteur au ballon, et la *commande*, du compteur à la bobine.',
      '',
      { hl: 'K' }
    ),
    hyp('Sur I, l’eau chauffe : le ballon et les contacts sont bons. Il reste la commande.', 'x..'),
    3,
    ban(
      'Bobine du contacteur, bornes A1 et A2, en heures creuses : *zéro volt*. On ne lui dit rien.',
      'K T',
      { me: { t: 'V', a: 'K.A1', b: 'K.A2', n: 'Bobine, heures creuses', at: '230 V', ok: false } }
    ),
    ban('Je remonte. À la sortie du compteur, borne C2 : *la tension y est*. L’ordre part bien.', 'K T Q2', {
      me: { t: 'V', a: 'T.C2', b: 'Q2.N', n: 'Sortie C2 du compteur', at: '230 V', ok: true }
    }),
    hyp('Il part du compteur et n’arrive pas à la bobine. Entre les deux, *un seul fil*.', 'xxo'),
    2,
    ...sec('C2 commande', 1),
    3,
    gp('Continuité du petit fil entre C2 et A1 : *infini*. Il a été coupé, ou jamais remis.', 'bornier', {
      a: {
        t: 'Contacteur jour/nuit',
        f: [
          ['A1', 'R', 'sorti'],
          ['A2', 'N'],
          ['1', 'L'],
          ['2', 'R']
        ]
      },
      me: { t: 'C', a: 'A1', v: 'OL', n: 'Fil C2 vers A1', at: 'presque 0 Ω', ok: false }
    }),
    4,
    gp(
      'Fil remplacé, en 1,5 millimètre carré, embouts serrés des deux côtés. *Pas touche aux plombs* du compteur : seules C1 et C2 sont pour nous.',
      'bornier',
      {
        a: {
          t: 'Contacteur jour/nuit',
          f: [
            ['A1', 'R'],
            ['A2', 'N'],
            ['1', 'L'],
            ['2', 'R']
          ]
        }
      }
    ),
    5,
    ban(
      'Remise sous tension, en heures creuses : *clac*. La bobine est alimentée, le ballon chauffe.',
      'K T CE',
      { acts: ['fix'], me: { t: 'A', a: 'K.2~CE.L', n: 'Courant du ballon', at: '13 A environ', ok: true } }
    ),
    ess('Je vérifie le contacteur dans ses trois positions.', 3),
    cr('Je note l’heure de l’essai : il doit coller tout seul, sans qu’on le force.')
  ],
  es: [['AUTO : il colle en heures creuses'], ['0 : il décolle'], ['Remis sur AUTO']],
  cr: [
    'Chauffe-eau froid, sauf en marche forcée.',
    'Fil de commande C2 vers A1 coupé.',
    'Fil remplacé, essai en heures creuses.',
    'Rien à prévoir.'
  ],
  ret: 'Ça marche sur I et pas sur AUTO : la puissance est bonne, la commande est coupée. On part de la bobine et on remonte vers le compteur.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr }) => ({
  id: 'f_enplein',
  g: 'eau',
  n: 1,
  t: 'La facture qui grimpe',
  s: 'Un chauffe-eau qui marche… au mauvais moment',
  cl: 'Mme Blanc',
  h: 'Vendredi, 15 h',
  tb: FL_TBE,
  tb0: ['cj!'],
  hy: [
    'Le compteur se trompe',
    'Le chauffe-eau chauffe en heures pleines',
    'Un appareil consomme en cachette'
  ],
  p: [
    0,
    arr('Vendredi, 15 h. Aucune panne. Juste une facture qui a doublé.'),
    cli('Je n’ai rien changé. *Le compteur est faux*, c’est sûr.', 0, { b: ['quest', 'Compteur faux ?'] }),
    el('C’est très rare. Mais on va mesurer, plutôt que de se faire des idées.', { b: ['pt', 'Mesurons'] }),
    1,
    gp('Tout paraît éteint, et le compteur affiche *2 310 voltampères* en plein après-midi.', 'linky', {
      a: { l1: 'PUISSANCE', l2: '2 310 VA' }
    }),
    hyp('Quelque chose de gros tourne. Je coupe les circuits un par un, en regardant l’écran.', 'x..'),
    tab('Lave-linge, plaque, cuisine : l’écran ne bouge pas. *Chauffe-eau* : il tombe à 110.', [
      'll-',
      'pl-',
      'cu-',
      'ce-'
    ]),
    hyp('Trouvé. Mais que fait un chauffe-eau à 15 heures, avec un contrat heures creuses ?', 'xox'),
    tab(
      'Le contacteur est sur *I* : marche forcée. Quelqu’un l’a mis là un jour de froid, et l’a oublié.',
      [],
      { sur: 'cj', pres: 1 }
    ),
    3,
    gp(
      'En heures pleines, le ballon se remet à chauffer *à chaque robinet ouvert*, au tarif le plus cher.',
      'jauge',
      {
        a: {
          min: 0,
          max: 24,
          v: 9,
          t: 'Chauffe par jour, en heures pleines',
          n: '9 h',
          li: [[5, 'la nuit, en général']]
        }
      }
    ),
    4,
    tab('Je remets le contacteur sur *AUTO*. Il se tait aussitôt. Il recollera cette nuit.', [
      'cj+',
      'ce+',
      'll+',
      'pl+',
      'cu+'
    ]),
    cli('C’est tout ?', 1, { b: ['quest', 'C’est tout ?'] }),
    el('C’est tout. Je vous montre les trois positions, et je les écris sur la porte du tableau.', {
      b: ['oui', 'AUTO, toujours']
    }),
    5,
    gp('Le compteur est retombé à *110 voltampères* : la box et le réfrigérateur.', 'linky', {
      a: { l1: 'PUISSANCE', l2: '110 VA' }
    }),
    ess('Dernier tour.', 3),
    cr('Je note l’index : on comparera dans un mois.')
  ],
  es: [['Puissance au repos', '110 VA'], ['Contacteur sur AUTO'], ['Consigne écrite au tableau']],
  cr: [
    'Facture doublée, sans panne.',
    'Contacteur jour/nuit laissé en marche forcée.',
    'Remis sur AUTO, client formé.',
    'Forcer une fois : penser à remettre sur AUTO.'
  ],
  ret: 'I, 0, AUTO. En marche forcée, le ballon chauffe jour et nuit. Pour trouver un gros consommateur : on coupe les circuits un par un en lisant la puissance au compteur.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_convecteur',
  g: 'eau',
  n: 1,
  t: 'La chambre à 14 degrés',
  s: 'Un radiateur alimenté qui ne chauffe pas',
  cl: 'Mme Noel',
  h: 'Jeudi, 8 h 15',
  dec: 'neige',
  tb: [
    ['ID1:AC', 'ec:16', 'ch:20:Chauffage étage', 'pr:20:Prises salon'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['Le circuit de chauffage est coupé', 'Le thermostat du radiateur', 'La résistance du radiateur'],
  p: [
    0,
    arr('Jeudi, 8 h 15. Neige dehors, et 14 degrés dans la chambre de madame Noel.'),
    cli('Le voyant du radiateur est *allumé*, mais il reste froid. Les autres chauffent.', 0, {
      b: ['froid', 'Voyant allumé, froid']
    }),
    1,
    hyp('Les autres radiateurs du même circuit chauffent : le tableau est bon.', 'x..'),
    3,
    gp(
      'Thermostat au maximum. À la sortie de câble, phase et neutre : *229 volts*. Il est bien nourri.',
      'bornier',
      {
        a: {
          t: 'Sortie de câble du radiateur',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['FP', '#22262e']
          ]
        },
        me: { t: 'V', a: 'L', b: 'N', v: '229', n: 'Phase et neutre', at: '230 V', ok: true }
      }
    ),
    gp('À la pince : *0,02 ampère*. Un radiateur de 1 500 watts devrait en prendre 6,5.', 'bornier', {
      a: {
        t: 'Sortie de câble du radiateur',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['FP', '#22262e']
        ]
      },
      me: { t: 'A', a: 'L', v: '0,02', n: 'Courant, thermostat au maximum', at: '6,5 A', ok: false }
    }),
    2,
    ...sec('C20 chauffage étage', 1),
    3,
    gp('Radiateur ouvert, résistance débranchée : *infini*. Pour 1 500 watts, j’attends 35 ohms.', 'app', {
      a: { q: 'rad', fi: 1 },
      me: { t: 'R', a: 'p', b: 'n', v: 'OL', n: 'Résistance du radiateur', at: '35 Ω environ', ok: false }
    }),
    hyp('Le voyant montre que la carte est alimentée. Il ne dit rien de *la résistance*.', 'xxo'),
    4,
    cli('On change la pièce ?', 0, { b: ['quest', 'La pièce ?'] }),
    el(
      'Elle ne se fait plus. Un radiateur neuf à inertie, *même puissance*, mêmes trois fils : une heure de travail.',
      { b: ['chaud', 'Un neuf, même puissance'] }
    ),
    gp(
      'Phase, neutre, et le *fil pilote noir*. Pas de vert-jaune : l’appareil est de classe II, double isolation. On l’isole au fond de la boîte.',
      'bornier',
      {
        a: {
          t: 'Sortie de câble du radiateur',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['FP', '#22262e']
          ]
        }
      }
    ),
    5,
    gp('Le nouveau prend *6,4 ampères*, et la chambre respire déjà.', 'bornier', {
      a: {
        t: 'Sortie de câble du radiateur',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['FP', '#22262e']
        ]
      },
      me: { t: 'A', a: 'L', v: '6,4', n: 'Courant en chauffe', at: '6,5 A', ok: true }
    }),
    ess('Le programmateur aussi doit être obéi.', 3),
    cr('Et rien ne sèche sur un radiateur : je le dis à chaque fois.')
  ],
  es: [['Courant en chauffe', '6,4 A'], ['Confort et Éco obéissent'], ['Fixation solide, 15 cm du sol']],
  cr: [
    'Radiateur froid, voyant allumé.',
    'Résistance coupée.',
    'Radiateur remplacé, même puissance.',
    'Ne pas couvrir les radiateurs.'
  ],
  ret: 'Tension présente, courant nul : l’appareil est ouvert à l’intérieur. Ces deux mesures suffisent pour innocenter l’installation.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr }) => ({
  id: 'f_pilote',
  g: 'eau',
  n: 3,
  t: 'Bloqué en Éco',
  s: 'Lire un ordre sur le fil pilote',
  cl: 'M. Guerin',
  h: 'Lundi, 18 h',
  dec: 'pluie',
  tb: [
    ['ID1:AC', 'ec:16', 'ch:20:Chauffage étage', 'pr:20:Prises salon'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['Les radiateurs', 'Le programmateur', 'Le fil pilote est coupé'],
  p: [
    0,
    arr('Lundi, 18 h. Monsieur Guerin règle 20 degrés, et n’en obtient que 16.'),
    cli('*Tous* les radiateurs plafonnent. Le programmateur dit pourtant « Confort ».', 0, {
      b: ['temps', 'Confort affiché']
    }),
    1,
    hyp('Quatre radiateurs qui font la même chose au même moment : ils obéissent *au même ordre*.', 'x..'),
    3,
    gp(
      'Le fil pilote est noir. Je mesure entre lui et le *neutre* : *230 volts*. En langage de radiateur, ça veut dire Éco.',
      'bornier',
      {
        a: {
          t: 'Sortie de câble du radiateur',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['FP', '#22262e']
          ]
        },
        me: { t: 'V', a: 'FP', b: 'N', v: '230', n: 'Fil pilote et neutre', at: '0 V en Confort', ok: false }
      }
    ),
    gp(
      'Le code est simple. Rien : *Confort*. Alternance complète : *Éco*. Demi-alternance négative : *hors gel*. Positive : *arrêt*.',
      'plaque',
      {
        a: {
          t: 'FIL PILOTE',
          l: [
            ['0 V', 'Confort'],
            ['230 V', 'Éco', 1],
            ['demie négative', 'Hors gel'],
            ['demie positive', 'Arrêt']
          ]
        }
      }
    ),
    hyp(
      'Un fil pilote coupé donnerait zéro, donc Confort. Ici l’ordre arrive bien, et *c’est le mauvais*.',
      'x.x'
    ),
    2,
    tab(
      'Je coupe le chauffage avant de toucher au programmateur. Attention : le fil pilote peut rester sous tension *par un autre circuit*, je le vérifie au VAT.',
      ['ch-']
    ),
    3,
    gp(
      'Programmateur débranché, sa sortie reste *collée* : le petit relais est soudé en position Éco.',
      'contact',
      { a: { ferme: 1, sale: 1, lab: 'contact soudé' } }
    ),
    hyp('L’écran dit Confort, le relais dit Éco. Les radiateurs écoutent *le relais*.', 'xox'),
    4,
    gp(
      'Programmateur remplacé. Le fil pilote se raccorde sur la même phase que les radiateurs, et *jamais au vert-jaune* : sur un appareil, on ne le relie à rien si on ne s’en sert pas.',
      'bornier',
      {
        a: {
          t: 'Programmateur',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['FP', '#22262e']
          ]
        }
      }
    ),
    5,
    gp('En Confort, fil pilote et neutre : *0 volt*. Je passe en Éco : 230. Il obéit.', 'bornier', {
      a: {
        t: 'Sortie de câble du radiateur',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['FP', '#22262e']
        ]
      },
      me: { t: 'V', a: 'FP', b: 'N', v: '0', n: 'Fil pilote, en Confort', at: '0 V en Confort', ok: true }
    }),
    ess('Un ordre, un regard sur chaque radiateur.', 3),
    cr('Et je règle les horaires avec lui.')
  ],
  es: [['Confort', '0 V'], ['Éco', '230 V'], ['Quatre radiateurs obéissent']],
  cr: [
    'Tous les radiateurs bloqués en Éco.',
    'Relais du programmateur collé.',
    'Programmateur remplacé.',
    'Horaires réglés avec le client.'
  ],
  ret: 'Fil pilote et neutre : 0 V, Confort. 230 V, Éco. Tous les radiateurs se trompent ensemble : c’est l’ordre, pas les radiateurs.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_vmc',
  g: 'eau',
  n: 2,
  t: 'La buée partout',
  s: 'VMC à l’arrêt : électrique ou mécanique ?',
  cl: 'Mme Roux',
  h: 'Mardi, 10 h 15',
  dec: 'pluie',
  tb: [
    ['ID1:AC', 'ec:16', 'vm:2', 'pr:20:Prises salon'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: { cir: 'vmc', on: ['Q', 'C'], lab: { Q: 'VMC', C: 'PV / GV', V: 'Caisson' } },
  hy: ['Pas de tension au moteur', 'Le moteur est grillé', 'La turbine est bloquée'],
  p: [
    0,
    arr('Mardi, 10 h 15. Des vitres qui ruissellent et du noir dans les angles.'),
    cli('Je n’entends plus la ventilation. Depuis quand ? *Aucune idée*.', 0, {
      b: ['eau', 'De la buée partout']
    }),
    1,
    gp(
      'Le test de la feuille de papier : sur la bouche de la salle de bains, elle *tombe*. Aucune aspiration.',
      'dcl',
      { a: {} }
    ),
    tab(
      'Son disjoncteur est levé. Une VMC tourne *en permanence* : elle a son circuit à elle, et on ne le coupe pas la nuit.',
      [],
      { sur: 'vm' }
    ),
    hyp('Trois pistes, et une échelle : le caisson est dans les combles.', '...'),
    3,
    ban('Au caisson, petite vitesse : *la tension est là*.', 'C V', {
      me: { t: 'V', a: 'V.V1', b: 'V.N', n: 'Moteur, petite vitesse', at: '230 V', ok: true }
    }),
    hyp('Le courant arrive. J’écarte la commande et le câble.', 'x..'),
    2,
    ...sec('VMC', 2),
    3,
    ban(
      'Hors tension, l’enroulement : *presque mille ohms*. Un moteur grillé donnerait l’infini, ou presque rien.',
      'C V',
      {
        acts: ['Q'],
        sans: 1,
        me: { t: 'R', a: 'V.V1', b: 'V.N', n: 'Enroulement petite vitesse', at: '≈ 1 kΩ', ok: true }
      }
    ),
    hyp(
      'Moteur bon, tension bonne. Je pose le multimètre et j’essaie de tourner la turbine à la main : *elle est collée*.',
      'xxo'
    ),
    4,
    el(
      'Douze ans de poussière et de graisse. Je dépose la turbine, je la lave, je nettoie les bouches et je refixe une gaine percée.',
      { b: ['outil', 'Un grand nettoyage'] }
    ),
    5,
    ban('Elle tourne. En grande vitesse aussi. Le moteur prend son courant normal.', 'C V', {
      acts: ['Q'],
      me: { t: 'A', a: 'C.1~V.V1', n: 'Courant, petite vitesse', at: '0,2 A environ', ok: true }
    }),
    ess('La feuille de papier reste plaquée à chaque bouche.', 3),
    cr('Bouches à nettoyer tous les trois mois, je le mets dans son téléphone.')
  ],
  es: [['Aspiration à chaque bouche'], ['Grande vitesse en cuisine'], ['Entrées d’air des fenêtres libres']],
  cr: [
    'VMC arrêtée, humidité dans le logement.',
    'Turbine bloquée par la graisse.',
    'Caisson et bouches nettoyés, gaine refixée.',
    'Nettoyer les bouches tous les trois mois.'
  ],
  ret: 'Tension bonne, enroulement bon : la panne n’est pas électrique. Un électricien pose aussi la main sur la mécanique, hors tension.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_chaudiere',
  g: 'eau',
  n: 3,
  t: 'La chaudière se met en défaut',
  s: 'Phase et neutre inversés, et la flamme devient invisible',
  cl: 'M. Dupuis',
  h: 'Mercredi, 11 h',
  dec: 'neige',
  tb: [
    ['ID1:AC', 'ec:16', 'cg:16', 'pr:20:Prises salon'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['La chaudière est défectueuse', 'Phase et neutre sont inversés', 'Il n’y a pas de terre'],
  p: [
    0,
    arr('Mercredi, 11 h. Le chauffagiste a tout vérifié. Il a demandé un électricien.'),
    cli('Elle s’allume dix secondes, puis *défaut de flamme*. Et pourtant, la flamme, on la voit !', 0, {
      b: ['chaud', '10 secondes, puis stop']
    }),
    el('Et avant les travaux du tableau, elle marchait ?', { b: ['quest', 'Des travaux ?'] }),
    cli('Oui. On a refait le tableau la semaine dernière.', 1, { b: ['temps', 'La semaine dernière'] }),
    1,
    hyp(
      'Une chaudière « voit » la flamme en y faisant passer *un minuscule courant*, de la phase vers la terre. Je tiens peut-être quelque chose.',
      '...'
    ),
    3,
    gp('À son bornier, entre L et N : *231 volts*. Une mesure rapide dirait que tout va bien.', 'bornier', {
      a: {
        t: 'Bornier de la chaudière',
        f: [
          ['L', 'N'],
          ['N', 'L'],
          ['PE', 'T']
        ]
      },
      me: { t: 'V', a: 'L', b: 'N', v: '231', n: 'Entre L et N', at: '230 V', ok: true }
    }),
    gp('Mais entre la borne L et *la terre* : *1 volt*. La phase n’est pas là où elle devrait.', 'bornier', {
      a: {
        t: 'Bornier de la chaudière',
        f: [
          ['L', 'N'],
          ['N', 'L'],
          ['PE', 'T']
        ]
      },
      me: { t: 'V', a: 'L', b: 'PE', v: '1', n: 'Entre L et la terre', at: '230 V', ok: false }
    }),
    gp(
      'Entre N et la terre : *230*. Voilà : phase et neutre sont *croisés*. La terre, elle, est bonne.',
      'bornier',
      {
        a: {
          t: 'Bornier de la chaudière',
          f: [
            ['L', 'N'],
            ['N', 'L'],
            ['PE', 'T']
          ]
        },
        me: { t: 'V', a: 'N', b: 'PE', v: '230', n: 'Entre N et la terre', at: 'presque 0 V', ok: false }
      }
    ),
    hyp(
      'Une lampe s’en moque. Cette chaudière, non : sa détection de flamme *exige la phase à sa place*.',
      'xox'
    ),
    2,
    ...sec('C16 chaudière', 0),
    4,
    gp(
      'Je remets la phase sur L et le neutre sur N. Et je vérifie l’origine : l’inversion était *au disjoncteur*, tout le circuit était à l’envers.',
      'bornier',
      {
        a: {
          t: 'Bornier de la chaudière',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['PE', 'T']
          ]
        }
      }
    ),
    5,
    gp('Borne L et terre : *230 volts*. L’ordre est le bon.', 'bornier', {
      a: {
        t: 'Bornier de la chaudière',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['PE', 'T']
        ]
      },
      me: { t: 'V', a: 'L', b: 'PE', v: '230', n: 'Entre L et la terre', at: '230 V', ok: true }
    }),
    ess('Dix secondes, vingt, une minute… la flamme tient.', 3),
    cr('Je contrôle la polarité des autres circuits du nouveau tableau.')
  ],
  es: [['Chaudière en marche, 15 min'], ['Polarité des autres circuits'], ['Terre de la chaudière', '0,3 Ω']],
  cr: [
    'Chaudière en défaut de flamme après 10 s.',
    'Phase et neutre inversés au disjoncteur.',
    'Polarité rétablie, autres circuits contrôlés.',
    'Après des travaux au tableau : contrôler la polarité.'
  ],
  ret: '230 V entre L et N ne prouve pas que chacun est à sa place. La polarité se contrôle avec la terre : L et terre, 230. N et terre, presque 0.'
}));
