/** Interventions filmées : le disjoncteur saute (voir 59m_film_moteur.js) */

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr }) => ({
  id: 'f_surcharge',
  g: 'dis',
  n: 1,
  sim: 'surch',
  t: 'La cuisine coupe à midi',
  s: 'Reconnaître une surcharge et la mesurer',
  cl: 'Mme Lopez',
  h: 'Mercredi, 12 h 10',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:16', 'pl:32', 'll:20']
  ],
  tb0: ['cu!'],
  m: {
    cir: 'repiq',
    p: { Q: { In: 16 } },
    lab: { Q: 'C16 cuisine', P1: 'Radiateur', P2: 'Bouilloire', P3: 'Radiateur' },
    on: ['Q', 'P1=radiateur', 'P2=bouilloire']
  },
  hy: ['Un court-circuit', 'Trop d’appareils sur le même circuit', 'Un disjoncteur fatigué'],
  p: [
    0,
    arr('Mercredi, 12 h 10. Madame Lopez prépare le repas, et la cuisine s’éteint.'),
    cli('Ça ne coupe pas tout de suite. Ça marche une minute ou deux, puis *plus rien*.', 0, {
      b: ['temps', 'Au bout de 2 minutes']
    }),
    el('Coupure immédiate : court-circuit. Coupure *après un moment* : je pense surcharge.', {
      b: ['temps', 'Le délai parle']
    }),
    1,
    tab(
      'C’est bien le petit disjoncteur des prises de la cuisine qui est tombé. Le différentiel, lui, n’a pas bougé.',
      [],
      { sur: 'cu' }
    ),
    hyp(
      'Un disjoncteur a deux métiers : couper net les courts-circuits, et couper *lentement* les surcharges.',
      '...'
    ),
    cli('Midi, c’est la bouilloire, le petit radiateur… et un deuxième, il fait froid.', 1, {
      b: ['chaud', 'Bouilloire + 2 radiateurs']
    }),
    3,
    ban(
      'Je réarme et je mesure à la pince, sans rien démonter. Un radiateur et la bouilloire : on dépasse déjà *16 ampères*.',
      '',
      {
        me: { t: 'A', a: 'Q.L~P1.L', n: 'Courant total du circuit', at: '16 A au plus', ok: false }
      }
    ),
    ban(
      'Le deuxième radiateur démarre. Le courant grimpe encore : le compte à rebours du disjoncteur est lancé.',
      '',
      {
        acts: ['P3=radiateur'],
        me: { t: 'A', a: 'Q.L~P1.L', n: 'Courant total du circuit', at: '16 A au plus', ok: false }
      }
    ),
    ban('Et voilà : il coupe. Sa lame a chauffé et s’est tordue. *Il fait exactement son travail.*', '', {
      acts: ['*120']
    }),
    hyp('Ni panne, ni court-circuit. Le circuit est sain, on lui en demande trop.', 'xox'),
    4,
    cli('Vous me mettez un disjoncteur plus gros ?', 0, { b: ['quest', 'Un plus gros ?'] }),
    el(
      'Surtout pas. Les fils sont prévus pour celui-là. Plus gros, *c’est le câble qui chaufferait*, dans le mur.',
      { b: ['non', 'Jamais'] }
    ),
    ban(
      'Un radiateur part sur un autre circuit. Il reste la bouilloire et un radiateur, jamais les deux ensemble.',
      '',
      {
        acts: ['P1=rien', 'P3=rien', 'Q'],
        me: { t: 'A', a: 'Q.L~P1.L', n: 'Bouilloire seule', at: '16 A au plus', ok: true }
      }
    ),
    5,
    ess('Je vérifie que rien n’a souffert.', 3),
    cr('Je propose un circuit de plus pour la cuisine, devis à l’appui.')
  ],
  es: [
    ['Bornes serrées, pas de trace de chauffe'],
    ['Bouilloire seule, ça tient'],
    ['Radiateur sur un autre circuit']
  ],
  cr: [
    'Disjoncteur cuisine qui coupe après 1 à 2 minutes.',
    'Surcharge : bouilloire et deux radiateurs ensemble.',
    'Appareils répartis, circuit contrôlé.',
    'Ne pas augmenter le calibre. Circuit supplémentaire proposé.'
  ],
  ret: 'Immédiat : court-circuit. Au bout d’un moment : surcharge. On ne change jamais le calibre sans regarder la section des fils.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_perce',
  g: 'dis',
  n: 2,
  sim: 'cc_cable',
  t: 'Le trou de perceuse',
  s: 'Court-circuit dans le câble, à l’ohmmètre',
  cl: 'M. Moreau',
  h: 'Samedi, 15 h',
  tb: [
    ['ID1:AC', 'ec:16', 'ch:20', 'vo:16'],
    ['ID2:A', 'cu:20', 'pr:20:Prises chambre', 'll:20']
  ],
  tb0: ['pr!'],
  hy: ['Un appareil en court-circuit', 'Une surcharge', 'Le câble abîmé'],
  p: [
    0,
    arr('Samedi, 15 h. Monsieur Moreau pose une étagère dans la chambre.'),
    cli('J’ai percé, ça a fait *PAF*, une étincelle, et la chambre s’est éteinte.', 0, {
      b: ['coup', 'PAF !']
    }),
    el('Vous n’avez rien touché de métallique ? Bon. Laissez la perceuse débranchée, j’arrive.', {
      b: ['quest', 'Vous allez bien ?']
    }),
    1,
    tab('Le disjoncteur de la chambre est tombé. J’essaie une fois, une seule : il claque *immédiatement*.', [
      'pr+',
      'pr!'
    ]),
    hyp(
      'Claquement immédiat : c’est un court-circuit. Je n’insiste pas : *chaque essai abîme un peu plus*.',
      '.x.'
    ),
    2,
    ...sec('C20 prises chambre', 0),
    3,
    gp(
      'Tout est débranché dans la chambre. Ohmmètre entre phase et neutre : *0,3 ohm*. Avec rien de branché, je devrais lire l’infini.',
      'cable',
      {
        a: { t: 'bon' },
        me: { t: 'R', a: 'L', b: 'N', v: '0,3', n: 'Phase vers neutre, rien de branché', at: 'OL', ok: false }
      }
    ),
    hyp('Aucun appareil, et pourtant les deux fils se touchent : c’est *le câble*.', 'xxo'),
    gp(
      'Le trou est pile au-dessus de l’interrupteur, sur le trajet vertical de la gaine. Le foret a écrasé phase et neutre ensemble.',
      'cable',
      { a: { t: 'perce', lab: 'le foret relie phase et neutre' } }
    ),
    4,
    gp(
      'Le câble est en gaine : je retire l’ancien *en tirant le neuf derrière lui*. Pas de saignée, pas de boîte. Voilà à quoi sert une gaine.',
      'cable',
      { a: { t: 'bon', lab: 'conducteurs neufs' } }
    ),
    5,
    gp('Ohmmètre entre phase et neutre : *infini*. Puis isolement vers la terre : bon aussi.', 'cable', {
      a: { t: 'bon' },
      me: { t: 'R', a: 'L', b: 'N', v: 'OL', n: 'Phase vers neutre, rien de branché', at: 'OL', ok: true }
    }),
    tab('Je remets le circuit en service. Le disjoncteur tient.', ['pr+']),
    ess('Toutes les prises de la chambre sont essayées.', 4),
    cr('Le trou est rebouché, l’étagère ira dix centimètres plus loin.')
  ],
  es: [
    ['Phase et neutre', 'OL'],
    ['Isolement vers la terre', '300 MΩ'],
    ['Terre continue', '0,5 Ω'],
    ['Tension sur chaque prise', '231 V']
  ],
  cr: [
    'Disjoncteur chambre qui claque aussitôt réarmé.',
    'Câble percé : phase et neutre en contact, 0,3 Ω.',
    'Conducteurs remplacés dans la gaine.',
    'Détecteur de câbles avant de percer.'
  ],
  ret: 'Tout débranché, l’ohmmètre entre phase et neutre doit lire l’infini. Presque zéro : le court-circuit est dans le câble.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr }) => ({
  id: 'f_chevet',
  g: 'dis',
  n: 1,
  sim: 'cc_app',
  t: 'La lampe qui claque',
  s: 'Séparer l’appareil du circuit',
  cl: 'Mme Haddad',
  h: 'Dimanche, 20 h 30',
  dec: 'nuit',
  tb: [
    ['ID1:AC', 'ec:16', 'ch:20', 'vo:16'],
    ['ID2:A', 'cu:20', 'pr:20:Prises chambre', 'll:20']
  ],
  tb0: ['pr!'],
  hy: ['La lampe de chevet', 'Le câble dans le mur', 'Le disjoncteur'],
  p: [
    0,
    arr('Dimanche soir, 20 h 30. Madame Haddad n’a plus de prises dans la chambre.'),
    cli('J’ai branché la lampe de chevet et *clac*. Depuis, le disjoncteur ne remonte plus.', 0, {
      b: ['lampe', 'En branchant la lampe']
    }),
    el('Elle est encore branchée ? Alors on commence par là : *tout débrancher*.', {
      b: ['prise', 'On débranche tout']
    }),
    1,
    tab('Chambre vide : je réarme, *ça tient*. Le câble et le disjoncteur sont innocents.', ['pr+']),
    hyp('En un seul geste, j’ai éliminé deux suspects sur trois. Reste à trouver quel appareil.', '.xx'),
    gp(
      'Avant de rebrancher quoi que ce soit, *je regarde*. Le cordon de la lampe a été écrasé par le pied du lit, il est noirci.',
      'app',
      { a: { q: 'multi', lab: 'cordon écrasé et noirci', tx: 200, ty: 290 } }
    ),
    3,
    gp(
      'Preuve à l’ohmmètre, sur la fiche débranchée : *0,2 ohm* entre les deux broches. Une lampe normale donnerait plusieurs centaines d’ohms.',
      'app',
      {
        a: { q: 'multi', fi: 1 },
        me: {
          t: 'R',
          a: 'p',
          b: 'n',
          v: '0,2',
          n: 'Entre les deux broches',
          at: 'des centaines d’Ω',
          ok: false
        }
      }
    ),
    hyp('Les deux fils du cordon se touchent. Le disjoncteur a coupé avant le feu.', 'oxx'),
    4,
    cli('Un bout de ruban adhésif, ça suffit, non ?', 0, { b: ['quest', 'Du ruban ?'] }),
    el('Non. On remplace *le cordon entier*, ou la lampe. Un cordon ne se répare pas au ruban.', {
      b: ['non', 'Pas de ruban']
    }),
    5,
    gp('Je rebranche les autres appareils un par un. Le réveil, le chargeur : *tout tient*.', 'app', {
      a: { q: 'ordi', br: 1 }
    }),
    ess('Je contrôle aussi la prise : un claquement peut l’avoir marquée.', 3),
    cr('La lampe part avec une étiquette : hors service.')
  ],
  es: [['Contacts de la prise propres'], ['Tension', '232 V'], ['Autres appareils rebranchés']],
  cr: [
    'Disjoncteur chambre impossible à réarmer.',
    'Cordon de lampe écrasé : court-circuit de 0,2 Ω.',
    'Lampe retirée du service, prise contrôlée.',
    'Ne pas coincer un cordon sous un meuble.'
  ],
  ret: 'Débrancher tout, puis réarmer. Ça tient : c’est un appareil. Ça claque encore : c’est le câble. La méthode tient en une phrase.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_rongeurs',
  g: 'dis',
  n: 2,
  t: 'Du bruit dans les combles',
  s: 'Un câble grignoté, trouvé en coupant en deux',
  cl: 'M. Blanchard',
  h: 'Mardi, 14 h',
  dec: 'neige',
  tb: [
    ['ID1:AC', 'ec:16', 'ec:16:Éclairage étage', 'pr:20:Prises salon'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  tb0: ['ec2!'],
  hy: ['Une lampe en court-circuit', 'Un câble rongé dans les combles', 'Une boîte humide'],
  p: [
    0,
    arr('Mardi, 14 h. Il neige, et l’étage de monsieur Blanchard est dans le noir.'),
    cli('Ça a clignoté deux jours, puis ça a sauté. Et la nuit, on entend *gratter* là-haut.', 0, {
      b: ['son', 'Ça gratte']
    }),
    1,
    tab(
      'L’éclairage de l’étage est tombé. Interrupteurs coupés, il ne remonte toujours pas : le défaut est *avant les lampes*.',
      ['ec2+', 'ec2!']
    ),
    hyp('Interrupteurs ouverts, les lampes sont hors jeu. Reste ce qui court dans les combles.', 'x..'),
    2,
    ...sec('C16 éclairage étage', 2),
    3,
    gp(
      'Pas question de démonter trente mètres de câble. J’ouvre la boîte *du milieu* et je sépare les deux moitiés.',
      'boite',
      { a: { lab: 'on coupe le problème en deux' } }
    ),
    gp(
      'Côté tableau : infini, il est bon. Côté chambres : *1,2 ohm* entre phase et neutre. Le défaut est dans cette moitié.',
      'cable',
      {
        a: { t: 'bon' },
        me: { t: 'R', a: 'L', b: 'N', v: '1,2', n: 'Moitié côté chambres', at: 'OL', ok: false }
      }
    ),
    gp(
      'Lampe frontale, je suis ce tronçon. Sous l’isolant, le câble est *rongé jusqu’au cuivre*. Il y a des crottes tout autour.',
      'cable',
      { a: { t: 'ronge', lab: 'isolant rongé, cuivre à nu' } }
    ),
    hyp(
      'Voilà le grattement. Un cuivre nu sous de la laine de verre, c’est un départ de feu en attente.',
      'xox'
    ),
    4,
    gp(
      'Je remplace tout le tronçon, *sous gaine*, fixé en hauteur. Je n’utilise pas l’ancien câble à côté : il a pu être mordu ailleurs.',
      'cable',
      { a: { t: 'bon', lab: 'tronçon neuf, sous gaine' } }
    ),
    5,
    gp('Isolement de la ligne complète : *150 mégohms*.', 'cable', {
      a: { t: 'bon' },
      me: {
        t: 'M',
        a: 'L',
        b: 'T',
        v: '150',
        n: 'Ligne complète vers la terre',
        at: 'plus de 0,5 MΩ',
        ok: true
      }
    }),
    tab('Le circuit remonte et il tient, toutes lampes allumées.', ['ec2+']),
    ess('Je regarde aussi les autres câbles des combles.', 4),
    cr('Et je conseille d’appeler quelqu’un pour les rongeurs, sinon je reviens dans six mois.')
  ],
  es: [
    ['Isolement de la ligne', '150 MΩ'],
    ['Toutes les lampes essayées'],
    ['Autres câbles inspectés'],
    ['Boîte refermée']
  ],
  cr: [
    'Éclairage de l’étage en court-circuit.',
    'Câble rongé dans les combles, cuivre à nu.',
    'Tronçon remplacé sous gaine, 150 MΩ.',
    'Traiter les rongeurs, inspecter les combles chaque année.'
  ],
  ret: 'Sur une longue ligne, on ouvre au milieu et on mesure chaque moitié. En trois ou quatre coupes, le défaut est trouvé, sans tout démonter.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_djfaible',
  g: 'dis',
  n: 3,
  sim: 'disj_faible',
  t: 'Le disjoncteur trop sensible',
  s: 'Quand c’est la protection qui est en panne',
  cl: 'M. Traoré',
  h: 'Jeudi, 10 h 30',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:16:Prises bureau', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  tb0: ['pr!'],
  hy: ['Une surcharge', 'Un court-circuit qui va et vient', 'Le disjoncteur est usé'],
  p: [
    0,
    arr('Jeudi, 10 h 30. Le bureau de monsieur Traoré s’éteint plusieurs fois par jour.'),
    cli(
      'J’ai juste un ordinateur et un petit chauffage. Ça a tenu *vingt ans*, et là, plus rien ne tient.',
      0,
      { b: ['temps', 'Ça tenait avant'] }
    ),
    1,
    tab('Le disjoncteur 16 ampères du bureau est tombé. Son levier est mou, il a l’âge de la maison.', [], {
      sur: 'pr',
      pres: 1
    }),
    hyp('Trois causes possibles. Un ampèremètre va les départager.', '...'),
    3,
    tab('Pince sur la phase, tout en marche : *9,1 ampères*. Très loin des 16.', ['pr+'], {
      pres: 1,
      sur: 'pr',
      me: { t: 'A', a: 'pr.b', v: '9,1', n: 'Courant du circuit', at: '16 A au plus', ok: true }
    }),
    gp(
      'Et pourtant il coupe, au bout de dix minutes. Un disjoncteur 16 ampères doit tenir *18 ampères* sans jamais déclencher.',
      'jauge',
      {
        a: {
          min: 0,
          max: 24,
          v: 9.1,
          t: 'Courant du circuit',
          n: '9,1 A',
          li: [
            [16, 'calibre'],
            [18, 'doit tenir']
          ],
          ok: 1
        }
      }
    ),
    2,
    ...sec('Général', 1),
    3,
    gp(
      'Isolement du circuit : *220 mégohms*. Ohmmètre entre phase et neutre : infini. Le câble n’a rien.',
      'cable',
      {
        a: { t: 'bon' },
        me: {
          t: 'M',
          a: 'L',
          b: 'T',
          v: '220',
          n: 'Conducteurs vers la terre',
          at: 'plus de 0,5 MΩ',
          ok: true
        }
      }
    ),
    hyp('Pas de surcharge, pas de défaut. Il ne reste que *lui*.', 'xxo'),
    4,
    gp(
      'Je le remplace *à l’identique* : 16 ampères, courbe C. Je vérifie la section avant : 2,5 millimètres carrés, c’est bon. Et je serre au couple indiqué.',
      'disj',
      { a: { c: 'C16', s: '2,5 mm²', lab: 'même calibre, même courbe' } }
    ),
    5,
    tab('Remise en service. Une heure de chauffage, d’ordinateur et d’imprimante : *il ne bouge pas*.', [
      'pr+'
    ]),
    ess('Dernier tour.', 4),
    cr('Je préviens monsieur Traoré : les autres ont le même âge.')
  ],
  es: [
    ['Courant mesuré', '9,1 A'],
    ['Isolement', '220 MΩ'],
    ['Une heure sans coupure'],
    ['Bornes voisines resserrées']
  ],
  cr: [
    'Coupures du bureau à 9 A sur un 16 A.',
    'Disjoncteur usé : il coupe sous son calibre.',
    'Remplacé à l’identique, C16.',
    'Tableau d’origine : prévoir sa rénovation.'
  ],
  ret: 'Avant d’accuser une protection, on mesure : courant bien en dessous du calibre et câble sain. Là seulement, on la remplace, à l’identique.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_trente2',
  g: 'dis',
  n: 2,
  t: 'L’odeur de chaud',
  s: 'Un disjoncteur trop gros pour son fil',
  cl: 'Mme Klein',
  h: 'Vendredi, 9 h 45',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:32:Prises atelier', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['Une prise mal serrée', 'Le câble trop fin pour son disjoncteur', 'Un appareil défectueux'],
  p: [
    0,
    arr('Vendredi, 9 h 45. Chez madame Klein, rien n’a sauté. C’est justement le souci.'),
    cli('Ça sent le chaud près du mur de l’atelier quand mon mari utilise ses machines.', 0, {
      b: ['chaud', 'Ça sent le chaud']
    }),
    el('Et avant, ça sautait ?', { b: ['quest', 'Avant ?'] }),
    cli('Tout le temps ! Un ami a mis *un disjoncteur plus gros*. Depuis, plus de coupure.', 1, {
      b: ['oui', 'Un plus gros']
    }),
    1,
    tab(
      'Prises de l’atelier : *32 ampères*. Je coupe tout de suite, avant même de comprendre le reste.',
      ['pr-'],
      { pres: 1 }
    ),
    hyp('Le calibre me saute aux yeux. Il faut maintenant voir le fil.', '...'),
    2,
    ...sec('C32 prises atelier', 0),
    3,
    gp(
      'Le fil est du *2,5 millimètres carrés*. La norme lui donne 20 ampères au maximum. À 32, il peut chauffer des heures sans que rien ne coupe.',
      'disj',
      { a: { c: 'C32', s: '2,5 mm²', brule: 1 } }
    ),
    gp(
      'Dans la cloison, là où trois gaines se touchent, *l’isolant a cuit*. Il casse sous les doigts.',
      'cable',
      { a: { t: 'chaud', lab: 'isolant cuit' } }
    ),
    hyp(
      'Le disjoncteur ne protège pas les appareils : *il protège le câble*. Ici, il ne protégeait plus rien.',
      'xox'
    ),
    4,
    gp(
      'Je remplace les conducteurs abîmés et je remets un *20 ampères*. Pour la grosse machine, je tire un circuit à elle, avec la bonne section.',
      'disj',
      { a: { c: 'C20', s: '2,5 mm²', lab: 'le bon couple' } }
    ),
    5,
    gp('Isolement de la ligne neuve : *400 mégohms*.', 'cable', {
      a: { t: 'bon' },
      me: { t: 'M', a: 'L', b: 'T', v: '400', n: 'Ligne neuve vers la terre', at: 'plus de 0,5 MΩ', ok: true }
    }),
    ess('J’essaie avec les machines en route.', 4),
    cr('Je note en gros : ne jamais changer un calibre sans vérifier la section.')
  ],
  es: [
    ['Isolement', '400 MΩ'],
    ['Calibre adapté à la section'],
    ['Machine sur son circuit'],
    ['Pas d’échauffement après 1 h']
  ],
  cr: [
    'Odeur de chaud dans le mur de l’atelier.',
    'Disjoncteur 32 A sur du 2,5 mm² : câble surchauffé.',
    'Conducteurs remplacés, C20, circuit dédié machine.',
    'Un disjoncteur se choisit selon le fil, pas selon l’envie.'
  ],
  ret: '1,5 mm² : 16 A. 2,5 mm² : 20 A. 6 mm² : 32 A. Un disjoncteur trop gros laisse le câble chauffer dans le mur, sans jamais couper.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr }) => ({
  id: 'f_linky',
  g: 'dis',
  n: 1,
  sim: 'linky',
  t: 'Le compteur coupe tout, le soir',
  s: 'Dépassement de la puissance souscrite',
  cl: 'M. Rossi',
  h: 'Lundi, 19 h 30',
  dec: 'nuit',
  noir: 1,
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ch:20'],
    ['ID2:A', 'fo:20', 'pl:32', 'll:20']
  ],
  hy: ['Un disjoncteur en défaut', 'Trop de puissance demandée au compteur', 'Une panne du réseau'],
  p: [
    0,
    arr('Lundi, 19 h 30. Plus rien chez monsieur Rossi. Chez les voisins, tout est allumé.'),
    cli('Le four, la plaque, le lave-linge, et d’un coup : *noir total*.', 0, { b: ['noir', 'Noir total'] }),
    1,
    tab(
      'Rien n’est tombé au tableau. Tous les leviers sont en haut, *le général aussi*. Je regarde le compteur.',
      [],
      { sur: 'cpt', cpt: 'DÉPASS.' }
    ),
    gp(
      'Il l’écrit noir sur blanc : *dépassement de puissance*. C’est lui qui a coupé, pas l’installation.',
      'linky',
      { a: { l1: 'DEPASSEMENT', l2: 'PUISSANCE' } }
    ),
    hyp('Voisins allumés, leviers en haut, message au compteur : je n’ai même pas ouvert la caisse.', 'xox'),
    3,
    gp(
      'Je fais l’addition : four, 2 500 watts. Plaque, 3 000. Lave-linge, 2 000. Total *7 500*, pour un contrat de 6 000.',
      'jauge',
      {
        a: { min: 0, max: 9, v: 7.5, t: 'Puissance demandée', n: '7,5 kW', li: [[6, 'contrat 6 kVA']] }
      }
    ),
    4,
    gp(
      'J’arrête deux appareils, puis *appui long sur la touche plus* du compteur. La maison se rallume.',
      'linky',
      { a: { l1: 'CONTACT FERMÉ', l2: '1 850 VA' } }
    ),
    cli('Et demain, ça recommence ?', 0, { b: ['quest', 'Et demain ?'] }),
    el(
      'Trois solutions : décaler le linge la nuit, poser un *délesteur*, ou passer à 9 kVA. On regarde la moins chère d’abord.',
      { b: ['oui', 'Trois solutions'] }
    ),
    5,
    gp('Avec le four et la plaque seulement, on reste sous la limite.', 'jauge', {
      a: { min: 0, max: 9, v: 5.5, t: 'Puissance demandée', n: '5,5 kW', li: [[6, 'contrat 6 kVA']], ok: 1 }
    }),
    ess('Je vérifie que rien d’autre ne se cache derrière.', 3),
    cr('Je laisse le calcul écrit : monsieur Rossi pourra décider.')
  ],
  es: [
    ['Aucun disjoncteur tombé'],
    ['Four et plaque ensemble, ça tient'],
    ['Puissance maxi relue au compteur', '7,5 kVA']
  ],
  cr: [
    'Coupure générale le soir, voisins alimentés.',
    'Dépassement de la puissance souscrite, 6 kVA.',
    'Compteur réarmé, usages répartis.',
    'Délesteur, ou contrat 9 kVA si le réglage du général suit.'
  ],
  ret: 'Tout est noir mais aucun levier n’est tombé ? On lit l’écran du compteur avant de démonter quoi que ce soit.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_plaqueneuve',
  g: 'dis',
  n: 2,
  t: 'La plaque neuve ne tient pas',
  s: 'Un gros appareil sur un circuit de prises',
  cl: 'Mme Aubert',
  h: 'Samedi, 17 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:AC', 'cu:20', 'fo:20', 'll:20']
  ],
  tb0: ['cu!'],
  hy: ['La plaque est défectueuse', 'Le circuit est trop petit pour elle', 'Le disjoncteur est usé'],
  p: [
    0,
    arr('Samedi, 17 h. Madame Aubert reçoit ce soir, avec une plaque à induction toute neuve.'),
    cli('Deux feux, ça va. Au troisième, *la cuisine s’éteint*.', 0, { b: ['chaud', 'Au troisième feu'] }),
    el('Elle est branchée où ?', { b: ['prise', 'Branchée où ?'] }),
    cli('Sur la prise, derrière. Le vendeur a mis une fiche.', 1, { b: ['prise', 'Sur une prise'] }),
    1,
    gp('Je commence par lire la plaque signalétique : *7 200 watts*.', 'plaque', {
      a: {
        t: 'TABLE INDUCTION',
        l: [
          ['Tension', '230 V ~'],
          ['Puissance', '7 200 W', 1],
          ['Classe', 'I (avec terre)']
        ],
        lab: '7 200 ÷ 230 = 31 A'
      }
    }),
    hyp(
      '31 ampères, sur une prise prévue pour 16. La plaque n’a rien, c’est son circuit qui n’existe pas.',
      'xox'
    ),
    3,
    tab(
      'Pas de circuit « cuisson » au tableau. La plaque est sur les prises de la cuisine, 20 ampères, *avec un différentiel type AC*.',
      [],
      { sur: 'cu' }
    ),
    2,
    ...sec('Général', 2),
    4,
    gp(
      'Il lui faut *son* circuit : trois conducteurs de 6 millimètres carrés, du tableau à une sortie de câble derrière le meuble.',
      'disj',
      { a: { c: 'C32', s: '6 mm²', gros: 17, lab: 'circuit spécialisé' } }
    ),
    gp(
      'Pas de fiche : la plaque se raccorde sur *le bornier de la sortie de câble*, chaque fil bien serré.',
      'bornier',
      {
        a: {
          t: 'Sortie de câble 32 A',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['PE', 'T']
          ]
        }
      }
    ),
    tab(
      'Au tableau, le disjoncteur 32 ampères va sous un différentiel *type A* : l’électronique de la plaque l’exige.',
      ['cu+']
    ),
    5,
    gp(
      'Les quatre feux à fond. À la pince : *30,4 ampères*. Le disjoncteur tient, les bornes restent froides.',
      'bornier',
      {
        a: {
          t: 'Sortie de câble 32 A',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['PE', 'T']
          ]
        },
        me: { t: 'A', a: 'L', v: '30,4', n: 'Les quatre feux à fond', at: '32 A au plus', ok: true }
      }
    ),
    ess('Dernier tour. Le repas peut commencer.', 4),
    cr('La prise d’origine sert de nouveau au grille-pain.')
  ],
  es: [
    ['Isolement du circuit neuf', '> 500 MΩ'],
    ['Terre de la plaque', '0,3 Ω'],
    ['Quatre feux ensemble', '30,4 A'],
    ['Différentiel type A testé']
  ],
  cr: [
    'Cuisine qui coupe au troisième feu.',
    'Plaque de 7,2 kW sur un circuit de prises 20 A.',
    'Circuit dédié 32 A en 6 mm², différentiel type A.',
    'Gros appareil de cuisson : toujours son propre circuit.'
  ],
  ret: 'La plaque signalétique d’abord. Puissance divisée par 230, et tu sais quel circuit il faut. Une plaque : 32 A, 6 mm², type A.'
}));
