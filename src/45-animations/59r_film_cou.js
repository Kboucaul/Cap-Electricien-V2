/** Interventions filmées : plus de courant (voir 59m_film_moteur.js) */

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_deuxprises',
  g: 'cou',
  n: 1,
  sim: 'open_L',
  t: 'Deux prises mortes sur trois',
  s: 'Suivre la phase de prise en prise',
  cl: 'M. Girard',
  h: 'Mardi, 11 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: {
    cir: 'repiq',
    on: ['Q'],
    open: ['P1.L~P2.L'],
    lab: { Q: 'C20 salon', P1: 'Prise télé', P2: 'Prise canapé', P3: 'Prise fenêtre' }
  },
  hy: [
    'Le disjoncteur a sauté',
    'La phase est coupée entre la 1re et la 2e prise',
    'Les deux prises sont usées'
  ],
  p: [
    0,
    arr('Mardi, 11 h. Dans le salon de monsieur Girard, une prise marche, deux sont mortes.'),
    cli('La télé fonctionne. La lampe du canapé et celle de la fenêtre, *rien*.', 0, {
      b: ['prise', 'Deux mortes']
    }),
    1,
    tab(
      'Tous les leviers sont levés. Si le circuit alimente encore la télé, le tableau n’y est pour rien.',
      [],
      { sur: 'pr' }
    ),
    hyp(
      'Dans un circuit de prises, chacune repart vers la suivante. Une connexion lâche, et *toutes les suivantes* meurent.',
      'x..'
    ),
    3,
    ban('Gants et écran, je mesure sur la prise qui marche : la tension est *normale*.', 'P1 P2', {
      me: { t: 'V', a: 'P1.L', b: 'P1.N', n: 'Prise télé, phase et neutre', at: '230 V', ok: true }
    }),
    ban('Sur la prise du canapé, entre phase et neutre : *2 volts*. Autant dire rien.', 'P1 P2', {
      me: { t: 'V', a: 'P2.L', b: 'P2.N', n: 'Prise canapé, phase et neutre', at: '230 V', ok: false }
    }),
    ban(
      'Je ne m’arrête pas là. Phase et terre : *zéro aussi*. C’est donc la phase qui n’arrive pas. Si le neutre manquait, je lirais 230 ici.',
      'P1 P2',
      {
        me: { t: 'V', a: 'P2.L', b: 'P2.PE', n: 'Prise canapé, phase et terre', at: '230 V', ok: false }
      }
    ),
    hyp('Entre la bonne prise et la mauvaise, il n’y a qu’un morceau de fil et *deux bornes*.', 'xox'),
    2,
    ...sec('C20 prises salon', 1),
    4,
    gp(
      'Je démonte la prise de la télé, *celle qui marche*. Le fil de départ est sorti de la borne : il était mal enfoncé.',
      'borne',
      { a: { L: 'sorti' } }
    ),
    gp(
      'Fil recoupé, dénudé à la longueur indiquée sur la prise, enfoncé à fond. Et je tire dessus : *il doit tenir*.',
      'denude',
      { a: { t: 'bon', cote: '10 mm', lab: 'à fond, sans cuivre visible' } }
    ),
    5,
    ban('Remise sous tension : la prise du canapé est revenue, celle de la fenêtre aussi.', 'P2 P3', {
      acts: ['fix'],
      me: { t: 'V', a: 'P3.L', b: 'P3.N', n: 'Prise fenêtre, phase et neutre', at: '230 V', ok: true }
    }),
    ess('Je vérifie la terre en même temps, sur les trois.', 4),
    cr('La panne était dans la prise qui marchait : je l’écris, ça surprend toujours.')
  ],
  es: [
    ['Trois prises alimentées', '228 V'],
    ['Terre continue', '0,4 Ω'],
    ['Connexions tirées à la main'],
    ['Prises refixées droites']
  ],
  cr: [
    'Deux prises sur trois sans tension.',
    'Phase sortie de la borne de la première prise.',
    'Connexion refaite, trois prises contrôlées.',
    'Rien à prévoir.'
  ],
  ret: 'La panne est entre la dernière prise qui marche et la première qui ne marche plus. On ouvre les deux.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_faux230',
  g: 'cou',
  n: 2,
  sim: 'open_N',
  t: 'Il y a du 230, mais rien ne marche',
  s: 'Le neutre coupé, le piège du tournevis testeur',
  cl: 'M. Lambert',
  h: 'Jeudi, 15 h 30',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises chambre', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: {
    cir: 'repiq',
    on: ['Q', 'P2=lampe'],
    open: ['P1.N~P2.N'],
    lab: { Q: 'C20 chambre', P1: 'Prise porte', P2: 'Prise lit', P3: 'Prise bureau' }
  },
  hy: ['La lampe est morte', 'La phase est coupée', 'Le neutre est coupé'],
  p: [
    0,
    arr('Jeudi, 15 h 30. Monsieur Lambert a déjà cherché tout seul.'),
    cli(
      'Mon tournevis testeur *s’allume* dans la prise. Il y a du courant ! Mais la lampe reste éteinte.',
      0,
      { b: ['lampe', 'Le testeur s’allume'] }
    ),
    el('Le tournevis ne voit que la phase. Le courant, lui, a besoin *d’un aller et d’un retour*.', {
      b: ['quest', 'Et le retour ?']
    }),
    1,
    ban(
      'Trois prises qui se suivent. Celle de la porte marche, celle du lit ne fait rien, avec une lampe branchée.',
      '',
      { hl: 'P2' }
    ),
    hyp('La lampe marche ailleurs, je l’ai essayée. Restent les deux fils.', 'x..'),
    3,
    ban('Phase et neutre à la prise du lit : *zéro volt*.', 'P1 P2', {
      me: { t: 'V', a: 'P2.L', b: 'P2.N', n: 'Phase et neutre', at: '230 V', ok: false }
    }),
    ban('Phase et terre : *230*. La phase est donc bien là, monsieur Lambert avait raison.', 'P1 P2', {
      me: { t: 'V', a: 'P2.L', b: 'P2.PE', n: 'Phase et terre', at: '230 V', ok: true }
    }),
    ban(
      'Et maintenant neutre et terre : *230 aussi* ! Le fil bleu est sous tension, à travers la lampe. Le bleu n’est jamais « sans danger ».',
      'P1 P2',
      {
        me: { t: 'V', a: 'P2.N', b: 'P2.PE', n: 'Neutre et terre', at: 'presque 0 V', ok: false }
      }
    ),
    hyp('Zéro, 230, 230 : c’est la signature d’un *neutre coupé* en amont.', 'xxo'),
    2,
    ...sec('C20 prises chambre', 0),
    4,
    gp(
      'Dans la prise de la porte, le bleu du départ est *à moitié sorti*. Je le refais, et je tire dessus.',
      'borne',
      { a: { N: 'sorti' } }
    ),
    5,
    ban('Phase et neutre : la tension est revenue, et la lampe s’allume.', 'P1 P2', {
      acts: ['fix'],
      me: { t: 'V', a: 'P2.L', b: 'P2.N', n: 'Phase et neutre', at: '230 V', ok: true }
    }),
    ess('Neutre et terre, je le mesure aussi : presque rien, comme il faut.', 4),
    cr('Et je conseille d’oublier le tournevis testeur.')
  ],
  es: [
    ['Phase et neutre', '228 V'],
    ['Neutre et terre', '2 V'],
    ['Trois prises essayées'],
    ['Terre continue', '0,5 Ω']
  ],
  cr: [
    'Prise « avec du courant » mais rien ne marche.',
    'Neutre coupé à la prise précédente.',
    'Connexion refaite, circuit contrôlé.',
    'Un tournevis testeur ne prouve rien.'
  ],
  ret: 'Trois mesures : phase-neutre, phase-terre, neutre-terre. 0, 230, 230 : le neutre est coupé. 0, 0, 0 : c’est la phase.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_fume',
  g: 'cou',
  n: 2,
  sim: 'borne',
  t: 'La prise qui grésille',
  s: 'Une borne desserrée qui chauffe',
  cl: 'Mme Simon',
  h: 'Mercredi, 8 h',
  dec: 'neige',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['Une surcharge', 'Un mauvais serrage qui chauffe', 'Un court-circuit'],
  p: [
    0,
    arr('Mercredi, 8 h. Il fait froid, et le radiateur d’appoint de madame Simon tourne à fond.'),
    cli('La prise fait un petit bruit, *bzzz*, et elle est devenue marron.', 0, {
      b: ['son', 'Ça grésille']
    }),
    el('Débranchez le radiateur maintenant, et ne le rebranchez nulle part avant mon passage.', {
      b: ['coup', 'On débranche']
    }),
    1,
    gp('La façade a jauni autour d’un seul trou. *Une seule borne* a chauffé, pas les deux.', 'prise', {
      a: { brule: 1 }
    }),
    hyp('Aucun disjoncteur n’est tombé, et c’est normal : le courant n’a jamais dépassé la limite.', '...'),
    gp('Le radiateur : 2 000 watts, 8,7 ampères. La prise en accepte 16. *Pas de surcharge*.', 'plaque', {
      a: {
        t: 'RADIATEUR',
        l: [
          ['Tension', '230 V ~'],
          ['Puissance', '2 000 W', 1]
        ],
        lab: '2 000 ÷ 230 = 8,7 A'
      }
    }),
    2,
    ...sec('C20 prises salon', 2),
    3,
    gp(
      'Derrière, la borne de phase est noire, le plastique a fondu. La vis tourne *dans le vide* : elle n’a jamais été serrée.',
      'borne',
      { a: { L: 'brule', lab: 'borne desserrée' } }
    ),
    hyp(
      'Un mauvais contact, c’est une petite résistance. À 9 ampères, elle devient *un radiateur miniature* dans le mur.',
      'xox'
    ),
    4,
    gp(
      'Prise neuve. Je coupe le fil *jusqu’au cuivre bien brillant* : un fil noirci ne se resserre pas, il se recoupe.',
      'denude',
      { a: { t: 'bon', lab: 'cuivre propre' } }
    ),
    gp('Chaque vis est serrée à fond, chaque fil est tiré à la main.', 'borne', {
      a: { lab: 'serré et vérifié' }
    }),
    5,
    gp(
      'Radiateur à fond, je mesure entre l’entrée et la sortie de la borne : presque rien, *0,02 volt*. Plus de chute, plus de chauffe.',
      'borne',
      {
        a: {},
        me: { t: 'V', a: 'L', v: '0,02', n: 'Aux bornes du contact, à 9 A', at: 'presque 0 V', ok: true }
      }
    ),
    ess('Une demi-heure de marche, main sur la façade.', 4),
    cr('Je contrôle les autres prises : elles ont été posées par la même personne.')
  ],
  es: [
    ['Prise froide après 30 min'],
    ['Tension en charge', '226 V'],
    ['Autres prises resserrées'],
    ['Terre continue', '0,4 Ω']
  ],
  cr: [
    'Prise brunie qui grésille.',
    'Borne de phase desserrée : échauffement local.',
    'Prise remplacée, conducteurs recoupés.',
    'Prise tiède, brune ou bruyante : on coupe et on appelle.'
  ],
  ret: 'Un mauvais serrage ne fait sauter aucune protection : ni disjoncteur, ni différentiel. Seuls l’œil, le nez et l’oreille le trouvent avant l’incendie.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr }) => ({
  id: 'f_enedis',
  g: 'cou',
  n: 1,
  sim: 'reseau',
  t: 'Le quartier est noir',
  s: 'Savoir où s’arrête ton travail',
  cl: 'Mme Perrin',
  h: 'Dimanche, 21 h',
  dec: 'pluie',
  noir: 1,
  reseau0: 1,
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ce:20'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['Le disjoncteur général', 'Le compteur a coupé', 'Le réseau, avant la maison'],
  p: [
    0,
    arr('Dimanche, 21 h. Coup de vent, et la maison de madame Perrin s’éteint.'),
    cli('Tout s’est coupé d’un coup. Je n’ai rien touché.', 0, { b: ['noir', 'Plus rien'] }),
    el('Avant tout : chez les voisins, c’est allumé ? Et les lampadaires ?', { b: ['quest', 'Et dehors ?'] }),
    cli('Ah non… Toute la rue est noire.', 0, { b: ['noir', 'La rue aussi'] }),
    1,
    tab('Au tableau, *tout est levé*. L’écran du compteur est éteint : il ne reçoit rien.', [], {
      sur: 'cpt',
      pres: 1
    }),
    gp(
      'Un compteur qui a coupé pour dépassement garde un message. Celui-ci est *complètement noir*.',
      'linky',
      { a: { noir: 1 } }
    ),
    hyp('Un dernier contrôle, pour être sûr et pour pouvoir l’écrire.', 'xx.'),
    3,
    tab(
      'En amont du disjoncteur général, entre les deux arrivées : *zéro volt*. L’électricité ne vient plus jusqu’ici.',
      [],
      {
        sur: 'gen',
        pres: 1,
        me: { t: 'V', a: 'gen.hL', b: 'gen.hN', v: '0', n: 'Arrivée du général', at: '230 V', ok: false }
      }
    ),
    hyp(
      'Mon travail commence *après* ce disjoncteur. Avant, c’est le gestionnaire du réseau, et lui seul.',
      'xxo'
    ),
    4,
    el(
      'J’appelle le dépannage Enedis. Le numéro est sur votre facture. Ils ont déjà l’incident : retour prévu vers 23 heures.',
      { b: ['eclair', 'Enedis est prévenu'] }
    ),
    tab(
      'En attendant, je baisse les gros appareils. Au retour du courant, *tout ne démarrera pas d’un coup*.',
      ['pl-', 'll-', 'ce-']
    ),
    5,
    el(
      'Quand la lumière revient, vous remontez ces trois leviers, un par un. Et on garde le congélateur fermé.',
      { b: ['oui', 'Un par un'] }
    ),
    ess('Je laisse madame Perrin avec une consigne claire.', 3),
    cr('Pas de réparation à facturer : un diagnostic, honnête et écrit.')
  ],
  es: [
    ['Aucun défaut dans la maison'],
    ['Enedis prévenu, incident connu'],
    ['Consigne de remise en route donnée']
  ],
  cr: [
    'Maison entière sans courant, rue éteinte.',
    'Coupure du réseau public.',
    'Aucune : hors de l’installation du client.',
    'Remonter les gros circuits un par un au retour.'
  ],
  ret: 'Voisins éteints, compteur noir, zéro volt à l’arrivée : la panne est avant toi. On n’ouvre jamais ce qui est scellé, on appelle le réseau.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, tab }) => ({
  id: 'f_neutretri',
  g: 'cou',
  n: 4,
  t: 'Les ampoules éclatent',
  s: 'Neutre perdu en triphasé : couper d’abord',
  cl: 'M. Colin',
  h: 'Samedi, 18 h 15',
  dec: 'nuit',
  hy: ['Des ampoules de mauvaise qualité', 'Le neutre du triphasé est coupé', 'Une surcharge'],
  p: [
    0,
    arr('Samedi, 18 h 15. Une ferme en triphasé, et une situation qui ne peut pas attendre.'),
    cli('Des ampoules *éclatent*, d’autres faiblissent. La télé vient de griller !', 0, {
      b: ['eclair', 'Ça éclate']
    }),
    el('*Coupez le disjoncteur général, tout de suite.* On discute après.', { b: ['coup', 'Coupez tout'] }),
    1,
    hyp(
      'Trop fort ici, trop faible là, au même moment : je pense à une seule chose, mais je la mesure.',
      '...'
    ),
    3,
    gp(
      'Tous les circuits sont ouverts sauf l’éclairage. Entre la phase 1 et le neutre : *307 volts*.',
      'bornier',
      {
        a: {
          t: 'Général triphasé',
          som: 1,
          f: [
            ['L1', 'L'],
            ['L2', '#1b2136'],
            ['L3', '#8d96a6'],
            ['N', 'N']
          ]
        },
        me: { t: 'V', a: 'L1', b: 'N', v: '307', n: 'Phase 1 et neutre', at: '230 V', ok: false }
      }
    ),
    gp(
      'Phase 2 et neutre : *147 volts*. Phase 3 : 264. Trois valeurs différentes, aucune n’est bonne.',
      'bornier',
      {
        a: {
          t: 'Général triphasé',
          som: 1,
          f: [
            ['L1', 'L'],
            ['L2', '#1b2136'],
            ['L3', '#8d96a6'],
            ['N', 'N']
          ]
        },
        me: { t: 'V', a: 'L2', b: 'N', v: '147', n: 'Phase 2 et neutre', at: '230 V', ok: false }
      }
    ),
    gp(
      'Entre phases, pourtant : *400 volts*, parfaits. Les phases sont là. C’est *le neutre* qui flotte.',
      'bornier',
      {
        a: {
          t: 'Général triphasé',
          som: 1,
          f: [
            ['L1', 'L'],
            ['L2', '#1b2136'],
            ['L3', '#8d96a6'],
            ['N', 'N']
          ]
        },
        me: { t: 'V', a: 'L1', b: 'L2', v: '401', n: 'Phase 1 et phase 2', at: '400 V', ok: true }
      }
    ),
    hyp(
      'Sans neutre, les appareils se partagent le 400 volts entre eux : les gros en prennent peu, les petits *grillent*.',
      'xox'
    ),
    2,
    gp(
      'Installation coupée. Je regarde l’arrivée : la borne du neutre est *noire et desserrée*, sur le disjoncteur de branchement.',
      'bornier',
      {
        a: {
          t: 'Général triphasé',
          som: 1,
          f: [
            ['L1', 'L'],
            ['L2', '#1b2136'],
            ['L3', '#8d96a6'],
            ['N', 'N', 'brule']
          ],
          lab: 'neutre desserré'
        }
      }
    ),
    4,
    el(
      'L’amont est encore sous tension et ne m’appartient pas. J’appelle Enedis en *urgence sécurité* : ils refont cette connexion avec moi.',
      { b: ['eclair', 'Enedis, en urgence'] }
    ),
    5,
    gp(
      'Neutre refait. Phase par phase, à vide puis en charge : *231, 230, 232*. L’équilibre est revenu.',
      'bornier',
      {
        a: {
          t: 'Général triphasé',
          som: 1,
          f: [
            ['L1', 'L'],
            ['L2', '#1b2136'],
            ['L3', '#8d96a6'],
            ['N', 'N']
          ]
        },
        me: { t: 'V', a: 'L1', b: 'N', v: '231', n: 'Phase 1 et neutre', at: '230 V', ok: true }
      }
    ),
    ess('On remonte les circuits un par un, en surveillant la tension.', 4),
    cr('Je liste les appareils détruits : l’assurance de monsieur Colin en aura besoin.')
  ],
  es: [
    ['Trois tensions simples', '230 V'],
    ['Trois tensions composées', '400 V'],
    ['Tension stable en charge'],
    ['Appareils grillés listés']
  ],
  cr: [
    'Ampoules qui éclatent, tensions folles.',
    'Neutre desserré au branchement triphasé.',
    'Connexion refaite par le réseau, contrôles en charge.',
    'Prévenir l’assurance : appareils détruits par surtension.'
  ],
  ret: 'Trop fort d’un côté, trop faible de l’autre, en triphasé : neutre coupé. On coupe le général d’abord, on mesure ensuite.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr }) => ({
  id: 'f_troisphases',
  g: 'cou',
  n: 3,
  t: 'La moitié de la boulangerie',
  s: 'Une phase manque à l’arrivée',
  cl: 'Mme Robin',
  h: 'Mardi, 5 h 20',
  dec: 'nuit',
  lieu: 'immeuble',
  hy: ['Un disjoncteur du tableau', 'Une phase absente à l’arrivée', 'Le four est en panne'],
  p: [
    0,
    arr('Mardi, 5 h 20. La boulangerie de madame Robin ouvre dans une heure quarante.'),
    cli('Un tiers des lumières, pas de four, et le pétrin *ronfle sans tourner*.', 0, {
      b: ['mot', 'Le pétrin ronfle']
    }),
    el('Coupez le pétrin. Un moteur qui ronfle, c’est un moteur qui brûle.', {
      b: ['coup', 'Stop au pétrin']
    }),
    1,
    hyp('Des pannes partout en même temps, sans lien entre elles : je remonte *à l’arrivée*.', '..x'),
    3,
    gp(
      'Sortie du disjoncteur général. Phase 1 et neutre : *232*. Phase 2 : 231. Jusque-là, tout va bien.',
      'bornier',
      {
        a: {
          t: 'Général triphasé',
          som: 1,
          f: [
            ['L1', 'L'],
            ['L2', '#1b2136'],
            ['L3', '#8d96a6'],
            ['N', 'N']
          ]
        },
        me: { t: 'V', a: 'L1', b: 'N', v: '232', n: 'Phase 1 et neutre', at: '230 V', ok: true }
      }
    ),
    gp('Phase 3 et neutre : *4 volts*. Elle manque.', 'bornier', {
      a: {
        t: 'Général triphasé',
        som: 1,
        f: [
          ['L1', 'L'],
          ['L2', '#1b2136'],
          ['L3', '#8d96a6'],
          ['N', 'N']
        ]
      },
      me: { t: 'V', a: 'L3', b: 'N', v: '4', n: 'Phase 3 et neutre', at: '230 V', ok: false }
    }),
    gp(
      'Est-ce mon disjoncteur, ou ce qu’il reçoit ? Même mesure *en amont* : toujours rien sur la phase 3.',
      'bornier',
      {
        a: {
          t: 'Arrivée du réseau',
          som: 1,
          f: [
            ['L1', 'L'],
            ['L2', '#1b2136'],
            ['L3', '#8d96a6'],
            ['N', 'N']
          ]
        },
        me: { t: 'V', a: 'L3', b: 'N', v: '4', n: 'Phase 3 en amont', at: '230 V', ok: false }
      }
    ),
    hyp('Elle manque déjà avant l’installation : un *fusible du réseau* a fondu dans la rue.', 'xox'),
    4,
    el(
      'Enedis arrive pour le fusible. Pendant ce temps, je bascule l’éclairage et la caisse sur les deux phases qui restent.',
      { b: ['oui', 'On ouvre quand même'] }
    ),
    gp(
      'Et je pose un *contrôleur de phases* sur le pétrin : la prochaine fois, il s’arrêtera tout seul.',
      'therm',
      { a: { r: '6,2', min: '5', max: '8' } }
    ),
    5,
    gp('Fusible remplacé, la phase 3 est revenue : *230*.', 'bornier', {
      a: {
        t: 'Général triphasé',
        som: 1,
        f: [
          ['L1', 'L'],
          ['L2', '#1b2136'],
          ['L3', '#8d96a6'],
          ['N', 'N']
        ]
      },
      me: { t: 'V', a: 'L3', b: 'N', v: '230', n: 'Phase 3 et neutre', at: '230 V', ok: true }
    }),
    ess('Le pétrin tourne, dans le bon sens.', 4),
    cr('Sept heures : les croissants sont au four.')
  ],
  es: [
    ['Trois phases présentes', '230 V'],
    ['Entre phases', '400 V'],
    ['Sens du pétrin vérifié'],
    ['Courants équilibrés']
  ],
  cr: [
    'Un tiers de l’éclairage, four et pétrin arrêtés.',
    'Phase 3 absente en amont : fusible du réseau.',
    'Rétablie par Enedis, circuits vitaux basculés.',
    'Contrôleur de phases posé sur le pétrin.'
  ],
  ret: 'En triphasé, on mesure les trois phases, en aval puis en amont du général. La même absence des deux côtés : le défaut est au réseau.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, tab }) => ({
  id: 'f_terre',
  g: 'cou',
  n: 3,
  t: 'La terre a disparu',
  s: 'Mesurer et refaire une prise de terre',
  cl: 'M. Vidal',
  h: 'Lundi, 13 h 30',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['La barrette du tableau', 'Le piquet dans le jardin', 'Le contrôleur est faux'],
  p: [
    0,
    arr('Lundi, 13 h 30. Monsieur Vidal vend sa maison. Le diagnostic a mis une ligne en rouge.'),
    cli('« Prise de terre : 480 ohms. » C’est grave ? Tout marche chez moi.', 0, {
      b: ['quest', '480 ohms ?']
    }),
    el(
      'Tout marche, oui. Mais au-dessus de *100 ohms*, un défaut peut mettre une carcasse sous tension trop longtemps.',
      { b: ['coup', '100 au maximum'] }
    ),
    2,
    tab(
      'Je vais ouvrir la liaison à la terre : la maison ne sera plus protégée. Je *coupe le général* avant.',
      ['gen-']
    ),
    3,
    gp(
      'Barrette de mesure ouverte, deux piquets de mesure plantés dans le jardin. Je confirme : *480 ohms*.',
      'terre',
      {
        a: { ouv: 1 },
        me: { t: 'T', a: 'a', v: '480', n: 'Prise de terre seule', at: '100 Ω au plus', ok: false }
      }
    ),
    hyp('L’appareil dit vrai. Je dégage le piquet pour comprendre.', '..x'),
    gp(
      'Un mètre de piquet, dans du remblai sec, et un raccord *mangé par la corrosion*. Il ne touche presque plus rien.',
      'terre',
      { a: { ouv: 1, lab: 'raccord corrodé' } }
    ),
    hyp('Le sol, c’est la moitié du travail : sec et caillouteux, il conduit mal.', 'xox'),
    4,
    gp(
      'Je plante un nouveau piquet *plus profond*, là où la terre reste humide, puis un second, à plus de deux longueurs du premier. Un câble de cuivre nu relie les deux.',
      'terre',
      { a: { ouv: 1, lab: 'deux piquets reliés' } }
    ),
    5,
    gp('Nouvelle mesure : *62 ohms*. C’est sous la limite, avec de la marge pour les étés secs.', 'terre', {
      a: { ouv: 1 },
      me: { t: 'T', a: 'a', v: '62', n: 'Prise de terre seule', at: '100 Ω au plus', ok: true }
    }),
    gp(
      'Et surtout : *je referme la barrette*. Une barrette oubliée ouverte, et toute la maison est sans terre.',
      'terre',
      { a: { lab: 'barrette refermée' } }
    ),
    tab('Général remis, différentiels testés un par un.', ['gen+', 'ID1!', 'ID1+', 'ID2!', 'ID2+']),
    ess('Dernier tour.', 4),
    cr('Je joins la mesure : le diagnostiqueur en aura besoin.')
  ],
  es: [
    ['Prise de terre', '62 Ω'],
    ['Barrette refermée et serrée'],
    ['Terre des prises contrôlée'],
    ['Différentiels testés']
  ],
  cr: [
    'Prise de terre mesurée à 480 Ω.',
    'Piquet trop court, raccord corrodé.',
    'Deux piquets profonds reliés : 62 Ω.',
    'Contrôler la valeur en fin d’été, quand le sol est sec.'
  ],
  ret: 'Avec un général de 500 mA, la terre doit faire 100 Ω au plus. On mesure barrette ouverte, installation coupée, et on la referme toujours.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, tab }) => ({
  id: 'f_multiprise',
  g: 'cou',
  n: 1,
  t: 'La multiprise a fondu',
  s: 'Lire ce qui est écrit dessous',
  cl: 'M. Fabre',
  h: 'Vendredi, 19 h',
  dec: 'neige',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['La prise murale', 'La multiprise surchargée', 'Un des appareils'],
  p: [
    0,
    arr('Vendredi, 19 h. Un appartement froid, et une odeur de plastique chez monsieur Fabre.'),
    cli('La multiprise est *molle*. Je l’ai arrachée du mur avec un torchon.', 0, {
      b: ['chaud', 'Elle est molle']
    }),
    el('Bon réflexe de couper. La prochaine fois, c’est au tableau, pas à la main.', {
      b: ['coup', 'Au tableau d’abord']
    }),
    1,
    gp('Dessous, une ligne en petits caractères : *3 680 watts maximum*, 16 ampères.', 'plaque', {
      a: {
        t: 'BLOC MULTIPRISE',
        l: [
          ['Tension', '250 V ~'],
          ['Maximum', '3 680 W', 1],
          ['Section', '3 × 1,5 mm²']
        ],
        lab: 'maximum pour tout le bloc'
      }
    }),
    gp(
      'Et dessus : deux radiateurs de 2 000 watts, une box, une télé. *4 200 watts* pendant toute la soirée.',
      'jauge',
      {
        a: { min: 0, max: 5, v: 4.2, t: 'Puissance branchée', n: '4,2 kW', li: [[3.68, 'maximum']] }
      }
    ),
    hyp(
      '18 ampères : le disjoncteur de 20 ne dira jamais rien. La multiprise, elle, *cuit à petit feu*.',
      'xox'
    ),
    2,
    tab('Je coupe le circuit pour ouvrir la prise murale : elle a chauffé elle aussi.', ['pr-']),
    3,
    gp('La borne de phase est brunie. Je ne la garde pas.', 'borne', {
      a: { L: 'brule', lab: 'prise à remplacer' }
    }),
    4,
    gp(
      'Prise neuve. Et une règle simple : *un radiateur, une prise murale*. Jamais sur une multiprise, jamais deux au même endroit.',
      'app',
      { a: { q: 'rad', br: 1, on: 1 } }
    ),
    5,
    tab('Circuit remis. Le deuxième radiateur va dans la chambre, *sur un autre circuit*.', ['pr+']),
    ess('Une heure plus tard, tout est froid au toucher.', 3),
    cr('Je note aussi le vrai problème : ce logement manque de chauffage.')
  ],
  es: [['Prise murale neuve, serrée'], ['Courant du circuit', '9,3 A'], ['Multiprise jetée, pas donnée']],
  cr: [
    'Multiprise fondue, prise murale brunie.',
    '4,2 kW sur un bloc prévu pour 3,68 kW.',
    'Prise remplacée, radiateurs séparés.',
    'Pas de chauffage sur multiprise, pas de multiprises en chaîne.'
  ],
  ret: 'Une multiprise n’ajoute pas de puissance, elle la partage. Le maximum est écrit dessous, et il compte pour tous les appareils ensemble.'
}));
