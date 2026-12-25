/** Interventions filmées : chantiers à imprévu, derrière les murs et les plafonds (voir 59m_film_moteur.js) */
film(({ arr, cli, el, gp, hyp, ess, cr, tab, sec }) => ({
  id: 'c_tissu',
  g: 'mur',
  n: 2,
  t: 'Des fils en tissu dans le mur',
  s: 'Une prise à changer, une maison de 1955, et pas de terre',
  cl: 'Mme Bonnet',
  h: 'Mardi, 9 h',
  tb: FL_TBI,
  p: [
    0,
    arr(
      'Mardi, 9 h. Une maison de 1955. Madame Bonnet veut changer une prise cassée. Dix minutes, en principe.'
    ),
    cli('Juste celle-là. Le reste *marche très bien*, ça n’a jamais bougé.', 2, {
      b: ['prise', 'Juste celle-là']
    }),
    1,
    ...sec('C20 prises séjour', 0),
    6,
    gp(
      'Derrière la prise, deux fils *gainés de tissu*. L’isolant tombe en miettes sous le doigt. Et il n’y a *pas de fil de terre*.',
      'tissu',
      {
        a: { terre: 0, lab: 'aucun fil de terre' },
        imp: 1
      }
    ),
    el(
      'Une prise neuve a une broche de terre. Si rien n’est branché dessus, elle promet une sécurité qui n’existe pas.',
      {
        b: ['quest', 'Et la terre ?']
      }
    ),
    hyp(
      'Une broche vide trompe tout le monde. Reliée au neutre, elle met *la carcasse des appareils sous tension* le jour où le neutre se coupe. Il faut une ligne neuve.',
      'xxo',
      {
        hy: [
          'Poser la prise, terre non raccordée',
          'Relier la broche de terre au neutre',
          'Tirer une ligne neuve, avec sa terre'
        ]
      }
    ),
    cli('Vous n’allez pas casser mes murs ? J’ai refait *le papier peint* l’an dernier.', 0, {
      b: ['non', 'Pas mes murs !']
    }),
    2,
    gp(
      'Aucun mur ouvert : la ligne passe *en moulure*, du tableau à la prise. Trois conducteurs de 2,5 millimètres carrés, et un couvercle qui ne s’enlève qu’avec un outil.',
      'moulure',
      {
        a: { lab: 'une ligne neuve, sans rien casser' }
      }
    ),
    tab(
      'Au tableau, la ligne part d’un disjoncteur de *20 ampères*, sous un différentiel de *30 milliampères*.',
      [],
      {
        sur: 'pr',
        pres: 1
      }
    ),
    3,
    gp(
      'Les vieux fils sont débranchés *aux deux bouts* et isolés. Personne ne pourra les remettre en service par erreur.',
      'tissu',
      {
        a: { lab: 'hors service, aux deux bouts' }
      }
    ),
    gp('Prise en saillie : phase, neutre, et cette fois *une vraie terre*.', 'borne', {
      a: { lab: 'terre raccordée' }
    }),
    4,
    gp(
      'Hors tension, je suis la terre jusqu’au tableau : *0,4 ohm*. Elle existe, et elle est bonne.',
      'borne',
      {
        a: {},
        me: { t: 'C', a: 'T', v: '0,4', n: 'Terre de la prise vers le tableau', at: 'moins de 2 Ω', ok: true }
      }
    ),
    5,
    gp('Sous tension : *230 volts* entre phase et terre. La broche sert enfin à quelque chose.', 'prise', {
      a: {},
      me: { t: 'V', a: 'L', b: 'T', v: '230', n: 'Phase et terre', at: '230 V', ok: true }
    }),
    ess('Derniers essais.', 4),
    cr('Le reste de la maison a les mêmes fils. *Je l’écris*, et je lui en parle avant de partir.')
  ],
  es: [['Terre', '0,4 Ω'], ['Phase et terre', '230 V'], ['Bouton test : il coupe'], ['Anciens fils isolés']],
  cr: [
    'Ligne neuve en moulure, prise avec terre.',
    'Terre 0,4 Ω, 230 V, différentiel testé.',
    'Schéma du tableau mis à jour.',
    'Fils en tissu ailleurs : rénovation à prévoir, écrite et signalée.'
  ],
  ret: 'Fils sans terre : on ne pose jamais une prise à broche de terre vide, et jamais de pont entre terre et neutre. On tire une ligne neuve.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, mur }) => ({
  id: 'c_gaine',
  g: 'mur',
  n: 2,
  t: 'L’aiguille ne passe pas',
  s: 'Une gaine écrasée quelque part dans la cloison',
  cl: 'M. Roux',
  lieu: 'chantier',
  h: 'Jeudi, 10 h',
  mur: {
    L: 3.2,
    o: [
      { t: 'tab', x: 0.35, h: 1.4 },
      { t: 'prise', x: 2.8, h: 0.3 }
    ],
    ch: [
      [0.35, 1.4, 0.35, 2.4],
      [0.35, 2.4, 2.8, 2.4],
      [2.8, 2.4, 2.8, 0.3]
    ]
  },
  p: [
    0,
    arr('Jeudi, 10 h. Les plaques sont posées, les joints sont secs. Il ne reste qu’à tirer les fils.'),
    mur(
      'Du tableau à la prise télé, la gaine monte, traverse et redescend. Sept mètres. J’envoie *l’aiguille*.',
      'boite',
      {
        cote: false
      }
    ),
    6,
    gp(
      'Elle avance… et elle bute. À *2 mètres 40*. J’essaie depuis l’autre bout : elle bute aussi.',
      'gaine',
      {
        a: { e: 'bloque', cote: '2,40 m' },
        imp: 1
      }
    ),
    cli('Forcez un peu ! *Le peintre arrive demain*.', 0, { b: ['temps', 'Le peintre demain !'] }),
    hyp(
      'Forcer casse l’aiguille dans la gaine, et là, tout est perdu. Je reporte *2 mètres 40* sur la plaque, je passe le détecteur, et j’ouvre un petit carré, au bon endroit.',
      'xox',
      {
        hy: [
          'Pousser plus fort, avec du gel',
          'Mesurer où ça bloque, et ouvrir là',
          'Passer dans la gaine d’un autre circuit, déjà pleine'
        ]
      }
    ),
    gp(
      'Voilà. *Une vis de la plaque* a traversé la gaine. Par chance, il n’y avait pas encore de fils dedans.',
      'gaine',
      {
        a: { e: 'bloque', vis: 1, lab: 'une vis de la plaque' }
      }
    ),
    2,
    gp(
      'Je retire la vis, je coupe le morceau abîmé, et je le remplace avec *deux manchons*. La gaine redevient continue.',
      'gaine',
      {
        a: { e: 'ouvre', lab: 'un manchon de chaque côté' }
      }
    ),
    gp(
      'L’aiguille passe d’un trait. J’y accroche les fils, tête bien lisse, et *on tire doucement, sans à-coups*.',
      'gaine',
      {
        a: { e: 'passe', lab: 'plus rien ne bloque' }
      }
    ),
    3,
    mur(
      'Fils tirés jusqu’à la prise. Une gaine se remplit *au tiers*, pas davantage : on pourra encore y passer quelque chose.',
      'fils',
      {
        cote: false
      }
    ),
    4,
    gp(
      'Le tirage a pu blesser un fil. Je mesure l’isolement sous 500 volts, circuit coupé et rien de branché : *plus de 200 mégohms*. Intact.',
      'borne',
      {
        a: {},
        me: {
          t: 'M',
          a: 'L',
          b: 'T',
          v: '>200',
          n: 'Isolement entre phase et terre',
          at: 'au moins 0,5 MΩ',
          ok: true
        }
      }
    ),
    5,
    ess('Trappe rebouchée, prise posée.', 3),
    cr('Je note l’endroit de la réparation *sur le plan*, avec une photo prise avant de reboucher.')
  ],
  es: [['Isolement', '>200 MΩ'], ['Terre', '0,3 Ω'], ['Photo avant rebouchage']],
  cr: [
    'Gaine réparée par deux manchons, fils tirés.',
    'Isolement sous 500 V, terre 0,3 Ω.',
    'Photo et emplacement notés sur le plan.',
    'Passer les aiguilles avant de fermer les cloisons.'
  ],
  ret: 'Une aiguille qui bute ne se force pas. On mesure la longueur entrée, on ouvre au bon endroit, on répare. Le mieux : tester les gaines avant la fermeture.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, mur, sec }) => ({
  id: 'c_beton',
  g: 'mur',
  n: 2,
  t: 'Le mur qu’on n’ouvre pas',
  s: 'Du béton armé sous le papier peint',
  cl: 'Mme Faure',
  lieu: 'immeuble',
  h: 'Lundi, 8 h',
  mur: {
    L: 3.4,
    o: [
      { t: 'prise', x: 0.5, h: 0.3 },
      { t: 'prise', x: 2.4, h: 0.3 },
      { t: 'rj', x: 2.75, h: 0.3 }
    ],
    ch: [[0.5, 0.3, 2.75, 0.3]]
  },
  p: [
    0,
    arr(
      'Lundi, 8 h. Résidence de 1974, troisième étage. Madame Faure veut une prise et le réseau derrière sa télé.'
    ),
    cli('Vous faites *une petite tranchée* dans le mur, et on n’en parle plus.', 1, {
      b: ['prise', 'Encastré, s’il vous plaît']
    }),
    mur(
      'Deux mètres de saignée à l’horizontale, à 30 centimètres du sol. Je trace, et je coupe le circuit.',
      'trace'
    ),
    1,
    ...sec('C20 prises séjour', 1),
    6,
    gp(
      'Sous l’enduit, la rainureuse mord dans du *gris*, puis dans du *fer*. J’arrête tout de suite.',
      'beton',
      {
        a: { stop: 1, lab: 'une armature' },
        imp: 1
      }
    ),
    el(
      'Ce n’est pas une cloison. C’est un mur *porteur en béton armé*. Ces fers tiennent les étages du dessus.',
      {
        b: ['non', 'On n’y touche pas']
      }
    ),
    hyp(
      'On n’entaille pas un porteur en béton armé, même peu profond : couper ou découvrir ses fers affaiblit *tout l’immeuble*. On passe devant.',
      'xxo',
      {
        hy: [
          'Couper le fer, il est fin',
          'Continuer, mais moins profond',
          'Ne plus creuser, et passer en plinthe'
        ]
      }
    ),
    cli('Une plinthe ? Ça va se voir, non ?', 0, { b: ['oeil', 'Ça va se voir ?'] }),
    2,
    gp(
      'Une plinthe électrique remplace celle en bois. Deux compartiments : la puissance en haut, *le réseau en bas, séparé par une cloison*.',
      'plinthe',
      {
        a: { lab: 'une cloison entre les deux' }
      }
    ),
    el(
      'Le petit trait de rainureuse est rebouché au mortier, et *signalé au syndic*. On ne cache pas ce qu’on a touché.',
      {
        b: ['oui', 'Signalé']
      }
    ),
    3,
    gp(
      'Prises clipsées sur la plinthe. Phase, neutre, terre en 2,5 millimètres carrés, et la prise réseau dans son compartiment.',
      'borne',
      {
        a: { lab: 'tirés un par un' }
      }
    ),
    4,
    gp('Terre : *0,3 ohm*. C’est continu jusqu’au tableau.', 'borne', {
      a: {},
      me: { t: 'C', a: 'T', v: '0,3', n: 'Terre de la prise vers le tableau', at: 'moins de 2 Ω', ok: true }
    }),
    5,
    gp('Et *229 volts* à la prise.', 'prise', {
      a: {},
      me: { t: 'V', a: 'L', b: 'N', v: '229', n: 'Phase et neutre', at: '230 V', ok: true }
    }),
    ess('Derniers essais.', 4),
    cr('Pas de poussière dans le séjour, et le mur est resté entier.')
  ],
  es: [['Terre', '0,3 Ω'], ['Tension', '229 V'], ['Réseau séparé du 230 V'], ['Syndic prévenu']],
  cr: [
    'Prise et réseau en plinthe électrique.',
    'Terre 0,3 Ω, 229 V, réseau testé.',
    'Trait de rainureuse rebouché, syndic prévenu.',
    'Mur porteur : ne rien y encastrer.'
  ],
  ret: 'Avant de creuser, on sait ce qu’est le mur. Porteur en béton armé : pas de saignée. Plinthe, moulure ou faux plafond.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr }) => ({
  id: 'c_amiante',
  g: 'mur',
  n: 3,
  t: 'Stop, on ne perce pas',
  s: 'Un plafond gris et fibreux dans un garage de 1972',
  cl: 'M. Perez',
  h: 'Mercredi, 14 h',
  p: [
    0,
    arr('Mercredi, 14 h. Monsieur Perez veut deux tubes LED au plafond de son garage.'),
    cli('Le garage est *de 1972*. C’est du solide, vous pouvez percer partout.', 2, {
      b: ['lampe', 'Deux tubes au plafond']
    }),
    6,
    gp(
      'Le plafond est en plaques grises. Là où une plaque est cassée, on voit *des fibres*. Je pose la perceuse.',
      'amiante',
      {
        a: { stop: 1, lab: 'des fibres dans la cassure' },
        imp: 1
      }
    ),
    el(
      'Avant 1997, on mettait de l’amiante dans ces plaques. Intactes, elles dorment. *Percées, elles libèrent des fibres* qu’on respire pour toujours.',
      {
        b: ['non', 'Je ne perce pas']
      }
    ),
    hyp(
      'On arrête, et on demande un *repérage avant travaux* : un diagnostiqueur prélève, un laboratoire répond. C’est au client de le commander, et à moi de l’exiger.',
      'xox',
      {
        hy: [
          'Percer en mouillant, avec un masque en papier',
          'Arrêter, et demander un repérage amiante',
          'Percer vite, porte du garage ouverte'
        ]
      }
    ),
    cli('Et si on ne le dit à personne ?', 0, { b: ['quest', 'Personne ne le saura…'] }),
    el('Vos poumons le sauront. Les miens aussi.', { b: ['non', 'Non'] }),
    gp(
      'Dix jours plus tard, le rapport tombe. Plaques de plafond : *amiante*. Murs en parpaing : rien.',
      'amiante',
      {
        a: { labo: 1, res: 'amiante', lab: 'le rapport du laboratoire' }
      }
    ),
    2,
    el(
      'Alors on change l’idée, pas la règle : les deux tubes se fixent *sur les murs*. On ne touche à aucune plaque.',
      {
        b: ['lampe', 'Sur les murs']
      }
    ),
    gp(
      'Le câble passe en tube, sur le parpaing. Ampoules protégées de la poussière et des chocs : c’est un garage.',
      'boite',
      {
        a: { lab: 'boîte étanche, sur le mur' }
      }
    ),
    3,
    gp('Phase commandée, neutre et terre au luminaire.', 'bornier', {
      a: {
        t: 'TUBE LED',
        f: [
          ['L', 'R'],
          ['N', 'N'],
          ['PE', 'T']
        ],
        lab: 'trois fils, trois bornes'
      }
    }),
    4,
    gp('Terre : *0,5 ohm*.', 'bornier', {
      a: {
        t: 'TUBE LED',
        f: [
          ['L', 'R'],
          ['N', 'N'],
          ['PE', 'T']
        ]
      },
      me: { t: 'C', a: 'PE', v: '0,5', n: 'Terre du luminaire vers le tableau', at: 'moins de 2 Ω', ok: true }
    }),
    5,
    ess('On allume.', 4),
    cr('Je joins le rapport amiante à la fiche. *Le prochain artisan doit le savoir*.')
  ],
  es: [
    ['Terre', '0,5 Ω'],
    ['Les deux tubes allument'],
    ['Aucune plaque percée'],
    ['Rapport joint à la fiche']
  ],
  cr: [
    'Deux tubes LED fixés sur les murs.',
    'Terre 0,5 Ω, commande testée.',
    'Rapport de repérage amiante.',
    'Plafond amianté : ne pas percer, ne pas casser. Retrait par une entreprise certifiée.'
  ],
  ret: 'Bâtiment d’avant 1997 et matériau suspect : on ne perce pas, on demande le repérage avant travaux. Ensuite, on contourne ou on fait retirer par des spécialistes.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_dominos',
  g: 'mur',
  n: 2,
  t: 'Des dominos sous la laine',
  s: 'Une connexion cachée, noircie, dans les combles',
  cl: 'Mme Petit',
  h: 'Vendredi, 9 h',
  p: [
    0,
    arr('Vendredi, 9 h. Madame Petit veut une lampe dans ses combles. J’ai pris un masque et une planche.'),
    el(
      'Dans des combles, on marche *sur les solives*, jamais entre deux. Le plafond du dessous n’est que du plâtre.',
      {
        b: ['bois', 'Sur les solives']
      }
    ),
    6,
    gp(
      'En écartant la laine pour suivre un câble, je tombe sur ça : des *dominos*, du scotch, et une trace noire.',
      'comble',
      {
        a: { e: 'cache', lab: 'des dominos, sous 30 cm de laine' },
        imp: 1
      }
    ),
    cli('Ah oui, c’est *mon beau-frère* qui avait rallongé. Il y a… douze ans ?', 1, {
      b: ['temps', 'Douze ans']
    }),
    hyp(
      'Du scotch et de la laine : la chaleur ne sort pas, et personne ne voit rien. Toute connexion va *dans une boîte*, qui reste *accessible*. Et on ne coupe pas un fil sans savoir ce qu’il alimente.',
      'xox',
      {
        hy: [
          'Refaire le scotch et remettre la laine',
          'Tout reprendre dans une boîte accessible',
          'Couper ce fil, il ne sert sûrement à rien'
        ]
      }
    ),
    1,
    ...sec('C16 éclairage étage', 2),
    2,
    gp(
      'Une boîte étanche, vissée *sur la charpente, au-dessus de la laine*. On pourra l’ouvrir sans rien démonter.',
      'comble',
      {
        a: { e: 'boite', lab: 'visible, et étiquetée' }
      }
    ),
    3,
    gp(
      'Cuivre recoupé jusqu’au beau métal, puis des connecteurs neufs. *Le noir ne se resserre pas*, il se coupe.',
      'boite',
      {
        a: { lab: 'connecteurs neufs' }
      }
    ),
    el('Et la lampe demandée part de cette même boîte. Un hublot fermé, loin de la laine.', {
      b: ['lampe', 'Et la lampe !']
    }),
    4,
    gp('Isolement sous 500 volts : *plus de 200 mégohms*. Les vieux fils ont tenu.', 'borne', {
      a: {},
      me: {
        t: 'M',
        a: 'L',
        b: 'T',
        v: '>200',
        n: 'Isolement entre phase et terre',
        at: 'au moins 0,5 MΩ',
        ok: true
      }
    }),
    5,
    gp(
      'Tout l’étage allumé, je serre la pince sur la phase : *1,3 ampère*. La boîte reste froide.',
      'cable',
      {
        a: { t: 'bon' },
        me: {
          t: 'A',
          a: 'L',
          v: '1,30',
          n: 'Tout l’éclairage de l’étage',
          at: 'bien moins que 16 A',
          ok: true
        }
      }
    ),
    ess('Derniers essais.', 4),
    cr('Je montre la photo à madame Petit. Elle l’envoie à son beau-frère.')
  ],
  es: [
    ['Isolement', '>200 MΩ'],
    ['Courant', '1,3 A'],
    ['Boîte accessible, étiquetée'],
    ['Lampe des combles']
  ],
  cr: [
    'Dominos remplacés par une boîte, lampe ajoutée.',
    'Isolement bon, 1,3 A sur le circuit.',
    'Photos avant et après.',
    'Vérifier les autres câbles si la laine est refaite.'
  ],
  ret: 'Une connexion se fait dans une boîte, et la boîte reste accessible. Sous la laine, un contact desserré chauffe sans que personne le voie.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_spots',
  g: 'mur',
  n: 2,
  t: 'Des spots sous la laine',
  s: 'Encastrer sans faire chauffer l’isolant',
  cl: 'M. Colin',
  h: 'Mardi, 13 h 30',
  p: [
    0,
    arr('Mardi, 13 h 30. Monsieur Colin veut six spots dans son salon. Au-dessus, les combles sont isolés.'),
    cli('Ce sont *des LED*. Ça ne chauffe pas, les LED, non ?', 1, { b: ['lampe', 'Six spots LED'] }),
    1,
    ...sec('C16 éclairage', 0),
    2,
    el(
      'Avant de percer, je monte voir ce qu’il y a au-dessus. *Un trou ne se rebouche pas aussi vite qu’il se fait*.',
      {
        b: ['oeil', 'D’abord, au-dessus']
      }
    ),
    6,
    gp(
      'Trente centimètres de laine soufflée, partout. Posé tel quel, le spot serait *noyé dedans*.',
      'spot',
      {
        a: { e: 'nu', lab: 'la laine garde toute la chaleur' },
        imp: 1
      }
    ),
    hyp(
      'Même une LED chauffe, par l’arrière. Et la laine soufflée retombe toujours. Les règles d’isolation demandent *un capot sur chaque spot*, LED ou halogène, avant de remettre l’isolant.',
      'xxo',
      {
        hy: [
          'Écarter la laine à la main',
          'Rien : ce sont des LED',
          'Un capot sur chaque spot, puis la laine'
        ]
      }
    ),
    gp('Un capot fixé par le dessus : de l’air autour du spot, et *la laine ne touche plus rien*.', 'spot', {
      a: { e: 'capot', lab: 'un capot par spot' }
    }),
    3,
    gp(
      'L’alimentation des spots reste, elle aussi, hors de la laine, et *on peut l’atteindre par le trou du spot*.',
      'driver',
      {
        a: { p: '30 W', lab: 'accessible, et à l’air' }
      }
    ),
    gp('Ses bornes : 230 volts à l’entrée, 12 volts à la sortie. *Inversées, elles la tuent*.', 'driver', {
      a: { p: '30 W' },
      me: { t: 'DC', a: 'p', b: 'n', v: '12', n: 'Sortie vers les spots', at: '12 V', ok: true }
    }),
    4,
    el('Deux heures allumés. Je remonte, je touche les capots : *tièdes, pas plus*.', {
      b: ['temps', 'Deux heures après']
    }),
    5,
    ess('Derniers essais.', 4),
    cr('La laine est remise en place, à la même épaisseur. L’isolation n’a rien perdu.')
  ],
  es: [['Six spots allumés'], ['Sortie', '12 V'], ['Un capot par spot'], ['Laine remise partout']],
  cr: [
    'Six spots LED encastrés, avec capots.',
    '12 V en sortie, essai de deux heures.',
    'Notice des spots et des capots.',
    'Ne jamais poser d’isolant sans capot.'
  ],
  ret: 'Avant d’encastrer un spot, on regarde ce qu’il y a au-dessus. Sous un isolant : un capot par spot, LED ou pas.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_lustre',
  g: 'mur',
  n: 2,
  t: 'Un lustre de 32 kilos',
  s: 'Trop lourd pour sa boîte, et sans terre',
  cl: 'Mme Royer',
  h: 'Samedi, 10 h',
  p: [
    0,
    arr('Samedi, 10 h. Madame Royer a hérité d’un lustre. Il attend dans une caisse, au milieu du salon.'),
    cli('Il était *chez ma grand-mère*. Il ne me reste qu’à l’accrocher, non ?', 2, {
      b: ['lampe', 'Celui de Mamie']
    }),
    el('Avant tout, *je le pèse*. Balance, moi sans le lustre, puis moi avec. Trente-deux kilos.', {
      b: ['quest', 'Combien pèse-t-il ?']
    }),
    1,
    ...sec('C16 éclairage', 1),
    6,
    gp(
      'Une boîte de plafond DCL est faite pour porter *25 kilos*, si elle est fixée à la structure. Ici, il y en a 32.',
      'lustre',
      {
        a: { e: 'dcl', lab: 'la boîte porte 25 kg au plus' },
        imp: 1
      }
    ),
    hyp(
      'Le crochet n’est pas prévu pour ce poids, et des chevilles dans le plâtre encore moins. On porte le lustre *par le bois*, et la boîte ne sert plus qu’au courant.',
      'xxo',
      {
        hy: [
          'Le pendre au crochet, avec précaution',
          'Ajouter deux chevilles dans le plâtre',
          'Le visser dans la solive'
        ]
      }
    ),
    2,
    gp(
      'Je sonde le plafond : la solive passe juste au-dessus. Deux tirefonds dans le bois, une platine, et *je m’y suspends avant le lustre*.',
      'lustre',
      {
        a: { e: 'solive', lab: 'deux tirefonds dans la solive' }
      }
    ),
    6,
    gp(
      'Deuxième surprise, dans le lustre : ses fils d’origine sont en tissu, et *la carcasse en laiton n’a pas de terre*.',
      'tissu',
      {
        a: { terre: 0, lab: 'les fils d’origine du lustre' },
        imp: 1
      }
    ),
    3,
    el(
      'Tout métal qu’on peut toucher se relie à la terre. Je *recâble le lustre*, avec un fil vert et jaune vissé sur le corps.',
      {
        b: ['outil', 'Recâblé']
      }
    ),
    4,
    gp(
      'De la carcasse du lustre à la terre : *0,6 ohm*. S’il y a un défaut, le différentiel coupera.',
      'lustre',
      {
        a: { e: 'solive' },
        me: { t: 'C', a: 'T', v: '0,6', n: 'Carcasse du lustre vers la terre', at: 'moins de 2 Ω', ok: true }
      }
    ),
    5,
    ess('Et on allume.', 4),
    cr('Madame Royer reste un moment à le regarder. *Il éclaire comme avant*, sans le danger d’avant.')
  ],
  es: [
    ['Terre du lustre', '0,6 Ω'],
    ['Fixé dans la solive'],
    ['Huit lampes allumées'],
    ['Fiche DCL verrouillée']
  ],
  cr: [
    'Lustre de 32 kg fixé à la solive, recâblé.',
    'Terre 0,6 Ω, essai de charge avant pose.',
    'Le lustre, avec ses anciens fils à part.',
    'Ampoules : ne pas dépasser la puissance marquée.'
  ],
  ret: 'Au-delà de 25 kilos, un luminaire se fixe à la structure, pas à la boîte DCL. Et un vieux luminaire en métal se recâble, avec une terre.'
}));
