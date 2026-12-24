/** Interventions filmées : le différentiel saute (voir 59m_film_moteur.js) */

film(({ arr, cli, el, tab, gp, hyp, ess, cr }) => ({
  id: 'f_lavelinge',
  g: 'dif',
  n: 1,
  sim: 'fuite_app',
  t: 'Le lave-linge fait tout sauter',
  s: 'Trouver l’appareil en défaut par élimination',
  cl: 'Mme Roche',
  h: 'Mardi, 8 h 30',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'll:20', 'pl:32', 'cu:20']
  ],
  tb0: ['ID2!'],
  hy: [
    'Un appareil en défaut d’isolement',
    'Un câble abîmé dans le mur',
    'Le différentiel lui-même est fatigué'
  ],
  p: [
    0,
    arr('Mardi, 8 h 30. Madame Roche n’a plus de courant dans la moitié de la maison.', { acts: [] }),
    cli('Dès que je lance le lave-linge, *clac*, tout s’arrête dans la cuisine !', 0, {
      b: ['saute', 'Dès que je lance la machine']
    }),
    el('Est-ce que ça remonte quand la machine est arrêtée ?', { b: ['quest'] }),
    cli('Oui, ça remonte. Et ça tient, tant que je n’y touche pas.', 1, {
      b: ['oui', 'Ça tient machine arrêtée']
    }),
    1,
    tab(
      'Au tableau, je lis avant de toucher. Les petits disjoncteurs sont levés. C’est l’*interrupteur différentiel* de la deuxième rangée qui est tombé.',
      [],
      { sur: 'ID2' }
    ),
    hyp(
      'Un différentiel qui saute, c’est du courant qui *part à la terre*. Trois coupables possibles.',
      '...'
    ),
    tab(
      'Je baisse tous les disjoncteurs de la rangée, puis je remonte le différentiel. *Il tient* : lui et le peigne sont hors de cause.',
      ['ll-', 'pl-', 'cu-', 'ID2+']
    ),
    tab(
      'Je remonte les circuits *un par un*. Plaque, ça tient. Prises cuisine, ça tient. Lave-linge… ça saute.',
      ['pl+', 'cu+', 'll+', 'ID2!']
    ),
    gp(
      'Je débranche la machine et je réarme. Cette fois, le circuit du lave-linge tient : *le câble du mur est bon*.',
      'app',
      { a: { q: 'll', lab: 'fiche débranchée', tx: 284, ty: 330 } }
    ),
    hyp('Il ne reste qu’un suspect : *la machine*.', 'oxx'),
    3,
    gp(
      'Je le prouve au mégohmmètre, machine débranchée, entre les broches de sa fiche et sa broche de terre. *0,02 mégohm* : l’isolant est mort.',
      'app',
      {
        a: { q: 'll', fuite: 1, fi: 1 },
        me: {
          t: 'M',
          a: 'p',
          b: 'T',
          v: '0,02',
          n: 'Broches L et N vers la terre',
          at: 'plus de 0,5 MΩ',
          ok: false
        }
      }
    ),
    gp(
      'La cause est presque toujours *la résistance de chauffage*, percée. L’eau et le métal deviennent un chemin vers la terre.',
      'plaque',
      {
        a: {
          t: 'LAVE-LINGE',
          l: [
            ['Tension', '230 V ~'],
            ['Puissance', '2 100 W', 1],
            ['Classe', 'I (avec terre)']
          ],
          lab: 'résistance : 2 000 W environ'
        }
      }
    ),
    4,
    cli('Je peux la garder en attendant ?', 0, { b: ['quest', 'La garder ?'] }),
    el('Non. Sans le différentiel, sa carcasse serait *sous tension*. On la répare ou on la remplace.', {
      b: ['non', 'Pas touche']
    }),
    5,
    tab(
      'Je remets tout en service et j’appuie sur le *bouton test* du différentiel. Il coupe : la protection est vivante. Je réarme.',
      ['ll+', 'ID2+', 'ID2!', 'ID2+']
    ),
    ess('Dernier tour avant de partir.', 4),
    cr('J’écris ce que j’ai trouvé, et pourquoi la machine ne doit pas être rebranchée.')
  ],
  es: [
    ['Tous les circuits levés, tout tient'],
    ['Bouton test : le différentiel coupe'],
    ['Terre de la prise présente', 'OK'],
    ['Machine débranchée et signalée']
  ],
  cr: [
    'Différentiel de la rangée 2 qui saute au lancement du lave-linge.',
    'Défaut d’isolement dans la machine : 0,02 MΩ.',
    'Machine isolée. Installation contrôlée et remise en service.',
    'Ne pas rebrancher la machine. Faire changer la résistance, ou la remplacer.'
  ],
  ret: 'Tout baisser, réarmer, remonter un par un : le circuit qui fait sauter est le bon. Ensuite on débranche l’appareil pour savoir si c’est lui ou le câble.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_pluie',
  g: 'dif',
  n: 2,
  sim: 'fuite_ext',
  t: 'Ça saute quand il pleut',
  s: 'Chercher l’eau dans un circuit extérieur',
  cl: 'M. Lefort',
  h: 'Jeudi, 9 h 15',
  dec: 'pluie',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ex:16'],
    ['ID2:A', 'pl:32', 'cu:20', 'll:20']
  ],
  tb0: ['ID1!'],
  hy: [
    'Un appareil de la maison',
    'De l’eau dans le circuit extérieur',
    'Le chauffe-eau',
    'Le différentiel fatigué'
  ],
  p: [
    0,
    arr('Jeudi, 9 h 15. Il pleut depuis hier soir, et monsieur Lefort n’a plus de lumière.'),
    cli('Ça tombe à chaque grosse pluie. Quand il fait sec, jamais un souci.', 0, {
      b: ['eau', 'Quand il pleut']
    }),
    el('Qu’est-ce que vous avez dehors, comme électricité ?', { b: ['quest', 'Et dehors ?'] }),
    cli('Une applique et une prise sur la terrasse. Je les ai posées moi-même, l’été dernier.', 1, {
      b: ['prise', 'Prise de terrasse']
    }),
    1,
    tab(
      'L’interrupteur différentiel du haut est tombé. Je lis le repérage : l’*extérieur* est justement sur cette rangée.',
      [],
      { sur: 'ID1' }
    ),
    hyp('La pluie est un indice énorme, mais je ne saute pas à la conclusion. Je note tout.', '....'),
    tab(
      'Tout est baissé, je réarme : ça tient. Éclairage, prises du salon, ça tient toujours. Je lève l’extérieur : *il saute*.',
      ['ec-', 'pr-', 'ex-', 'ID1+', 'ec+', 'pr+', 'ex+', 'ID1!']
    ),
    hyp('Seul le circuit extérieur fait sauter. Le reste de la maison est innocent.', 'xoxx'),
    2,
    ...sec('C16 extérieur', 1),
    3,
    gp(
      'Je sépare la ligne au tableau, rien n’est branché dehors. Au mégohmmètre, entre les conducteurs et la terre : *0,08 mégohm*. Il faut au moins 0,5.',
      'cable',
      {
        a: { t: 'bon' },
        me: {
          t: 'M',
          a: 'L',
          b: 'T',
          v: '0,08',
          n: 'Conducteurs vers la terre',
          at: 'plus de 0,5 MΩ',
          ok: false
        }
      }
    ),
    gp(
      'J’ouvre la boîte de la terrasse. *Elle est pleine d’eau* : le câble arrive par le haut, sans presse-étoupe, et la pluie suit le câble jusque dans la boîte.',
      'boite',
      {
        a: { eau: 1, lab: 'eau dans la boîte' }
      }
    ),
    4,
    gp(
      'Nouvelle boîte *IP55*, câble qui arrive *par le bas*, presse-étoupe serré. Je recoupe les fils oxydés et je refais les connexions.',
      'boite',
      {
        a: { lab: 'boîte neuve, bien sèche' }
      }
    ),
    5,
    gp('Je remesure avant de remettre le courant : *200 mégohms*. L’isolement est revenu.', 'cable', {
      a: { t: 'bon' },
      me: { t: 'M', a: 'L', b: 'T', v: '200', n: 'Conducteurs vers la terre', at: 'plus de 0,5 MΩ', ok: true }
    }),
    ess('J’arrose la prise au jet d’eau douce, volet fermé, et le différentiel ne bouge pas.', 4),
    cr('Je note le défaut et la mesure avant et après : c’est la preuve du travail.')
  ],
  es: [
    ['Isolement du circuit', '200 MΩ'],
    ['Différentiel levé, circuit levé'],
    ['Bouton test : il coupe'],
    ['Prise et applique essayées']
  ],
  cr: [
    'Différentiel qui tombe par temps de pluie.',
    'Eau dans la boîte de la terrasse : 0,08 MΩ.',
    'Boîte IP55 neuve, connexions refaites, 200 MΩ.',
    'Dehors : matériel IP44 au moins, IP55 en pleine pluie, câble par le bas.'
  ],
  ret: 'La météo est un indice. Dehors, l’eau entre par le haut et par les trous sans presse-étoupe : on arrive par le bas et on mesure l’isolement avant et après.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_2230',
  g: 'dif',
  n: 2,
  sim: 'cefuite',
  t: 'Tout saute à 22 h 30',
  s: 'Chauffe-eau percé, trahi par l’heure',
  cl: 'Mme Garnier',
  h: 'Vendredi, 22 h 40',
  dec: 'nuit',
  noir: 1,
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ce:20', 'cj'],
    ['ID2:A', 'pl:32', 'cu:20', 'll:20']
  ],
  tb0: ['ID1!'],
  hy: ['Le chauffe-eau', 'Un appareil du salon', 'Le compteur'],
  p: [
    0,
    arr('Vendredi, 22 h 40. Madame Garnier est dans le noir, comme hier et avant-hier.'),
    cli('Tous les soirs, *à la même heure*, et le matin je n’ai plus d’eau chaude.', 0, {
      b: ['temps', '22 h 30 pile']
    }),
    el('Une panne qui a une montre, c’est une panne commandée par quelque chose.', {
      b: ['temps', 'Qui démarre à cette heure ?']
    }),
    1,
    tab(
      'Le différentiel du haut est tombé. Sur sa rangée, un disjoncteur chauffe-eau et un *contacteur jour/nuit* : il colle au début des heures creuses.',
      [],
      { sur: 'cj' }
    ),
    hyp('Trois pistes. L’heure et l’eau froide pointent la même.', '...'),
    tab('Je baisse le chauffe-eau et je réarme : *la maison se rallume*. Je le remonte : tout retombe.', [
      'ce-',
      'ID1+',
      'ce+',
      'ID1!'
    ]),
    hyp('C’est le circuit du chauffe-eau. Reste à savoir si c’est le ballon ou le câble.', 'oxx'),
    2,
    ...sec('C20 chauffe-eau', 0),
    3,
    gp(
      'Capot retiré, fils de la résistance débranchés. Entre une borne et la cuve, l’isolement est de *0,01 mégohm*. L’eau touche le métal sous tension.',
      'ceau',
      {
        a: {},
        me: {
          t: 'M',
          a: 'R1',
          b: 'T',
          v: '0,01',
          n: 'Résistance vers la cuve',
          at: 'plus de 0,5 MΩ',
          ok: false
        }
      }
    ),
    gp('Le calcaire a couvert la résistance. Elle a surchauffé, sa gaine s’est percée.', 'ceau', {
      a: { calc: 1, lab: 'gaine percée sous le tartre' }
    }),
    4,
    gp(
      'Eau coupée, ballon vidangé, je détartre et je pose une résistance neuve *avec son joint neuf*. Je remplis avant de remettre le courant : une résistance à sec grille en quelques secondes.',
      'ceau',
      {
        a: { lab: 'résistance et joint neufs' }
      }
    ),
    5,
    gp('Même mesure, entre la borne et la cuve : *plus de 100 mégohms*.', 'ceau', {
      a: {},
      me: {
        t: 'M',
        a: 'R1',
        b: 'T',
        v: '> 100',
        n: 'Résistance vers la cuve',
        at: 'plus de 0,5 MΩ',
        ok: true
      }
    }),
    tab(
      'Je force le contacteur sur I quelques instants pour essayer. Le différentiel tient. Puis *je le remets sur AUTO*.',
      ['ce+', 'ID1+', 'cj!', 'cj+']
    ),
    ess('Dernières vérifications, lampe au front.', 4),
    cr('Je note la date du détartrage : ce sera utile dans deux ou trois ans.')
  ],
  es: [
    ['Isolement de la résistance', '> 100 MΩ'],
    ['Pas de fuite d’eau au joint'],
    ['Contacteur remis sur AUTO'],
    ['Bouton test : il coupe']
  ],
  cr: [
    'Différentiel qui tombe chaque soir à 22 h 30.',
    'Résistance du chauffe-eau percée : 0,01 MΩ.',
    'Résistance et joint remplacés, ballon détartré.',
    'Eau calcaire : prévoir un détartrage régulier.'
  ],
  ret: 'Une panne à heure fixe : cherche ce qui démarre à cette heure-là. À 22 h 30, c’est souvent le chauffe-eau, par le contacteur heures creuses.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_cadre',
  g: 'dif',
  n: 2,
  t: 'Le cadre de trop',
  s: 'Une vis dans un câble encastré',
  cl: 'M. Costa',
  h: 'Samedi, 11 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'pl:32', 'cu:20', 'ch:20']
  ],
  tb0: ['ID1!'],
  hy: ['Un appareil du salon', 'Le câble des prises, dans le mur', 'Un défaut au tableau'],
  p: [
    0,
    arr('Samedi, 11 h. Monsieur Costa a refait la décoration du salon ce matin.'),
    cli('Le différentiel ne veut plus remonter. Il retombe tout de suite !', 0, {
      b: ['saute', 'Il retombe aussitôt']
    }),
    el('Vous avez percé ou vissé quelque chose, juste avant ?', { b: ['quest', 'Un trou dans le mur ?'] }),
    cli('Euh… un cadre. Au-dessus de la prise du canapé.', 0, { b: ['outil', 'J’ai vissé un cadre'] }),
    1,
    tab(
      'Rangée du haut baissée, le différentiel tient. Je lève l’éclairage, les volets : ça tient. *Les prises du salon : il tombe*.',
      ['ec-', 'pr-', 'vo-', 'ID1+', 'ec+', 'vo+', 'pr+', 'ID1!']
    ),
    hyp('Je tiens le circuit. Mais est-ce un appareil, ou le câble lui-même ?', '..x'),
    tab('Je fais débrancher *tout* ce qui est sur les prises du salon, et je réessaie. Il tombe encore.', [
      'pr-',
      'ID1+',
      'pr+',
      'ID1!'
    ]),
    hyp('Plus rien n’est branché et ça saute toujours : le défaut est *dans le mur*.', 'xox'),
    2,
    ...sec('C20 prises salon', 2),
    3,
    gp(
      'Prises vides, ligne séparée au tableau. Isolement entre la phase et la terre : *0,00 mégohm*. Les deux se touchent.',
      'cable',
      {
        a: { t: 'vis' },
        me: { t: 'M', a: 'L', b: 'T', v: '0,00', n: 'Phase vers la terre', at: 'plus de 0,5 MΩ', ok: false }
      }
    ),
    gp(
      'La vis du cadre est *à la verticale de la prise*, là où passe la gaine. Elle a traversé la phase et touche le vert-jaune.',
      'cable',
      { a: { t: 'vis', lab: 'la vis relie la phase à la terre' } }
    ),
    4,
    gp(
      'Je retire la vis, j’ouvre, et je coupe la partie blessée. Les fils se raccordent dans une *boîte qui restera accessible* : jamais de connexion noyée dans le mur.',
      'boite',
      { a: { lab: 'boîte accessible, avec couvercle' } }
    ),
    5,
    gp('Isolement après réparation : *250 mégohms*. Je peux remettre le courant.', 'cable', {
      a: { t: 'bon' },
      me: { t: 'M', a: 'L', b: 'T', v: '250', n: 'Phase vers la terre', at: 'plus de 0,5 MΩ', ok: true }
    }),
    ess('Je contrôle toutes les prises du circuit, pas seulement celle du canapé.', 4),
    cr('Et je montre à monsieur Costa où passent ses câbles.')
  ],
  es: [
    ['Isolement phase et terre', '250 MΩ'],
    ['Isolement neutre et terre', '250 MΩ'],
    ['Terre continue sur chaque prise'],
    ['Bouton test : il coupe']
  ],
  cr: [
    'Différentiel impossible à réarmer.',
    'Vis de cadre dans le câble des prises : phase à la terre.',
    'Partie blessée supprimée, boîte de dérivation accessible.',
    'Ne pas percer à la verticale ni à l’horizontale d’une prise ou d’un interrupteur.'
  ],
  ret: 'Tout débranché et ça saute encore ? Le défaut est dans le câble. Les gaines montent ou descendent à la verticale des appareils : on ne perce pas là.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_neutres',
  g: 'dif',
  n: 3,
  sim: 'ncross',
  t: 'La lampe qui fait tout tomber',
  s: 'Neutre raccordé sur le mauvais différentiel',
  cl: 'Mme Petit',
  h: 'Lundi, 14 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'ec:16:Éclairage cave', 'cu:20', 'll:20']
  ],
  tb0: ['ID1!'],
  hy: [
    'La lampe de la cave fuit',
    'Le câble de la cave est abîmé',
    'Le neutre de la cave revient sur l’autre rangée'
  ],
  p: [
    0,
    arr('Lundi, 14 h. Un bricoleur a ajouté un éclairage dans la cave de madame Petit.'),
    cli('Dès que j’allume la cave, toute la maison s’éteint. Lampe éteinte, tout va bien.', 0, {
      b: ['lampe', 'Dès que j’allume']
    }),
    el('Et la lampe, vous l’avez changée ?', { b: ['quest'] }),
    cli('Deux fois. Même chose à chaque fois.', 0, { b: ['non', 'Lampe neuve, pareil'] }),
    1,
    tab(
      'Deux rangées, deux différentiels. Je lève tout, cave éteinte : ça tient. J’allume la cave : *les deux tombent*.',
      ['ID1+', 'ID1!', 'ID2!']
    ),
    hyp('Deux différentiels d’un coup, avec une lampe neuve : ça ne ressemble pas à une fuite.', 'x..'),
    3,
    gp(
      'Pour en avoir le cœur net, isolement du circuit de la cave, coupé et séparé : *180 mégohms*. Le câble est parfait.',
      'cable',
      {
        a: { t: 'bon' },
        me: { t: 'M', a: 'L', b: 'T', v: '180', n: 'Phase vers la terre', at: 'plus de 0,5 MΩ', ok: true }
      }
    ),
    hyp('Il ne fuit rien. Alors où part le courant ? Il revient par *un autre chemin*.', 'xxo'),
    tab(
      'Un différentiel compare l’aller et le retour. Ici, la phase part de la rangée du bas et le neutre bleu revient sur *celle du haut*. Chacun voit un courant sans retour.',
      [],
      { sur: 'ec2' }
    ),
    2,
    ...sec('Général', 1),
    4,
    gp(
      'Je décroche le neutre de la cave du mauvais peigne et je le ramène *sur son propre disjoncteur*, sous le même différentiel que sa phase.',
      'disj',
      { a: { c: 'C16', s: '1,5 mm²', lab: 'phase et neutre ensemble' } }
    ),
    5,
    tab('Général levé, les deux différentiels aussi. J’allume la cave : *rien ne tombe*.', [
      'gen+',
      'ID1+',
      'ID2+',
      'ec2+'
    ]),
    tab(
      'Bouton test de chaque différentiel, l’un après l’autre. Chacun coupe *sa* rangée, et seulement la sienne.',
      ['ID1!', 'ID1+', 'ID2!', 'ID2+']
    ),
    ess('Je teste chaque circuit pour vérifier qu’aucun autre neutre n’a voyagé.', 4),
    cr('Je repère les neutres au tableau : le prochain ne se trompera pas.')
  ],
  es: [
    ['Cave allumée, tout tient'],
    ['Chaque test coupe sa rangée'],
    ['Isolement du circuit', '180 MΩ'],
    ['Neutres repérés par rangée']
  ],
  cr: [
    'Les deux différentiels tombent en allumant la cave.',
    'Neutre de la cave raccordé sur l’autre rangée.',
    'Neutre remis sur son disjoncteur, sous son différentiel.',
    'Toute modification du tableau se fait hors tension et se contrôle.'
  ],
  ret: 'Deux différentiels qui tombent ensemble dès qu’un appareil consomme : pense aux neutres mélangés. Phase et neutre d’un circuit partent toujours du même disjoncteur.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_cumul',
  g: 'dif',
  n: 3,
  sim: 'cumul',
  t: 'Il saute sans coupable',
  s: 'Petites fuites normales qui s’additionnent',
  cl: 'M. Berger',
  h: 'Mercredi, 10 h',
  tb: [
    ['ID1:A', 'in:16', 'pr:20:Prises salon', 'cu:20', 'll:20', 'lv:20'],
    ['ID2:AC', 'ec:16', 'vo:16']
  ],
  tb0: [],
  hy: ['Un appareil en défaut', 'Trop de petites fuites sur un seul différentiel', 'Un câble humide'],
  p: [
    0,
    arr('Mercredi, 10 h. Monsieur Berger travaille chez lui, et perd son travail deux fois par semaine.'),
    cli('Ça tombe au hasard. J’ai tout débranché, un appareil à la fois : jamais le même coupable.', 0, {
      b: ['saute', 'Au hasard']
    }),
    1,
    tab(
      'Une rangée très chargée : bureau, salon, cuisine, lave-linge et lave-vaisselle *sous le même différentiel*. L’autre rangée est presque vide.',
      [],
      { sur: 'ID1' }
    ),
    hyp('Pas de lien avec un appareil, ni avec la pluie. Je vais mesurer au lieu de deviner.', '...'),
    3,
    tab(
      'Pince de fuite autour de la phase et du neutre ensemble : elle ne lit que *ce qui ne revient pas*. Bureau, avec ses ordinateurs : *8 milliampères*.',
      [],
      {
        sur: 'in',
        pres: 1,
        me: { t: 'F', a: 'in.b', v: '8', n: 'Phase + neutre du bureau', at: 'quelques mA' }
      }
    ),
    tab(
      'Je fais tous les circuits, puis le total sous le différentiel : *21 milliampères*, en permanence.',
      [],
      {
        sur: 'ID1',
        pres: 1,
        me: { t: 'F', a: 'ID1.b', v: '21', n: 'Total de la rangée', at: 'moins de 15 mA', ok: false }
      }
    ),
    gp(
      'Un différentiel de 30 milliampères a le droit de couper *dès 15*. À 21 en permanence, la moindre pointe suffit.',
      'jauge',
      {
        a: {
          min: 0,
          max: 40,
          v: 21,
          t: 'Fuite de la rangée',
          n: '21 mA',
          li: [
            [15, 'peut couper'],
            [30, 'doit couper']
          ]
        }
      }
    ),
    hyp(
      'Aucun appareil n’est en panne. Ils sont juste *trop nombreux* ensemble : leurs filtres laissent tous fuir un peu.',
      'xox'
    ),
    2,
    ...sec('Général', 0),
    4,
    tab(
      'Je répartis : bureau et lave-vaisselle passent sur *l’autre rangée*, avec un différentiel type A adapté à l’électronique.',
      ['in-', 'lv-', 'in+', 'lv+']
    ),
    5,
    tab('Nouvelle mesure sous le premier différentiel : *11 milliampères*. Il a retrouvé de la marge.', [], {
      sur: 'ID1',
      pres: 1,
      me: { t: 'F', a: 'ID1.b', v: '11', n: 'Total de la rangée', at: 'moins de 15 mA', ok: true }
    }),
    ess('Je lance tout en même temps, exprès.', 4),
    cr('Je laisse les mesures par circuit : elles serviront de référence.')
  ],
  es: [
    ['Fuite rangée 1', '11 mA'],
    ['Fuite rangée 2', '10 mA'],
    ['Tout en marche, rien ne tombe'],
    ['Bouton test des deux']
  ],
  cr: [
    'Déclenchements au hasard, sans appareil coupable.',
    'Fuites normales cumulées : 21 mA sous un seul 30 mA.',
    'Circuits répartis sur deux différentiels.',
    'Garder une rangée équilibrée si un circuit est ajouté.'
  ],
  ret: 'Un 30 mA peut couper dès 15 mA. Quand aucun appareil n’est coupable, on mesure les fuites à la pince et on répartit les circuits.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr }) => ({
  id: 'f_congelo',
  g: 'dif',
  n: 3,
  t: 'Trois heures du matin',
  s: 'Une fuite qui se cache pendant la journée',
  cl: 'Mme Marchand',
  h: 'Mardi, 9 h',
  tb: [
    ['ID1:AC', 'ec:16', 'fr:16', 'pr:20:Prises salon'],
    ['ID2:A', 'pl:32', 'cu:20', 'll:20']
  ],
  tb0: ['ID1!'],
  hy: ['Le congélateur', 'La box Internet', 'L’éclairage'],
  p: [
    0,
    arr('Mardi, 9 h. Madame Marchand retrouve son congélateur tiède, pour la troisième fois.'),
    cli('Ça saute la nuit, vers trois heures. En journée, *jamais*.', 0, {
      b: ['temps', 'Vers 3 h du matin']
    }),
    el('Et la nuit, qu’est-ce qui marche encore, sur cette rangée ?', { b: ['quest', 'La nuit ?'] }),
    cli('Le congélateur, et la box.', 1, { b: ['froid', 'Le congélateur'] }),
    1,
    tab('Je réarme : tout tient. *Aucun essai de jour* ne le fera tomber. Il faut raisonner.', ['ID1+']),
    hyp(
      'Peu de suspects la nuit. Le congélateur a quelque chose que les autres n’ont pas : une *résistance de dégivrage*.',
      '..x'
    ),
    3,
    gp('Isolement à la fiche du congélateur : *12 mégohms*. C’est bon… et *c’est trompeur*.', 'app', {
      a: { q: 'frigo', fi: 1 },
      me: {
        t: 'M',
        a: 'p',
        b: 'T',
        v: '12',
        n: 'Broches L et N vers la terre',
        at: 'plus de 0,5 MΩ',
        ok: true
      }
    }),
    gp(
      'La résistance de dégivrage n’est reliée que *quelques minutes, plusieurs fois par jour*. Le reste du temps, elle est isolée par son minuteur : ma mesure ne la voit pas.',
      'app',
      { a: { q: 'frigo', lab: 'dégivrage : isolé en ce moment', tx: 124, ty: 300 } }
    ),
    gp(
      'Le frigoriste me donne accès à ses deux fils. Mesure *directe* sur la résistance : *0,04 mégohm*. La voilà.',
      'app',
      {
        a: { q: 'frigo', fuite: 1, fi: 1 },
        me: {
          t: 'M',
          a: 'p',
          b: 'T',
          v: '0,04',
          n: 'Résistance de dégivrage',
          at: 'plus de 0,5 MΩ',
          ok: false
        }
      }
    ),
    hyp('La nuit, tout est calme : c’est le dégivrage, et lui seul, qui faisait tomber la maison.', 'oxx'),
    4,
    cli('Je le jette ?', 0, { b: ['quest', 'À jeter ?'] }),
    el('La résistance se change. Si l’appareil est vieux, comparez avec un neuf, qui consommera moins.', {
      b: ['outil', 'Ça se répare']
    }),
    gp(
      'En attendant, le congélateur reste *débranché*. Et je propose un circuit dédié : si un autre appareil fait tomber la rangée, la nourriture ne se perdra pas.',
      'disj',
      { a: { c: 'C16', s: '1,5 mm²', lab: 'circuit réservé au congélateur' } }
    ),
    5,
    tab('Essai du différentiel au bouton test, puis je remets tout en service.', ['ID1!', 'ID1+']),
    ess('Dernier tour.', 3),
    cr('Je note bien l’heure des coupures : c’est elle qui a donné la réponse.')
  ],
  es: [['Différentiel : test bon'], ['Congélateur débranché, signalé'], ['Autres appareils essayés']],
  cr: [
    'Différentiel qui tombe la nuit, vers 3 h.',
    'Résistance de dégivrage du congélateur en défaut.',
    'Appareil isolé, réparation confiée au frigoriste.',
    'Circuit dédié conseillé pour le congélateur.'
  ],
  ret: 'Une bonne mesure d’isolement ne prouve rien si une partie de l’appareil est déconnectée au moment du test. Un dégivrage, un programmateur, un relais peuvent cacher la panne.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_idhs',
  g: 'dif',
  n: 3,
  sim: 'id_hs',
  t: 'Le bouton test ne fait rien',
  s: 'Un différentiel qui ne protège plus',
  cl: 'M. Nguyen',
  h: 'Jeudi, 16 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'sb:16'],
    ['ID2:A', 'pl:32', 'cu:20', 'll:20']
  ],
  hy: [
    'Le bouton test est cassé, le reste marche',
    'Le différentiel ne coupe plus du tout',
    'Il n’y a pas de terre'
  ],
  p: [
    0,
    arr('Jeudi, 16 h. Rien n’est en panne chez monsieur Nguyen. Enfin, c’est ce qu’il croit.'),
    cli(
      'J’ai lu qu’il fallait appuyer sur le bouton T de temps en temps. Chez moi, *il ne se passe rien*.',
      1,
      { b: ['quest', 'Bouton T : rien'] }
    ),
    el('Vous avez bien fait d’appeler. C’est peut-être la panne la plus grave de toutes.', {
      b: ['coup', 'C’est sérieux']
    }),
    1,
    tab(
      'J’appuie sur le test du différentiel du bas : il tombe. Celui du haut : *il ne bouge pas*. Et c’est lui qui protège la salle de bains.',
      ['ID2!', 'ID2+'],
      { sur: 'ID1' }
    ),
    hyp('Le bouton peut être cassé tout seul. Seule une mesure le dira.', '...'),
    3,
    gp('D’abord la terre : *38 ohms*. Elle est bonne, en dessous de 100.', 'terre', {
      a: { ouv: 1 },
      me: { t: 'T', a: 'a', v: '38', n: 'Prise de terre, barrette ouverte', at: '100 Ω au plus', ok: true }
    }),
    gp(
      'Je branche le contrôleur sur une prise de cette rangée. Il crée une vraie fuite de 30 milliampères et chronomètre. *Aucune coupure*.',
      'prise',
      {
        a: {},
        me: { t: 'D', a: 'L', v: '> 300', n: 'Fuite de 30 mA', at: '300 ms au plus', ok: false }
      }
    ),
    hyp(
      'Ce n’est pas le bouton : le mécanisme entier est *grippé*. Avec un appareil en défaut, personne ne serait protégé.',
      'xox'
    ),
    2,
    ...sec('Général', 2),
    4,
    tab(
      'Je remplace l’interrupteur différentiel : même calibre, 30 milliampères. Je choisis un *type A*, qui voit aussi les fuites de l’électronique.',
      ['ID1-', 'ID1+'],
      { sur: 'ID1' }
    ),
    5,
    gp('Nouvel essai : coupure en *24 millisecondes*. La norme en accorde 300.', 'prise', {
      a: {},
      me: { t: 'D', a: 'L', v: '24', n: 'Fuite de 30 mA', at: '300 ms au plus', ok: true }
    }),
    tab('Et le bouton test ? Il coupe. Je montre le geste à monsieur Nguyen, *il le refait lui-même*.', [
      'ID1!',
      'ID1+'
    ]),
    ess('Dernier tour.', 4),
    cr('Je note le temps de coupure mesuré.')
  ],
  es: [
    ['Temps de coupure à 30 mA', '24 ms'],
    ['Bouton test : il coupe'],
    ['Prise de terre', '38 Ω'],
    ['Repérage du tableau à jour']
  ],
  cr: [
    'Bouton test sans effet sur la rangée 1.',
    'Différentiel grippé : aucune coupure à 30 mA.',
    'Remplacé par un 30 mA type A, coupure en 24 ms.',
    'Appuyer sur le bouton test régulièrement.'
  ],
  ret: 'Un différentiel peut tomber en panne sans rien dire. Le bouton test se presse régulièrement, et le contrôleur mesure le vrai temps de coupure : 300 ms au plus à 30 mA.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec, tab }) => ({
  id: 'f_picote',
  g: 'dif',
  n: 2,
  sim: 'pique',
  t: 'Le lave-vaisselle picote',
  s: 'La terre coupée, le danger silencieux',
  cl: 'Mme Dubois',
  h: 'Lundi, 18 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'lv:20', 'pl:32', 'cu:20']
  ],
  hy: [
    'L’appareil est en court-circuit',
    'La terre est coupée jusqu’à cette prise',
    'C’est de l’électricité statique'
  ],
  p: [
    0,
    arr('Lundi, 18 h. Rien ne saute chez madame Dubois, et c’est bien le problème.'),
    cli('Quand je touche le lave-vaisselle pieds nus, *ça picote*. Ça fait des semaines.', 0, {
      b: ['picote', 'Ça picote']
    }),
    el('N’y touchez plus. Pieds nus sur le carrelage, c’est *vous* qui faites la terre.', {
      b: ['coup', 'On n’y touche plus']
    }),
    1,
    hyp('Un appareil dont la terre est bonne ne peut pas picoter. Je commence par là.', '...'),
    3,
    gp(
      'Appareil branché, gants isolants. Entre sa carcasse et une vraie terre : *112 volts*. Elle devrait être à zéro.',
      'app',
      {
        a: { q: 'll', br: 1 },
        me: { t: 'V', a: 'c', b: 'T', v: '112', n: 'Carcasse vers une bonne terre', at: '0 V', ok: false }
      }
    ),
    2,
    ...sec('C20 lave-vaisselle', 1),
    3,
    gp(
      'Je démonte la prise. Continuité entre sa borne de terre et la barrette du tableau : *rien du tout*. Le chemin est coupé.',
      'borne',
      {
        a: { T: 'sorti' },
        me: { t: 'C', a: 'T', v: 'OL', n: 'Terre de la prise vers le tableau', at: '2 Ω au plus', ok: false }
      }
    ),
    hyp(
      'Le vert-jaune est sorti de sa borne : il n’a jamais été serré. La petite fuite normale de l’appareil n’avait plus d’issue.',
      'xox'
    ),
    4,
    gp(
      'Fil recoupé, dénudé à la bonne longueur, remis en borne et *tiré à la main pour vérifier* qu’il tient.',
      'borne',
      { a: { lab: 'vert-jaune serré', lab2: 'T' } }
    ),
    5,
    gp('Continuité : *0,4 ohm*. La terre est de retour.', 'borne', {
      a: {},
      me: { t: 'C', a: 'T', v: '0,4', n: 'Terre de la prise vers le tableau', at: '2 Ω au plus', ok: true }
    }),
    gp('Et surtout, sous tension : carcasse vers terre, *0 volt*.', 'app', {
      a: { q: 'll', br: 1 },
      me: { t: 'V', a: 'c', b: 'T', v: '0', n: 'Carcasse vers une bonne terre', at: '0 V', ok: true }
    }),
    ess('Une terre oubliée en cache souvent d’autres : *je les contrôle toutes*.', 4),
    cr('Je joins la liste des prises contrôlées.')
  ],
  es: [
    ['Terre de la prise', '0,4 Ω'],
    ['Carcasse sous tension', '0 V'],
    ['Terre des autres prises : bonne'],
    ['Bouton test : il coupe']
  ],
  cr: [
    'Picotement en touchant le lave-vaisselle.',
    'Conducteur de terre sorti de la borne de la prise.',
    'Terre rétablie : 0,4 Ω. Toutes les prises contrôlées.',
    'Un picotement n’est jamais normal : appeler tout de suite.'
  ],
  ret: 'Un picotement veut dire que la terre ne fait plus son travail. Le différentiel ne le signale pas toujours : on mesure la continuité du vert-jaune, du tableau à la prise.'
}));
