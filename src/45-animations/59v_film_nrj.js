/** Interventions filmées : voiture électrique, solaire, réseau, courants faibles (voir 59m_film_moteur.js) */

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_ve_terre',
  g: 'nrj',
  n: 3,
  t: 'La borne refuse de charger',
  s: 'Une voiture qui vérifie la terre avant toi',
  cl: 'Mme Garcia',
  h: 'Mardi, 18 h 30',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20'],
    ['ID3:F', 've:40']
  ],
  hy: ['La voiture', 'La borne', 'La terre n’arrive pas jusqu’à la borne'],
  p: [
    0,
    arr('Mardi, 18 h 30. Madame Garcia a 12 % de batterie, et un trajet demain matin.'),
    cli('Je branche, voyant *rouge*. « Défaut de terre ». Au travail, la voiture charge très bien.', 0, {
      b: ['voit', 'Voyant rouge']
    }),
    1,
    hyp('Elle charge ailleurs : je barre la voiture. Restent la borne et ce qui l’alimente.', 'x..'),
    tab(
      'Circuit dédié, disjoncteur 40 ampères pour une borne de 32, différentiel 30 milliampères à elle seule. Tout est levé.',
      [],
      { sur: 've' }
    ),
    gp(
      'Avant d’autoriser la charge, la borne vérifie que *la carcasse de la voiture est bien reliée à la terre*. Sinon, elle refuse. Elle a raison.',
      'borneve',
      { a: { t: 'défaut terre' } }
    ),
    2,
    ...sec('C40 borne', 1),
    3,
    gp('Borne ouverte. Continuité entre sa borne de terre et la barrette du tableau : *infini*.', 'borneve', {
      a: { t: 'défaut terre' },
      me: { t: 'C', a: 'T', v: 'OL', n: 'Terre de la borne vers le tableau', at: 'moins de 2 Ω', ok: false }
    }),
    hyp('La borne fait son travail à merveille : c’est *l’installation* qui est en faute.', 'xxo'),
    1,
    gp(
      'Au tableau, un vert-jaune de 10 millimètres carrés est posé *à côté* de la barrette. Il n’a jamais été serré.',
      'barre',
      { a: { def: 3, lab: 'jamais raccordé' } }
    ),
    4,
    gp(
      'Je le raccorde, je serre au couple, et je tire dessus. Puis je contrôle *tous les autres*.',
      'barre',
      { a: { lab: 'serré, repéré' } }
    ),
    5,
    gp('Continuité : *0,2 ohm*. Prise de terre : 41 ohms.', 'borneve', {
      a: { t: 'prêt', ok: 1 },
      me: { t: 'C', a: 'T', v: '0,2', n: 'Terre de la borne vers le tableau', at: 'moins de 2 Ω', ok: true }
    }),
    ess('Charge lancée, 32 ampères, une demi-heure de surveillance.', 4),
    cr('Je laisse le rapport : une borne de cette puissance se pose par un électricien qualifié IRVE.')
  ],
  es: [
    ['Terre de la borne', '0,2 Ω'],
    ['Courant de charge', '32 A'],
    ['Différentiel testé', '22 ms'],
    ['Bornes froides après 30 min']
  ],
  cr: [
    'Borne en défaut de terre, charge refusée.',
    'Conducteur de terre jamais raccordé au tableau.',
    'Raccordé et contrôlé : 0,2 Ω.',
    'Une borne se pose par un qualifié IRVE au-dessus de 3,7 kW.'
  ],
  ret: 'Une borne qui affiche « défaut de terre » a presque toujours raison. On contrôle le vert-jaune du piquet jusqu’à la borne, sans jamais contourner la sécurité.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_ve_19h',
  g: 'nrj',
  n: 2,
  t: 'La voiture éteint la maison',
  s: 'Partager la puissance entre la borne et le reste',
  cl: 'M. Legrand',
  h: 'Jeudi, 19 h 20',
  dec: 'nuit',
  noir: 1,
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ch:20'],
    ['ID2:A', 'fo:20', 'pl:32', 'll:20'],
    ['ID3:F', 've:40']
  ],
  hy: ['La borne est en défaut', 'La puissance souscrite est dépassée', 'Le différentiel de la borne'],
  p: [
    0,
    arr('Jeudi, 19 h 20. Monsieur Legrand rentre, branche sa voiture, et tout s’éteint.'),
    cli('La nuit, elle charge sans problème. C’est seulement *en rentrant du travail*.', 0, {
      b: ['voit', 'À 19 h, noir']
    }),
    1,
    tab('Aucun levier n’est tombé. C’est le compteur qui a coupé.', [], { sur: 'cpt', cpt: 'DÉPASS.' }),
    hyp('Leviers en haut, message au compteur : je connais cette histoire.', 'xox'),
    3,
    gp('Borne : 7,4 kilowatts. Four et plaque : 4. Chauffage : 2. *13,4* pour un contrat de 9.', 'jauge', {
      a: { min: 0, max: 16, v: 13.4, t: 'Puissance à 19 h 20', n: '13,4 kW', li: [[9, 'contrat 9 kVA']] }
    }),
    el('Passer à 15 kVA, c’est un abonnement plus cher toute l’année, pour deux heures par jour.', {
      b: ['quest', 'Payer plus ?']
    }),
    cli('Et sinon ?', 0, { b: ['quest'] }),
    el('On apprend à la borne à *se faire petite* quand la maison consomme.', {
      b: ['oui', 'Elle s’adapte']
    }),
    2,
    ...sec('C40 borne', 2),
    4,
    tab(
      'Je pose un *module de délestage* qui lit la consommation au compteur, et je le relie à la borne. Maison gourmande : la borne baisse. Maison calme : elle remonte.',
      [],
      { sur: 've' }
    ),
    el('Et je programme la charge aux heures creuses, à partir de 22 h 30.', { b: ['temps', '22 h 30'] }),
    5,
    gp(
      'Essai grandeur nature, four, plaque et voiture ensemble : la borne descend toute seule. Total *8,6*.',
      'jauge',
      {
        a: {
          min: 0,
          max: 16,
          v: 8.6,
          t: 'Puissance, avec délestage',
          n: '8,6 kW',
          li: [[9, 'contrat 9 kVA']],
          ok: 1
        }
      }
    ),
    ess('Dernier tour.', 3),
    cr('L’économie d’abonnement paie le module en deux ou trois ans.')
  ],
  es: [['Four, plaque, voiture ensemble'], ['Charge programmée', '22 h 30'], ['Charge manuelle possible']],
  cr: [
    'Coupure générale au branchement de la voiture.',
    'Dépassement : 13,4 kW pour 9 kVA.',
    'Délestage de la borne, charge en heures creuses.',
    'Contrat gardé à 9 kVA.'
  ],
  ret: 'Une borne de 7,4 kW, c’est une plaque de cuisson qui tourne des heures. Avant d’augmenter le contrat : heures creuses et délestage.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'f_onduleur',
  g: 'nrj',
  n: 4,
  t: 'L’onduleur s’arrête au soleil',
  s: 'Un câble trop fin fait monter la tension',
  cl: 'M. Adam',
  h: 'Mercredi, 13 h',
  hy: ['Les panneaux', 'L’onduleur', 'Le câble entre l’onduleur et le tableau'],
  p: [
    0,
    arr('Mercredi, 13 h. Plein soleil, et l’onduleur de monsieur Adam s’arrête.'),
    cli('Le matin, il produit. *Dès que ça tape*, il se met en défaut. C’est un comble !', 0, {
      b: ['sol', 'Il s’arrête au soleil']
    }),
    1,
    gp(
      'L’écran dit : *tension réseau trop haute*. Il s’est retiré tout seul, comme la norme le lui demande.',
      'ondul',
      { a: { l1: 'DÉFAUT', l2: 'U réseau haute' } }
    ),
    hyp(
      'Les panneaux produisent, sinon il n’y aurait pas de défaut. Il faut regarder côté alternatif.',
      'x..'
    ),
    3,
    gp('Il redémarre. À pleine puissance, à ses bornes : *254 volts*. La limite est à 253.', 'ondul', {
      a: { l1: '3 600 W', l2: 'injection', ok: 1 },
      me: { t: 'V', a: 'L', b: 'N', v: '254', n: 'Bornes de l’onduleur', at: '253 V au plus', ok: false }
    }),
    gp(
      'Au même moment, au tableau : *243 volts*. Le réseau est normal. Les 11 volts d’écart naissent *dans le câble*.',
      'bornier',
      {
        a: {
          t: 'Tableau, départ solaire',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['PE', 'T']
          ]
        },
        me: { t: 'V', a: 'L', b: 'N', v: '243', n: 'Au tableau', at: '253 V au plus', ok: true }
      }
    ),
    hyp(
      'Quand on injecte, la chute de tension marche à l’envers : l’onduleur doit *pousser plus haut* que le réseau.',
      'xxo'
    ),
    gp(
      'Le câble : 40 mètres en *2,5 millimètres carrés*, pour 16 ampères. Le calcul donne 11 volts. Tout colle.',
      'disj',
      { a: { c: 'C20', s: '2,5 mm²', lab: '40 m de câble' } }
    ),
    2,
    ...sec('Départ solaire', 0),
    4,
    gp(
      'Nouveau câble, en *6 millimètres carrés*. Avant d’ouvrir l’onduleur, je coupe aussi côté continu, à l’interrupteur prévu. *Jamais un connecteur solaire en charge.*',
      'disj',
      { a: { c: 'C20', s: '6 mm²', gros: 17, lab: 'câble neuf' } }
    ),
    5,
    gp('Même soleil, même puissance, aux bornes de l’onduleur : *248 volts*. Il reste en route.', 'ondul', {
      a: { l1: '3 600 W', l2: 'injection', ok: 1 },
      me: { t: 'V', a: 'L', b: 'N', v: '248', n: 'Bornes de l’onduleur', at: '253 V au plus', ok: true }
    }),
    ess('Je reste jusqu’au pic de production.', 3),
    cr('Je note le calcul : 1 % de chute, c’est ce qu’on vise en solaire.')
  ],
  es: [['Tension en pleine injection', '248 V'], ['Aucun arrêt à 13 h'], ['Production', '3 600 W']],
  cr: [
    'Onduleur en défaut aux heures ensoleillées.',
    'Câble trop fin : 254 V à l’onduleur.',
    '40 m remplacés en 6 mm² : 248 V.',
    'Viser 1 % de chute côté alternatif.'
  ],
  ret: 'Un onduleur pousse le courant vers le réseau : sa tension est plus haute que celle du tableau. Câble long et fin, tension trop haute, et il s’arrête.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr }) => ({
  id: 'f_mc4',
  g: 'nrj',
  n: 4,
  t: 'La production a fondu',
  s: 'Un connecteur solaire qui brûle sous le panneau',
  cl: 'Mme Brun',
  h: 'Lundi, 11 h',
  hy: ['Les panneaux sont sales', 'Une chaîne de panneaux est coupée', 'L’onduleur'],
  p: [
    0,
    arr('Lundi, 11 h. Ciel parfait, et la production de madame Brun a été divisée par deux.'),
    cli('Sur l’application, c’est tombé *d’un coup*, mardi dernier.', 0, { b: ['sol', 'Moitié moins'] }),
    1,
    gp(
      'L’onduleur a deux entrées, une par pan de toit. La première : *1 700 watts*. La seconde : *0*.',
      'ondul',
      { a: { l1: 'Entrée 1 : 1 700 W', l2: 'Entrée 2 : 0 W', ok: 1 } }
    ),
    hyp('Des panneaux sales baissent *petit à petit*. Une chute d’un coup, c’est une coupure.', 'x..'),
    el(
      'En continu, un arc ne s’éteint pas tout seul. Je coupe d’abord l’alternatif, puis le *sectionneur continu*. Et seulement après, je touche aux connecteurs.',
      { b: ['coup', 'Dans cet ordre'] }
    ),
    3,
    gp(
      'Chaîne 2, à vide, multimètre en continu calibre 1 000 volts : *0 volt*. La chaîne 1, elle, donne 372.',
      'mc4',
      {
        a: {},
        me: { t: 'DC', a: 'p', b: 'n', v: '0', n: 'Chaîne 2, à vide', at: '370 V environ', ok: false }
      }
    ),
    hyp('Un seul point ouvert suffit à couper toute la chaîne : les panneaux sont *en série*.', 'xox'),
    gp(
      'Sous le quatrième panneau, un connecteur a *fondu*. Le mâle et la femelle ne sont pas de la même marque : ils s’emboîtent, mais le contact est mauvais.',
      'mc4',
      { a: { brule: 1, lab: 'deux marques mélangées' } }
    ),
    2,
    el('Harnais accroché, gants isolants. Même coupée, *une chaîne au soleil reste sous tension*.', {
      b: ['eclair', 'Toujours vivante']
    }),
    4,
    gp(
      'Je refais les deux côtés avec *la même marque*, sertis à la pince prévue. Et je remplace les autres connexions mélangées avant qu’elles ne chauffent.',
      'mc4',
      { a: { lab: 'paire neuve, même marque' } }
    ),
    5,
    gp('Chaîne 2, à vide : *371 volts*. Elle est revenue.', 'mc4', {
      a: {},
      me: { t: 'DC', a: 'p', b: 'n', v: '371', n: 'Chaîne 2, à vide', at: '370 V environ', ok: true }
    }),
    ess('Je referme le continu, puis l’alternatif. L’onduleur se synchronise.', 3),
    cr('Je joins une photo du connecteur brûlé : c’est un départ de feu évité.')
  ],
  es: [['Chaîne 1', '1 720 W'], ['Chaîne 2', '1 690 W'], ['Connecteurs tous de même marque']],
  cr: [
    'Production divisée par deux d’un coup.',
    'Connecteur brûlé sous un panneau, chaîne 2.',
    'Connecteurs refaits, même marque partout.',
    'Suivre la production sur l’application.'
  ],
  ret: 'Panneaux en série : un connecteur coupé, et toute la chaîne disparaît. On ne mélange jamais deux marques, et on ne débranche jamais en charge.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'f_sonnette',
  g: 'nrj',
  n: 1,
  t: 'Personne n’ouvre',
  s: 'Une sonnette en 8 volts, mesurée d’un bout à l’autre',
  cl: 'M. Henry',
  h: 'Vendredi, 17 h',
  hy: ['Le transformateur', 'Le bouton', 'Le carillon'],
  p: [
    0,
    arr('Vendredi, 17 h. Je sonne. Rien. Je frappe : c’est justement pour ça que je suis là.'),
    cli('Je rate tous les colis. J’appuie, *pas un son*.', 0, { b: ['son', 'Muette'] }),
    1,
    hyp(
      'Trois éléments en boucle : un transformateur au tableau, un bouton dehors, un carillon dedans.',
      '...'
    ),
    3,
    gp(
      'Au tableau, entrée du transformateur : 230 volts. Sa sortie : *8,4 volts*. Il est bon, et sans danger de ce côté.',
      'bornier',
      {
        a: {
          t: 'Transformateur de sonnette',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['8 V', '#c9b273'],
            ['0', '#c9b273']
          ]
        },
        me: { t: 'V', a: '8 V', b: '0', v: '8,4', n: 'Sortie du transformateur', at: '8 V', ok: true }
      }
    ),
    gp(
      'Dehors, bouton ouvert. Entre ses deux fils : *8,4 volts*. La boucle arrive jusqu’ici, à travers le carillon.',
      'bornier',
      {
        a: {
          t: 'Bouton de la porte',
          f: [
            ['1', '#c9b273'],
            ['2', '#c9b273']
          ]
        },
        me: { t: 'V', a: '1', b: '2', v: '8,4', n: 'Aux bornes du bouton', at: '8 V', ok: true }
      }
    ),
    hyp(
      'Les 8 volts attendent au bouton. Le transformateur, les fils et le carillon *forment donc une boucle continue*.',
      'x.x'
    ),
    el('Le test le plus simple : je touche les deux fils ensemble, une seconde. *Ding dong !*', {
      b: ['son', 'Ding dong !']
    }),
    hyp('Le carillon chante. Il ne reste que le bouton.', 'xox'),
    gp(
      'Dix ans de pluie : les deux lames sont *vertes*. Elles se touchent, et le courant ne passe plus.',
      'contact',
      { a: { sale: 1, lab: 'contacts oxydés' } }
    ),
    2,
    el(
      '8 volts, c’est de la très basse tension : pas de risque ici. Mais *au tableau*, le transformateur est en 230 : là, je coupe.',
      { b: ['coup', '230 au tableau'] }
    ),
    4,
    gp(
      'Bouton neuf, étanche, avec un joint de silicone *en haut et sur les côtés*, jamais en bas : l’eau doit pouvoir ressortir.',
      'bornier',
      {
        a: {
          t: 'Bouton de la porte',
          f: [
            ['1', '#c9b273'],
            ['2', '#c9b273']
          ],
          lab: 'bouton étanche'
        }
      }
    ),
    5,
    ess('Je ferme la porte, et c’est lui qui m’ouvre.', 3),
    cr('Un quart d’heure. Et plus aucun colis manqué.')
  ],
  es: [['Cinq appuis, cinq sonneries'], ['Transformateur froid'], ['Bouton bien étanche']],
  cr: [
    'Sonnette muette.',
    'Contacts du bouton oxydés par la pluie.',
    'Bouton étanche posé.',
    'Rien à prévoir.'
  ],
  ret: 'Tension aux bornes d’un bouton relâché : toute la boucle est bonne. Pont d’une seconde entre ses deux fils : si ça sonne, c’est le bouton.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr }) => ({
  id: 'f_rj45',
  g: 'nrj',
  n: 2,
  t: 'La fibre au ralenti',
  s: 'Une paire manquante dans une prise réseau',
  cl: 'M. Lucas',
  h: 'Mardi, 14 h 30',
  hy: ['La box ou le fournisseur', 'Une paire coupée dans la prise', 'L’ordinateur'],
  p: [
    0,
    arr('Mardi, 14 h 30. Monsieur Lucas paie la fibre, et reçoit dix fois moins.'),
    cli('Au salon, 900 mégas. Dans mon bureau, *94*, jamais plus.', 0, { b: ['net', '94 au bureau'] }),
    el('94 ? Ce chiffre-là, je le connais. Ce n’est pas un hasard.', { b: ['quest', 'Pile 94…'] }),
    1,
    hyp('Même ordinateur, même box, une autre prise : 900. C’est *le lien vers le bureau*.', 'x.x'),
    gp(
      'Un réseau à 100 mégas utilise *deux paires*. Le gigabit a besoin *des quatre*. Une paire en moins, et tout retombe à 100.',
      'plaque',
      {
        a: {
          t: 'CÂBLE RÉSEAU',
          l: [
            ['Paires', '4'],
            ['100 Mb/s', '2 paires'],
            ['1 000 Mb/s', '4 paires', 1]
          ],
          lab: '94 mesurés = lien à 100'
        }
      }
    ),
    3,
    gp('Testeur aux deux bouts. Fils 1, 2, 3, 4, 5, 6 : bons. *7 et 8 : ouverts*.', 'rj', {
      a: { faux: 1 },
      me: { t: 'RJ', a: 'p', v: '7-8 OUV', n: 'Du coffret au bureau', at: '8 fils sur 8', ok: false }
    }),
    hyp('La paire brune ne passe pas. Le câble est rarement en cause : je regarde *les connecteurs*.', 'xox'),
    gp(
      'Dans la prise du bureau, la paire marron n’est pas enfoncée au fond des contacts. Et les paires sont *détorsadées sur cinq centimètres*.',
      'rj',
      { a: { faux: 1, lab: 'paire marron mal insérée' } }
    ),
    4,
    gp(
      'Je recoupe, je suis le code *T568B* imprimé sur la prise, le même que de l’autre côté, et je garde les torsades *jusqu’au dernier centimètre*.',
      'rj',
      { a: { lab: 'T568B aux deux bouts' } }
    ),
    5,
    gp('Huit fils sur huit, dans l’ordre.', 'rj', {
      a: {},
      me: { t: 'RJ', a: 'p', v: '8 / 8', n: 'Du coffret au bureau', at: '8 fils sur 8', ok: true }
    }),
    cli('*930* ! C’est le jour et la nuit.', 1, { b: ['net', '930 !'] }),
    ess('J’en profite pour tester les autres prises du coffret.', 3),
    cr('Je colle une étiquette à chaque bout de câble.')
  ],
  es: [['Débit au bureau', '930 Mb/s'], ['Autres prises testées'], ['Prises repérées au coffret']],
  cr: [
    'Bureau limité à 94 Mb/s.',
    'Paire marron mal insérée dans la prise RJ45.',
    'Prise refaite en T568B, 8 fils sur 8.',
    'Rien à prévoir.'
  ],
  ret: 'Un débit collé à 94 ou 95 : le lien est tombé à 100 Mb/s, il manque une paire. On refait la prise avant de soupçonner le câble ou l’opérateur.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_orage',
  g: 'nrj',
  n: 2,
  t: 'Le lendemain de l’orage',
  s: 'Un parafoudre qui s’est sacrifié',
  cl: 'Mme Muller',
  h: 'Dimanche, 9 h 30',
  dec: 'pluie',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['Le tableau a été touché', 'Le parafoudre est en fin de vie', 'La box est grillée'],
  p: [
    0,
    arr('Dimanche, 9 h 30. L’orage de la nuit est tombé tout près de chez madame Muller.'),
    cli('Tout remarche, sauf qu’il y a un *voyant rouge* dans le tableau. C’est grave ?', 0, {
      b: ['eclair', 'Un voyant rouge']
    }),
    el('C’est plutôt une bonne nouvelle : quelqu’un s’est battu pour vous cette nuit.', {
      b: ['oui', 'Il vous a protégée']
    }),
    1,
    gp('Le voilà. Le *parafoudre* : fenêtre verte, il veille. Fenêtre rouge, *il ne protège plus*.', 'para', {
      a: { hs: 1, lab: 'fin de vie' }
    }),
    hyp('Il a envoyé la surtension vers la terre, et il y a laissé sa cartouche.', '.o.'),
    3,
    tab('Je vérifie que le reste a tenu. Différentiels au bouton test : *ils coupent tous les deux*.', [
      'ID1!',
      'ID1+',
      'ID2!',
      'ID2+'
    ]),
    gp('Et la terre, sans laquelle un parafoudre ne sert à rien : *35 ohms*.', 'terre', {
      a: { ouv: 1 },
      me: { t: 'T', a: 'a', v: '35', n: 'Prise de terre, barrette ouverte', at: '100 Ω au plus', ok: true }
    }),
    2,
    ...sec('Général', 1),
    4,
    gp('La cartouche se déboîte, une neuve prend sa place, *même référence*. La fenêtre est verte.', 'para', {
      a: { lab: 'cartouche neuve' }
    }),
    el(
      'Ses fils doivent rester *très courts*, moins de cinquante centimètres en tout, sinon la surtension passe quand même.',
      { b: ['outil', 'Fils courts'] }
    ),
    5,
    tab('Je remets tout en service, circuit par circuit.', ['gen-', 'gen+']),
    cli('Et la prochaine fois ?', 0, { b: ['quest', 'Et après ?'] }),
    el('Orage annoncé : vous débranchez la télé et la box. *Aucune protection n’arrête un coup direct.*', {
      b: ['prise', 'On débranche']
    }),
    ess('Dernier tour.', 3),
    cr('Photo de la cartouche pour l’assurance.')
  ],
  es: [['Parafoudre', 'vert'], ['Prise de terre', '35 Ω'], ['Différentiels testés']],
  cr: [
    'Voyant rouge au tableau après l’orage.',
    'Parafoudre en fin de vie.',
    'Cartouche remplacée, terre contrôlée.',
    'Regarder le voyant après chaque gros orage.'
  ],
  ret: 'Un parafoudre s’use à la place de tes appareils. Vert, il veille. Rouge, on change la cartouche. Sans bonne terre, il ne sert à rien.'
}));
