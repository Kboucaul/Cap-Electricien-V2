/** Interventions filmées : chantiers à imprévu, ce que le client veut et ce qui est possible (voir 59m_film_moteur.js) */
film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_volumes',
  g: 'env',
  n: 2,
  t: 'La prise trop près de la douche',
  s: 'Un mètre ruban, et tout change',
  cl: 'Mme Lopes',
  h: 'Mercredi, 9 h',
  p: [
    0,
    arr('Mercredi, 9 h. Salle de bains refaite. Le carreleur a déjà laissé un trou pour la prise.'),
    cli('Là, entre la douche et le lavabo, *pour le sèche-cheveux*. C’est parfait, non ?', 2, {
      b: ['prise', 'Ici, c’est parfait']
    }),
    6,
    gp('Je sors le mètre. Du bord de la douche au trou : *45 centimètres*.', 'volumes', {
      a: { x: 45, lab: 'dans le volume 2' },
      imp: 1
    }),
    hyp(
      'Jusqu’à *60 centimètres* de la douche, on est dans le volume 2. Aucune prise ordinaire n’y est admise, même avec un clapet. Une seule solution : reculer.',
      'xox',
      {
        hy: [
          'La poser quand même, avec un clapet étanche',
          'La déplacer à plus de 60 cm',
          'La poser sans la terre, on ne risque rien'
        ]
      }
    ),
    cli('Mais le trou est *déjà fait* dans la faïence !', 0, { b: ['non', 'Le trou est fait !'] }),
    el('Un cache blanc sur le trou, ou un porte-serviettes. *Le trou se cache, l’électrocution non*.', {
      b: ['oui', 'Ça se cache']
    }),
    1,
    ...sec('Prise salle de bains', 0),
    2,
    gp(
      'La prise recule à *75 centimètres*, hors volume, avec un différentiel de 30 milliampères devant.',
      'volumes',
      {
        a: { x: 75, lab: 'hors volume : c’est permis' }
      }
    ),
    3,
    gp(
      'Trois bornes, serrées, tirées. La terre rejoint aussi la *liaison équipotentielle* de la pièce.',
      'borne',
      {
        a: { lab: 'tirés un par un' }
      }
    ),
    4,
    gp('De la prise à la barrette d’équipotentialité : *0,2 ohm*.', 'borne', {
      a: {},
      me: { t: 'C', a: 'T', v: '0,2', n: 'Terre et liaison équipotentielle', at: 'moins de 2 Ω', ok: true }
    }),
    5,
    gp(
      'Dans une salle de bains, je mesure toujours le différentiel : il coupe en *24 millisecondes*.',
      'prise',
      {
        a: {},
        me: {
          t: 'D',
          a: 'L',
          b: 'T',
          v: '24',
          n: 'Temps de coupure à 30 mA',
          at: 'moins de 300 ms',
          ok: true
        }
      }
    ),
    ess('Derniers essais.', 4),
    cr('Je dessine les volumes sur la fiche. Elle comprendra pourquoi, même dans cinq ans.')
  ],
  es: [['Distance', '75 cm'], ['Terre', '0,2 Ω'], ['Différentiel', '24 ms'], ['Ancien trou caché']],
  cr: [
    'Prise posée hors volume, à 75 cm.',
    'Terre 0,2 Ω, différentiel 24 ms.',
    'Croquis des volumes de la salle de bains.',
    'Pas de rallonge près de la douche.'
  ],
  ret: 'Autour d’une douche ou d’une baignoire, 60 centimètres sans prise. On mesure depuis le bord, avant de percer.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, mur }) => ({
  id: 'c_porte',
  g: 'env',
  n: 1,
  t: 'La porte s’ouvre de l’autre côté',
  s: 'Le plan dit une chose, le chantier une autre',
  cl: 'M. Garnier',
  lieu: 'chantier',
  h: 'Lundi, 8 h',
  mur: {
    L: 3,
    por: 1.3,
    o: [{ t: 'inter', x: 0.95, h: 1.1, n: '1,10 m' }],
    ch: [[0.95, 1.1, 0.95, 2.5]]
  },
  p: [
    0,
    arr(
      'Lundi, 8 h. Une maison neuve. Le plan est clair : une chambre, une porte, un interrupteur à droite.'
    ),
    gp(
      'Sur le plan, la porte s’ouvre vers la gauche. *La main trouve l’interrupteur en entrant*. Parfait.',
      'porte',
      {
        a: { lab: 'ce que dit le plan' }
      }
    ),
    6,
    gp(
      'Sauf que le menuisier a posé la porte *dans l’autre sens*. Ouverte, elle cache l’interrupteur.',
      'porte',
      {
        a: { inv: 1, lab: 'ce qu’il y a vraiment' },
        imp: 1
      }
    ),
    el('Tous les soirs, il faudra entrer dans le noir, refermer la porte, et chercher derrière.', {
      b: ['noir', 'Tous les soirs…']
    }),
    hyp(
      'Le plan ne vit pas dans la maison, les gens si. Aujourd’hui, déplacer la boîte prend *vingt minutes*. Après le plâtre et la peinture, une journée. Mais je demande *un accord écrit* avant.',
      'xox',
      {
        hy: [
          'Suivre le plan : c’est lui qui commande',
          'Prévenir, puis déplacer la boîte avant le plâtre',
          'Poser un interrupteur sans fil, plus tard'
        ]
      }
    ),
    cli('Vous êtes le seul à me l’avoir dit. *Allez-y*, je vous confirme par message.', 2, {
      b: ['oui', 'Je confirme']
    }),
    2,
    gp('La boîte passe de l’autre côté, *près de la poignée*.', 'porte', {
      a: { inv: 1, bon: 1, lab: 'du côté de la poignée' }
    }),
    mur(
      'À 1 mètre 10 du sol : entre 90 centimètres et 1 mètre 30, tout le monde l’atteint, même assis.',
      'trace'
    ),
    mur('La gaine suit, *à la verticale* : on saura toujours où elle passe.', 'gaine'),
    3,
    mur('Fils tirés avant la fermeture des cloisons.', 'fils'),
    4,
    gp('Un essai de continuité sur chaque fil avant que le plaquiste ne ferme : *tout passe*.', 'borne', {
      a: {},
      me: { t: 'C', a: 'L', v: '0,2', n: 'Un fil, d’un bout à l’autre', at: 'presque 0 Ω', ok: true }
    }),
    5,
    ess('Je fais le tour des autres pièces.', 3),
    cr('Deux autres portes étaient inversées. *Le plan est corrigé*, daté, et renvoyé à tout le monde.')
  ],
  es: [['Hauteur', '1,10 m'], ['Côté poignée'], ['Autres portes vérifiées']],
  cr: [
    'Trois interrupteurs déplacés avant plâtre.',
    'Continuité de chaque fil, hauteur 1,10 m.',
    'Plan corrigé et daté.',
    'Vérifier le sens des portes avant de percer.'
  ],
  ret: 'Un interrupteur se place à l’entrée, côté poignée, entre 90 centimètres et 1 mètre 30. Et on vérifie la porte réelle, pas seulement le plan.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_module',
  g: 'env',
  n: 2,
  t: 'Il manque un fil',
  s: 'Un interrupteur connecté, et pas de neutre dans la boîte',
  cl: 'M. Blanc',
  h: 'Jeudi, 18 h',
  dec: 'nuit',
  p: [
    0,
    arr(
      'Jeudi, 18 h. Monsieur Blanc a acheté un module connecté. Il veut allumer son salon avec son téléphone.'
    ),
    cli('Sur la vidéo, *ça prenait trois minutes*.', 2, { b: ['temps', 'Trois minutes !'] }),
    1,
    ...sec('C16 éclairage', 2),
    6,
    gp(
      'Le module demande une phase, un neutre, et une sortie vers la lampe. Dans la boîte : la phase, le retour… et *aucun neutre*.',
      'module',
      {
        a: { e: 'sans', lab: 'pas de neutre ici' },
        imp: 1
      }
    ),
    el(
      'C’est normal. Un interrupteur ne coupe que la phase : le neutre va *tout droit à la lampe*, sans passer par ici.',
      {
        b: ['quest', 'Où est le neutre ?']
      }
    ),
    hyp(
      'Le neutre de la prise vient d’un *autre circuit* : une fois ce circuit-là coupé, il pourrait encore blesser. Et la terre n’est jamais un neutre. Le neutre du bon circuit est au plafond : on y va.',
      'xxo',
      {
        hy: [
          'Prendre le neutre de la prise d’à côté',
          'Utiliser le fil de terre comme neutre',
          'Mettre le module au plafond, près de la lampe'
        ]
      }
    ),
    2,
    gp(
      'Dans la boîte du plafond, tout est là : phase, neutre, et la lampe. Le module s’y loge, *avec de l’air autour*.',
      'module',
      {
        a: { e: 'plafond', lab: 'ici, il a tout' }
      }
    ),
    3,
    el(
      'En bas, l’interrupteur devient *un bouton-poussoir*. Il ne porte plus la lampe : il donne un ordre au module.',
      {
        b: ['doigt', 'Un appui, un ordre']
      }
    ),
    4,
    gp('Je vérifie que ce neutre est le bon : phase et neutre du même circuit, *230 volts*.', 'module', {
      a: { e: 'plafond' },
      me: { t: 'V', a: 'L', b: 'N', v: '230', n: 'Phase et neutre au plafond', at: '230 V', ok: true }
    }),
    5,
    el(
      'Le téléphone allume, le bouton allume, et *si Internet tombe, le bouton marche toujours*. C’est ce qu’il faut vérifier en premier.',
      {
        b: ['oui', 'Même sans Internet']
      }
    ),
    ess('Derniers essais.', 4),
    cr('Je laisse le nom du module et son emplacement *dans le tableau*. Le prochain dépanneur le cherchera.')
  ],
  es: [
    ['Téléphone : il allume'],
    ['Bouton, sans Internet'],
    ['Tension', '230 V'],
    ['Module noté au tableau']
  ],
  cr: [
    'Module connecté posé au point lumineux.',
    '230 V sur le bon circuit, bouton testé.',
    'Notice et emplacement du module.',
    'Prévoir un neutre aux interrupteurs dans le neuf.'
  ],
  ret: 'Pas de neutre dans la boîte d’interrupteur : on n’emprunte ni celui d’un autre circuit, ni la terre. Le module va au point lumineux.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_volets2',
  g: 'env',
  n: 3,
  t: 'Deux volets, un seul bouton',
  s: 'Le premier arrive, et il repart tout seul',
  cl: 'Mme Girard',
  h: 'Mardi, 15 h',
  p: [
    0,
    arr('Mardi, 15 h. Deux volets motorisés, une seule baie. Madame Girard ne veut qu’un bouton.'),
    cli('Un seul pour les deux. *C’est plus joli*.', 1, { b: ['volet', 'Un seul bouton'] }),
    2,
    el(
      'Les moteurs sont posés, les fins de course réglées. Pour essayer, je relie *les deux au même bouton*.',
      {
        b: ['outil', 'Un essai']
      }
    ),
    6,
    gp(
      'Le premier volet arrive en haut et s’arrête. Puis il *redescend un peu, remonte, redescend*… pendant que l’autre finit sa course.',
      'volets',
      {
        a: { e: 'para', lab: 'un moteur renvoie du courant à l’autre' },
        imp: 1
      }
    ),
    el(
      'Chaque moteur a deux bobinages et un condensateur. Celui qui tourne encore *réinjecte une tension* dans celui qui vient de s’arrêter.',
      {
        b: ['eclair', 'Il le réveille']
      }
    ),
    hyp(
      'Le réglage n’y est pour rien. Tant que les moteurs se touchent, ils se dérangent, et finissent par griller. Il faut *les séparer* : un relais par moteur.',
      'xox',
      {
        hy: [
          'Régler les fins de course un peu plus haut',
          'Mettre un relais par moteur',
          'Changer le bouton, il est défectueux'
        ]
      }
    ),
    1,
    ...sec('C16 volets', 1),
    3,
    gp('Un seul bouton commande deux relais. Chaque relais alimente *son moteur, et lui seul*.', 'volets', {
      a: { e: 'relais', lab: 'un relais, un moteur' }
    }),
    el(
      'Et la montée et la descente ne peuvent *jamais être alimentées ensemble* : le bouton a un verrouillage.',
      {
        b: ['non', 'Jamais les deux']
      }
    ),
    4,
    gp('Je mesure ce que consomme un moteur en montée : *0,8 ampère*. Conforme à sa plaque.', 'cable', {
      a: { t: 'bon' },
      me: { t: 'A', a: 'L', v: '0,80', n: 'Un moteur, en montée', at: '0,8 A', ok: true }
    }),
    5,
    el('Montée, descente, arrêt au milieu. Dix fois de suite. *Chacun s’arrête, et personne ne repart*.', {
      b: ['oui', 'Dix fois']
    }),
    ess('Derniers essais.', 4),
    cr('Un seul bouton, comme elle voulait. Le reste est caché, et étiqueté.')
  ],
  es: [['Montée et descente'], ['Arrêt franc en haut'], ['Un moteur', '0,8 A'], ['Relais étiquetés']],
  cr: [
    'Deux volets commandés ensemble, par relais.',
    'Fins de course, courant, dix cycles d’essai.',
    'Notices des moteurs et schéma.',
    'Laisser refroidir après plusieurs montées.'
  ],
  ret: 'Deux moteurs de volet ne se branchent jamais en parallèle sur le même inverseur. Un relais par moteur, ou une commande groupée prévue pour ça.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_ilot',
  g: 'env',
  n: 3,
  t: 'L’îlot et le chauffage au sol',
  s: 'Percer une dalle sans toucher un seul tuyau',
  cl: 'M. Da Silva',
  h: 'Lundi, 7 h 30',
  dec: 'neige',
  p: [
    0,
    arr(
      'Lundi, 7 h 30. La cuisine est finie, carrelage compris. Monsieur Da Silva vient d’ajouter… un îlot.'
    ),
    cli('Avec la plaque dessus. *Au milieu de la pièce*. C’est possible ?', 2, {
      b: ['chaud', 'Une plaque au milieu']
    }),
    el(
      'La plaque demande une ligne à elle : 32 ampères, 6 millimètres carrés. Il faut donc *traverser le sol*. Dessous, il y a un vide sanitaire.',
      {
        b: ['quest', 'Par en dessous ?']
      }
    ),
    6,
    el('Et là, je remarque qu’il fait bon, pieds nus, en plein hiver. *Il y a un chauffage au sol*.', {
      b: ['chaud', 'Le sol est tiède'],
      imp: 1
    }),
    hyp(
      'Des tuyaux d’eau courent dans la chape, tous les 15 centimètres environ. On ne devine pas, *on les fait apparaître* : chauffage en marche, puis caméra thermique.',
      'xox',
      {
        hy: [
          'Percer au milieu, les tuyaux sont sur les bords',
          'Chauffer le sol, et regarder à la caméra thermique',
          'Faire passer un câble sous un tapis'
        ]
      }
    ),
    gp(
      'Les tuyaux dessinent des épingles. Je marque au sol un point *entre deux boucles*, je vérifie le plan du chauffagiste, et je mesure deux fois.',
      'thermo',
      {
        a: { ok: 1, lab: 'à égale distance de deux tuyaux' }
      }
    ),
    2,
    el('Un seul trou, au foret fin d’abord, *avec une butée de profondeur*. Rien ne coule. J’élargis.', {
      b: ['outil', 'Doucement']
    }),
    el('Le chauffagiste contrôle la pression : *elle n’a pas bougé*. On le note, tous les deux.', {
      b: ['eau', 'Pression stable']
    }),
    1,
    ...sec('C32 plaque', 0),
    3,
    gp('Le câble monte sous fourreau, jusqu’à une sortie de câble de 32 ampères *dans l’îlot*.', 'bornier', {
      a: {
        t: 'Sortie de câble 32 A',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['PE', 'T']
        ],
        lab: '6 mm², serrés au couple'
      }
    }),
    4,
    gp('Isolement sous 500 volts : *plus de 200 mégohms*. La traversée n’a rien blessé.', 'bornier', {
      a: {
        t: 'Sortie de câble 32 A',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['PE', 'T']
        ]
      },
      me: {
        t: 'M',
        a: 'L',
        b: 'PE',
        v: '>200',
        n: 'Isolement entre phase et terre',
        at: 'au moins 0,5 MΩ',
        ok: true
      }
    }),
    5,
    gp('Tous les foyers à fond : *31 ampères*, et *227 volts* à la sortie de câble.', 'bornier', {
      a: {
        t: 'Sortie de câble 32 A',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['PE', 'T']
        ]
      },
      me: {
        t: 'V',
        a: 'L',
        b: 'N',
        v: '227',
        n: 'Phase et neutre, plaque à fond',
        at: '207 à 253 V',
        ok: true
      }
    }),
    ess('Derniers essais.', 4),
    cr('La photo thermique, avec le trou marqué, va *dans le dossier de la maison*.')
  ],
  es: [
    ['Pression du sol stable'],
    ['Isolement', '>200 MΩ'],
    ['En charge', '227 V'],
    ['Photo thermique jointe']
  ],
  cr: [
    'Ligne 32 A pour l’îlot, par le vide sanitaire.',
    'Isolement, tension en charge, pression du sol.',
    'Photo thermique avec le perçage.',
    'Ne jamais percer ce sol sans cette photo.'
  ],
  ret: 'Un sol chauffant ne se perce pas au hasard. On fait chauffer, on regarde à la caméra thermique, on marque, et on contrôle la pression après.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr }) => ({
  id: 'c_muet',
  g: 'env',
  n: 2,
  t: 'Le tableau sans étiquettes',
  s: 'Retrouver chaque circuit, et une mauvaise surprise',
  cl: 'M. Renaud',
  h: 'Samedi, 9 h',
  p: [
    0,
    arr('Samedi, 9 h. Monsieur Renaud vient d’acheter. Il veut une prise pour son lave-vaisselle.'),
    cli('L’ancien propriétaire m’a dit : *vous verrez, c’est logique*.', 1, {
      b: ['quest', 'C’est logique…']
    }),
    6,
    gp('Rien. Pas une étiquette, pas un schéma. *Impossible de savoir ce que je coupe*.', 'muet', {
      a: { n: 0, lab: 'aucun repère' },
      imp: 1
    }),
    hyp(
      'On fait l’inventaire, avant d’ajouter quoi que ce soit : *un circuit à la fois*, une lampe témoin dans chaque pièce, et on écrit tout de suite. La couleur des fils ne dit rien de la pièce.',
      'xox',
      {
        hy: [
          'Couper au hasard, jusqu’à ce que ça s’éteigne',
          'Suivre les circuits un par un, et tout noter',
          'Deviner d’après la couleur des fils'
        ]
      }
    ),
    el(
      'Lui se promène avec une lampe de chevet, moi je suis au tableau. *« Et là ? — Éteint ! »* Vingt minutes, et on a tout.',
      {
        b: ['lampe', 'Et là ? Éteint !']
      }
    ),
    gp('Quatre circuits trouvés. Je les note *au fur et à mesure*, sinon on recommence.', 'muet', {
      a: { n: 4, off: 3, lab: 'un par un' }
    }),
    6,
    gp(
      'Et la deuxième surprise : l’éclairage est protégé par un *32 ampères*. Ses fils font 1,5 millimètre carré.',
      'muet',
      {
        a: { n: 6, faux: 4, lab: '32 A sur des fils de 1,5' },
        imp: 1
      }
    ),
    hyp(
      'Un disjoncteur protège *le fil*. En 1,5 millimètre carré, c’est 16 ampères au plus. Avec 32, le fil peut chauffer sans que rien ne coupe. On le remplace aujourd’hui.',
      'oxx',
      {
        hy: [
          'Remettre 16 A, tout de suite',
          'Laisser : il ne saute jamais, c’est bon signe',
          'Mettre des ampoules moins fortes'
        ],
        q: 'Que faire de ce 32 A ?'
      }
    ),
    1,
    el('Je coupe *au disjoncteur général*, je condamne, et je vérifie l’absence de tension sur le rail.', {
      b: ['oui', 'Coupé et vérifié']
    }),
    2,
    gp(
      'Un *16 ampères* à sa place, et le nouveau circuit du lave-vaisselle à côté : 20 ampères, 2,5 millimètres carrés, pour lui seul.',
      'disj',
      {
        a: { c: 'C16', lab: '1,5 mm² : 16 A au plus' }
      }
    ),
    3,
    gp('Chaque disjoncteur a son nom. *Écrit pour quelqu’un qui n’est jamais venu ici*.', 'muet', {
      a: { n: 6, faux: 4, corr: 1, lab: 'tout le monde s’y retrouve' }
    }),
    4,
    gp('Je mesure à la sortie du nouveau disjoncteur : *231 volts*.', 'disj', {
      a: { c: 'C16' },
      me: { t: 'V', a: 'L', b: 'N', v: '231', n: 'Sortie du disjoncteur', at: '230 V', ok: true }
    }),
    5,
    ess('Je relis chaque étiquette, disjoncteur baissé.', 4),
    cr('Un schéma plastifié *dans la porte du tableau*. Voilà, maintenant c’est logique.')
  ],
  es: [['Tension', '231 V'], ['Éclairage en C16'], ['Six circuits nommés'], ['Schéma dans la porte']],
  cr: [
    'Tableau repéré, 32 A remplacé, circuit ajouté.',
    'Chaque circuit vérifié un par un.',
    'Schéma et liste des circuits.',
    'Tenir la liste à jour à chaque ajout.'
  ],
  ret: 'Avant d’ajouter, on identifie. Un circuit à la fois, noté tout de suite. Et on compare toujours le calibre à la section des fils.'
}));
