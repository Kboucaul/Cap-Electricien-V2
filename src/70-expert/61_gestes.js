/**
 * Gestes du métier
 *
 * Modes opératoires pas à pas : outils, étapes, pièges, autocontrôle. Chaque geste a son petit entraînement
 * (remettre les étapes dans l'ordre + une question) et une case dans le passeport de compétences.
 * co : compétence du référentiel du CAP (CO1 à CO9).
 */

const CO_N = {
  CO1: 'Analyser l’opération et son contexte',
  CO2: 'Organiser l’opération',
  CO3: 'Réaliser l’installation',
  CO4: 'Contrôler les grandeurs',
  CO5: 'Valider le fonctionnement',
  CO6: 'Remplacer un matériel',
  CO7: 'Exploiter les outils numériques',
  CO8: 'Communiquer entre professionnels',
  CO9: 'Communiquer avec le client'
};
const GST = [
  {
    id: 'denud',
    n: 'Dégainer et dénuder',
    f: 'Raccorder',
    co: 'CO3',
    o: 'Couteau à dégainer ou dégaine-câble, pince à dénuder réglée',
    e: [
      'Mesurer la longueur utile dans la boîte (15 à 20 cm)',
      'Inciser légèrement la gaine extérieure, sans toucher les conducteurs',
      'Retirer la gaine et couper le bourrage',
      'Contrôler l’isolant de chaque conducteur',
      'Dénuder à la longueur gravée sur l’appareillage',
      'Vérifier que le cuivre n’est ni entaillé ni apparent hors de la borne'
    ],
    p: [
      'Un cuivre entaillé casse et chauffe : on recoupe et on recommence.',
      'Trop long : cuivre accessible. Trop court : la borne serre l’isolant.'
    ],
    q: [
      'Le cuivre est entaillé par la pince. Que fais-tu ?',
      [
        'Je recoupe et je dénude à nouveau',
        'Je le replie en deux dans la borne',
        'J’enroule du ruban sur l’entaille',
        'Je le serre davantage pour compenser'
      ],
      'La section est réduite à cet endroit : point chaud et risque de casse.'
    ]
  },
  {
    id: 'embout',
    n: 'Sertir un embout sur du fil souple',
    f: 'Raccorder',
    co: 'CO3',
    o: 'Pince à dénuder, embouts à la bonne section, pince à sertir',
    e: [
      'Choisir l’embout de la section du conducteur',
      'Dénuder à la longueur du tube métallique',
      'Enfiler tous les brins sans en laisser dehors',
      'Sertir avec la pince adaptée',
      'Tirer sur le conducteur pour contrôler la tenue'
    ],
    p: [
      'Un brin oublié peut toucher la borne voisine.',
      'On n’étame pas un fil avant de le mettre sous une vis : l’étain s’écrase et la borne se desserre.'
    ],
    q: [
      'Pourquoi ne pas étamer un fil souple avant une borne à vis ?',
      [
        'L’étain flue avec le temps et la borne se desserre',
        'L’étain est un isolant et coupe le contact',
        'L’étain rend le cuivre cassant à basse température',
        'L’étain attaque le laiton de la borne'
      ],
      'La pression diminue, la résistance de contact monte et la borne chauffe.'
    ]
  },
  {
    id: 'borne',
    n: 'Raccorder une borne à vis ou à ressort',
    f: 'Raccorder',
    co: 'CO3',
    o: 'Tournevis adapté, tournevis dynamométrique si le couple est indiqué',
    e: [
      'Vérifier l’absence de tension',
      'Contrôler le nombre et la section des conducteurs admis par la borne',
      'Introduire le conducteur à fond',
      'Serrer au couple indiqué par le fabricant',
      'Tirer sur chaque conducteur',
      'Ranger les conducteurs sans contrainte'
    ],
    p: [
      'Trop serré, on écrase le fil ; pas assez, la borne chauffe.',
      'Pas de souple dans une borne automatique prévue seulement pour du rigide.'
    ],
    q: [
      'Où trouves-tu le couple de serrage d’une borne ?',
      [
        'Sur l’appareil ou dans sa notice',
        'Dans la NF C 15-100, par calibre',
        'Sur le tournevis, selon sa taille',
        'Dans le code du travail'
      ],
      'En modulaire, il est souvent de l’ordre de 2 N·m, mais seule la notice fait foi.'
    ]
  },
  {
    id: 'prise',
    n: 'Poser une prise 2P+T',
    f: 'Appareillage',
    co: 'CO3',
    o: 'Niveau, scie cloche 67 ou 68 mm, boîte, tournevis, contrôleur',
    e: [
      'Tracer l’axe à la hauteur du plan',
      'Percer après avoir vérifié qu’aucun réseau ne passe',
      'Poser et fixer la boîte',
      'Amener la gaine jusque dans la boîte',
      'Raccorder phase, neutre et terre',
      'Fixer le mécanisme de niveau et poser la plaque',
      'Contrôler la continuité de la terre, puis la tension'
    ],
    p: [
      'Le conducteur de terre se laisse un peu plus long : il s’arrache en dernier.',
      'Jamais de prise 2P+T sans terre raccordée.'
    ],
    q: [
      'Pourquoi laisser le fil de terre un peu plus long que les autres ?',
      [
        'En cas d’arrachement, il lâche en dernier',
        'Sa résistance diminue avec sa longueur',
        'Il doit faire une boucle contre la foudre',
        'Sa section est plus faible que la phase'
      ],
      'La protection reste assurée le plus longtemps possible.'
    ]
  },
  {
    id: 'dcl',
    n: 'Équiper un point lumineux (DCL)',
    f: 'Appareillage',
    co: 'CO3',
    o: 'Boîte DCL, socle, fiche, perceuse, tournevis',
    e: [
      'Fixer solidement la boîte au support',
      'Passer phase commandée, neutre et terre',
      'Raccorder le socle DCL',
      'Fixer le socle dans la boîte',
      'Raccorder la fiche au luminaire',
      'Accrocher le luminaire au piton, puis brancher la fiche'
    ],
    p: [
      'Le luminaire est porté par le piton, jamais par les fils.',
      'Le conducteur de terre est amené même si la lampe est de classe II.'
    ],
    q: [
      'Le client pose une suspension de classe II. Amènes-tu la terre au point lumineux ?',
      ['Oui, toujours', 'Non, inutile', 'Seulement en cuisine', 'Seulement si elle est métallique'],
      'Le prochain luminaire sera peut-être de classe I.'
    ]
  },
  {
    id: 'irl',
    n: 'Poser du tube IRL',
    f: 'Cheminement',
    co: 'CO3',
    o: 'Cordeau, niveau, scie à onglet ou coupe-tube, ébavureur, ressort à cintrer',
    e: [
      'Tracer l’axe au cordeau ou au laser',
      'Poser les attaches à intervalles réguliers',
      'Mesurer et couper le tube d’équerre',
      'Ébavurer l’intérieur et l’extérieur',
      'Cintrer au ressort ou poser les accessoires',
      'Emboîter et clipser les tubes',
      'Tirer les conducteurs'
    ],
    p: [
      'Une bavure blesse l’isolant pendant le tirage.',
      'Attaches trop espacées : le tube se déforme (repère : environ 60 cm).'
    ],
    q: [
      'À quoi sert l’ébavurage du tube ?',
      [
        'À ne pas blesser l’isolant des conducteurs',
        'À améliorer l’étanchéité des manchons',
        'À faciliter le collage des accessoires',
        'À augmenter la section utile du tube'
      ],
      'L’arête d’une coupe est tranchante, surtout sous l’effort du tirage.'
    ]
  },
  {
    id: 'goul',
    n: 'Poser goulottes et moulures',
    f: 'Cheminement',
    co: 'CO3',
    o: 'Mètre, niveau, scie et boîte à onglets, perceuse, chevilles',
    e: [
      'Relever les cotes et tracer',
      'Couper le socle, à 45° aux angles sans accessoire',
      'Fixer le socle de niveau',
      'Répartir courants forts et faibles par compartiment',
      'Poser les conducteurs sans croisement inutile',
      'Clipser le couvercle et les accessoires de finition'
    ],
    p: [
      'Chevilles adaptées au support : le poids des câbles compte.',
      'Des conducteurs H07V sans gaine n’y sont admis que si le couvercle ne s’ouvre pas sans outil.'
    ],
    q: [
      'Tu coupes une moulure pour un angle de 90° sans accessoire. Chaque morceau est coupé à :',
      ['45°', '90°', '30°', '60°'],
      'Deux coupes à 45° forment l’angle droit.'
    ]
  },
  {
    id: 'aig',
    n: 'Tirer des conducteurs dans une gaine',
    f: 'Cheminement',
    co: 'CO3',
    o: 'Aiguille ou tire-fil, lubrifiant de tirage, adhésif',
    e: [
      'Contrôler que la gaine n’est pas écrasée',
      'Vérifier la règle du tiers',
      'Attacher les conducteurs en décalé sur le tire-fil',
      'Tirer à deux : un pousse et guide, l’autre tire',
      'Laisser la longueur utile à chaque bout',
      'Repérer les conducteurs aussitôt',
      'Contrôler la continuité et l’isolement'
    ],
    p: [
      'Pas d’huile ni de graisse : elles attaquent l’isolant.',
      'Une gaine avec trop de coudes serrés se tire mal : on prévoit une boîte.'
    ],
    q: [
      'Quel produit facilite le tirage sans abîmer l’isolant ?',
      [
        'Un lubrifiant prévu pour câbles',
        'De l’huile de vidange',
        'De la graisse de roulement',
        'De la colle'
      ],
      'Les graisses et huiles minérales dégradent le PVC.'
    ]
  },
  {
    id: 'tab',
    n: 'Câbler un tableau de logement',
    f: 'Tableau',
    co: 'CO3',
    o: 'Tournevis isolé, peignes, embouts, repères, schéma unifilaire',
    e: [
      'Implanter les modules selon le schéma',
      'Poser les peignes et leurs embouts isolants',
      'Alimenter les différentiels depuis l’appareil général',
      'Raccorder les terres sur leur bornier, une par une',
      'Raccorder chaque circuit : neutre et phase sur le même disjoncteur',
      'Repérer tous les circuits',
      'Poser les obturateurs et le capot',
      'Contrôler les serrages puis les mesures'
    ],
    p: [
      'Un neutre sur le mauvais différentiel les fait déclencher tous les deux.',
      'Une dent de peigne coupée doit être isolée.'
    ],
    q: [
      'Le neutre du circuit Q3 est sous le différentiel 2, sa phase sous le 1. Que va-t-il se passer ?',
      [
        'Déclenchement dès que le circuit consomme',
        'Fonctionnement normal, sans aucun symptôme',
        'Déclenchement du disjoncteur Q3 en surcharge',
        'Tension de 400 V sur le circuit Q3'
      ],
      'Chaque différentiel voit un courant qui part et ne revient pas.'
    ]
  },
  {
    id: 'terre',
    n: 'Réaliser une prise de terre par piquet',
    f: 'Tableau',
    co: 'CO3',
    o: 'Piquet, masse ou perforateur, regard, câble de cuivre, telluromètre',
    e: [
      'Vérifier les réseaux enterrés avant de planter',
      'Enfoncer le piquet verticalement, sur toute sa longueur',
      'Raccorder le conducteur de terre avec un collier adapté',
      'Protéger la connexion dans un regard visitable',
      'Amener le conducteur à la barrette de mesure',
      'Mesurer la résistance barrette ouverte, installation hors tension',
      'Refermer la barrette et noter la valeur'
    ],
    p: [
      'On oublie parfois de refermer la barrette : toute l’installation perd sa terre.',
      'Valeur trop haute : piquets supplémentaires, écartés, ou plus profonds.'
    ],
    q: [
      'Après la mesure, quel oubli est le plus dangereux ?',
      [
        'Ne pas refermer la barrette de terre',
        'Ne pas nettoyer le piquet',
        'Ne pas peindre le regard',
        'Ne pas recompter les colliers'
      ],
      'Barrette ouverte = plus aucune masse reliée à la terre.'
    ]
  },
  {
    id: 'rj',
    n: 'Raccorder une prise RJ45',
    f: 'Courants faibles',
    co: 'CO3',
    o: 'Dénudeur de câble réseau, connecteur, testeur',
    e: [
      'Dégainer sur environ 4 cm sans blesser les paires',
      'Retourner l’écran et le fil de masse si le câble est blindé',
      'Placer chaque fil selon le code couleur choisi',
      'Garder les paires torsadées au plus près des contacts',
      'Refermer le connecteur et couper l’excédent',
      'Repérer et tester le lien'
    ],
    p: ['Même code (A ou B) aux deux bouts.', 'Détorsader trop long fait chuter le débit.'],
    q: [
      'Le testeur montre que 3 et 6 sont inversés à un seul bout. Que fais-tu ?',
      [
        'Je refais le connecteur de ce bout',
        'Je change la box',
        'J’inverse aussi une autre paire',
        'Je laisse, ça marchera'
      ],
      'Les deux fils de la paire verte sont croisés : la liaison sera mauvaise ou absente.'
    ]
  },
  {
    id: 'vat',
    n: 'Vérifier l’absence de tension',
    f: 'Contrôler',
    co: 'CO4',
    o: 'VAT conforme, gants, écran facial, tapis selon le risque',
    e: [
      'Mettre ses EPI',
      'Contrôler l’état du VAT et de ses cordons',
      'Tester le VAT sur une source connue',
      'Mesurer entre chaque conducteur actif et la terre',
      'Mesurer entre conducteurs actifs, neutre compris',
      'Retester le VAT sur la source connue'
    ],
    p: ['Le multimètre n’est pas un VAT.', 'On vérifie au plus près du lieu de travail.'],
    q: [
      'Combien de mesures au minimum sur un circuit triphasé avec neutre (phases, neutre, terre) ?',
      ['10', '3', '6', '4'],
      '4 conducteurs actifs par rapport à la terre, plus 6 combinaisons entre eux : 10.'
    ]
  },
  {
    id: 'iso',
    n: 'Mesurer l’isolement',
    f: 'Contrôler',
    co: 'CO4',
    o: 'Contrôleur d’installation ou mégohmmètre 500 V continu',
    e: [
      'Consigner et vérifier l’absence de tension',
      'Débrancher les récepteurs et le parafoudre',
      'Fermer les interrupteurs de commande',
      'Relier phase et neutre du circuit',
      'Mesurer sous 500 V continu par rapport à la terre',
      'Laisser l’appareil décharger le circuit',
      'Noter la valeur, puis tout rebrancher'
    ],
    p: [
      'Un variateur ou une box laissés branchés peuvent être détruits.',
      'Interrupteur ouvert : une partie du circuit n’est pas contrôlée.'
    ],
    q: [
      'Pourquoi fermer les interrupteurs avant la mesure ?',
      [
        'Pour contrôler aussi les fils situés après eux',
        'Pour protéger leurs contacts des 500 V',
        'Pour que les lampes indiquent la fin de l’essai',
        'Pour décharger le circuit après la mesure'
      ],
      'Un retour lampe blessé ne serait pas vu.'
    ]
  },
  {
    id: 'remp',
    n: 'Remplacer un appareil modulaire',
    f: 'Maintenir',
    co: 'CO6',
    o: 'EPI, VAT, tournevis isolés, appareil équivalent, repères',
    e: [
      'Relever les caractéristiques de l’appareil',
      'Vérifier l’équivalence du remplaçant',
      'Consigner et vérifier l’absence de tension',
      'Repérer et photographier les conducteurs',
      'Déposer l’appareil',
      'Poser le nouveau et serrer au couple',
      'Déconsigner et essayer',
      'Remplir le carnet de maintenance'
    ],
    p: [
      'Même calibre ne suffit pas : courbe, pouvoir de coupure, nombre de pôles, type de différentiel.',
      'L’appareil hors service part dans la filière des déchets électriques.'
    ],
    q: [
      'Tu remplaces un différentiel 40 A 30 mA type A. Lequel est acceptable ?',
      ['63 A, 30 mA, type A', '40 A, 300 mA, type A', '40 A, 30 mA, type AC', '25 A, 30 mA, type A'],
      'Un courant assigné supérieur convient ; la sensibilité et le type doivent être au moins équivalents.'
    ]
  },
  {
    id: 'moteur',
    n: 'Raccorder un moteur triphasé',
    f: 'Industriel',
    co: 'CO3',
    o: 'Clé, barrettes, cosses, presse-étoupe, pince ampèremétrique',
    e: [
      'Lire la plaque et la tension du réseau',
      'Choisir le couplage et poser les barrettes',
      'Contrôler l’isolement des enroulements',
      'Entrer le câble par le presse-étoupe',
      'Raccorder les trois phases et la terre avec des cosses',
      'Refermer la boîte à bornes',
      'Régler la protection thermique',
      'Essayer : sens de rotation, puis courant sur les trois phases'
    ],
    p: [
      'Erreur de couplage : moteur grillé ou sans couple.',
      'On contrôle le sens moteur désaccouplé quand la machine ne supporte pas l’inversion.'
    ],
    q: [
      'Moteur 230/400 V sur un réseau 400 V, couplé par erreur en triangle. Conséquence ?',
      [
        'Il est survolté et grille vite',
        'Il manque de couple et cale',
        'Il tourne dans l’autre sens',
        'Il tourne deux fois plus vite'
      ],
      'Chaque enroulement reçoit 400 V au lieu de 230 V.'
    ]
  },
  {
    id: 'recep',
    n: 'Livrer l’installation au client',
    f: 'Communiquer',
    co: 'CO9',
    o: 'Procès-verbal, schéma du tableau, notices',
    e: [
      'Nettoyer et retirer les protections',
      'Montrer l’appareil de coupure générale',
      'Expliquer le tableau et ses repères',
      'Faire tester le bouton T au client',
      'Faire essayer les commandes et programmations',
      'Répondre aux questions simplement',
      'Remettre les documents et faire signer'
    ],
    p: ['Pas de sigles sans explication.', 'On note les réserves au lieu de les promettre à l’oral.'],
    q: [
      'Quel message donner sur le bouton test du différentiel ?',
      [
        'L’essayer régulièrement, selon la notice : il doit couper',
        'Ne l’essayer qu’en présence d’un électricien',
        'S’en servir pour couper le logement avant les vacances',
        'L’essayer une fois tous les dix ans, lors du diagnostic'
      ],
      'C’est le seul contrôle que l’occupant peut faire lui-même.'
    ]
  }
];
IC.gest = IC.wrench;
// Passeport : gestes à valider « en vrai », en plus des gestes ci-dessus
const PASS = [
  ['CO1', 'Lire un plan architectural et coter une implantation'],
  ['CO1', 'Repérer les risques et citer les mesures de prévention d’un chantier'],
  ['CO2', 'Établir la liste du matériel et comparer avec la livraison'],
  ['CO2', 'Installer, baliser puis ranger mon poste, déchets triés'],
  ['CO3', 'Câbler un va-et-vient et un télérupteur sans schéma sous les yeux'],
  ['CO3', 'Câbler un démarrage direct de moteur, puissance et commande'],
  ['CO4', 'Mesurer continuité, isolement et terre avec un contrôleur'],
  ['CO4', 'Remplir une fiche d’autocontrôle complète'],
  ['CO5', 'Régler un relais thermique, une horloge et un détecteur'],
  ['CO5', 'Lever une réserve et refaire l’essai'],
  ['CO6', 'Remplacer un contacteur ou un disjoncteur consigné'],
  ['CO6', 'Remplir un carnet de maintenance'],
  ['CO7', 'Trouver une notice et une valeur de réglage sur Internet'],
  ['CO7', 'Paramétrer un appareil connecté avec son application'],
  ['CO8', 'Rendre compte à mon chef : fait, reste à faire, problème'],
  ['CO9', 'Expliquer le fonctionnement d’une installation à un client']
];
const xS = () => {
  const s = S.xp2 || (S.xp2 = {});
  for (const k of ['g', 'pas', 'ep', 'cas']) if (!s[k]) s[k] = {};
  if (!s.hist) s.hist = [];
  return s;
};

function gestesHome(back = home) {
  const s = xS(),
    fam = [...new Set(GST.map(g => g.f))],
    me = () => gestesHome(back);
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Retour</button><h2 class="l3-t">Gestes du métier</h2><p class="l3-sub">Les bons gestes, les pièges et l’autocontrôle. Lis, entraîne-toi, puis fais-le en vrai et coche ton passeport.</p>
 <div class="l3-cards" style="margin-top:14px"><button class="l3-card" id="g-rj" style="--c:#0277bd"><span class="l3-ci">${ic('plug')}</span><span><b>Atelier RJ45</b><small>Range les 8 fils, passe au testeur, trouve le défaut</small><em>${starsH(s.g.rj45 || 0)}</em></span></button><button class="l3-card" id="g-pa" style="--c:#2e7d32"><span class="l3-ci">${ic('check')}</span><span><b>Mon passeport de compétences</b><small>Ce que je sais faire en vrai, compétence par compétence</small><em>${passPct()} % validé</em></span></button></div>
 ${fam
   .map(
     f =>
       `<h3 class="cab-h">${f}</h3><div class="l3-cards">${GST.filter(g => g.f === f)
         .map(
           g =>
             `<button class="l3-card" data-g="${g.id}" style="--c:#455a64"><span class="l3-ci">${ic('gest')}</span><span><b>${esc(g.n)}</b><small>${g.e.length} étapes · ${g.co}</small><em>${starsH(s.g[g.id] || 0)}</em></span></button>`
         )
         .join('')}</div>`
   )
   .join('')}</div>`;
  $('#bk').onclick = () => go(back);
  $('#g-rj').onclick = () => go(() => rjView(me));
  $('#g-pa').onclick = () => go(() => passView(me));
  $$('[data-g]').forEach(b => (b.onclick = () => go(() => gesteView(b.dataset.g, me))));
}
function gesteView(id, back) {
  const i = GST.findIndex(g => g.id === id),
    G = GST[i],
    s = xS();
  carnetAtelier(
    {
      'Courants faibles': 'comm',
      Contrôler: 'mesures',
      Industriel: 'moteurs',
      Tableau: 'tableau',
      Maintenir: 'maintenance',
      Communiquer: 'maintenance'
    }[G.f] || 'cables'
  );
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Retour</button><h2 class="l3-t">${esc(G.n)}</h2><p class="l3-sub">${G.co} · ${CO_N[G.co]}</p><div class="l3-panel">
 <div class="l3-read"><b>Outillage.</b> ${esc(G.o)}.</div>
 <ol class="xp-steps">${G.e.map(e => `<li>${esc(e)}</li>`).join('')}</ol>
 <div class="xp-trap"><b>Les pièges</b><ul>${G.p.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>
 <button class="btn y" id="gg">${ic('bolt')} Je m’entraîne</button><button class="btn ghost pa-nx" id="gn">Geste suivant : ${esc(GST[(i + 1) % GST.length].n)}</button>
 <p class="l3-note">Tout travail se fait hors tension, consigné, avec l’accord et sous le regard de ton formateur ou maître d’apprentissage.</p></div></div>`;
  $('#bk').onclick = () => go(back);
  $('#gn').onclick = () => go(() => gesteView(GST[(i + 1) % GST.length].id, back));
  $('#gg').onclick = () => {
    const others = shuf(GST.filter(g => g !== G));
    const items = [
      {
        ...ord(
          `${G.n} : remets les étapes dans l’ordre.`,
          G.e,
          'L’ordre évite de démonter ce que tu viens de poser, et garde le contrôle pour la fin.'
        ),
        id: 'x:g-' + id + ':0'
      },
      { ...q(...G.q), id: 'x:g-' + id + ':1' },
      {
        ...q(
          `Quelle remarque concerne « ${G.n} » ?`,
          [G.p[0], others[0].p[0], others[1].p[0], others[2].p[0]],
          G.p.join(' ')
        )
      }
    ];
    go(() =>
      play(items, {
        title: G.n,
        c: '#455a64',
        back: () => gesteView(id, back),
        key: 'x:g-' + id,
        onEnd: res => {
          const n = res.filter(Boolean).length;
          s.g[id] = Math.max(s.g[id] || 0, n);
          save();
          xpEnd({
            stars: n,
            t: `${n} / 3`,
            m:
              n === 3
                ? 'Le geste est clair dans ta tête. Fais-le maintenant en vrai, puis coche ton passeport.'
                : 'Relis les étapes et recommence.',
            again: () => gesteView(id, back),
            back
          });
        }
      })
    );
  };
}
/** Écran de fin commun. */
function xpEnd(o) {
  paNote([0.2, 0.5, 0.75, 1][o.stars]);
  app.innerHTML = `<div class="wrap l3 xp"><div class="l3-panel" style="margin-top:20px"><div class="l3-end"><div class="l3-stars">${starsH(o.stars)}</div><h3>${esc(o.t)}</h3><p>${o.m}</p><div class="l3-row"><button class="btn y" id="xa">Revoir</button><button class="btn" id="xb">Continuer</button></div></div></div></div>`;
  $('#xa').onclick = () => go(o.again);
  $('#xb').onclick = () => go(o.back);
}

// ---------- passeport ----------
const passList = () => [
  ...PASS.map(([c, n], i) => ['p' + i, c, n]),
  ...GST.map(g => ['g-' + g.id, g.co, g.n])
];
const passPct = () => {
  const L = passList(),
    s = xS().pas;
  return Math.round((L.reduce((a, x) => a + (s[x[0]] || 0), 0) / (L.length * 2)) * 100);
};
function passView(back) {
  const s = xS().pas,
    L = passList(),
    lv = ['À apprendre', 'Fait avec aide', 'Fait seul'];
  const draw = () => {
    app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Retour</button><h2 class="l3-t">Mon passeport de compétences</h2><p class="l3-sub">Touche une ligne quand tu as fait le geste <b>en vrai</b>. Les 9 compétences sont celles du référentiel du CAP.</p><div class="l3-xp" style="margin:12px 0"><span class="bar"><i style="width:${Math.max(2, passPct())}%"></i></span><b>${passPct()} %</b></div>
 ${Object.keys(CO_N)
   .map(
     c =>
       `<h3 class="cab-h">${c} · ${CO_N[c]}</h3><div class="xp-pass">${L.filter(x => x[1] === c)
         .map(
           x =>
             `<button data-p="${x[0]}" class="n${s[x[0]] || 0}"><span>${esc(x[2])}</span><b>${lv[s[x[0]] || 0]}</b></button>`
         )
         .join('')}</div>`
   )
   .join('')}</div>`;
    $('#bk').onclick = () => go(back);
    $$('[data-p]').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.p;
          s[k] = ((s[k] || 0) + 1) % 3;
          save();
          b.className = 'n' + s[k];
          $('b', b).textContent = lv[s[k]];
          $('.l3-xp b').textContent = passPct() + ' %';
          $('.l3-xp i').style.width = Math.max(2, passPct()) + '%';
        })
    );
  };
  draw();
}

// ---------- atelier RJ45 ----------
const RJF = {
  bo: ['Blanc-orange', '#f57c00', 1],
  o: ['Orange', '#f57c00', 0],
  bv: ['Blanc-vert', '#2e7d32', 1],
  b: ['Bleu', '#1565c0', 0],
  bb: ['Blanc-bleu', '#1565c0', 1],
  v: ['Vert', '#2e7d32', 0],
  bm: ['Blanc-marron', '#6d4c41', 1],
  m: ['Marron', '#6d4c41', 0]
};
const RJ = {
  B: ['bo', 'o', 'bv', 'b', 'bb', 'v', 'bm', 'm'],
  A: ['bv', 'v', 'bo', 'b', 'bb', 'o', 'bm', 'm']
};
function rjView(back) {
  carnetAtelier('comm', carnetGuess('comm', 'RJ45'));
  const s = xS();
  let step = 0,
    err = 0,
    T = pick(['A', 'B']);
  const wire = (k, cls = '') => `<i class="rj-w ${cls}" style="--w:${RJF[k][1]}" data-s="${RJF[k][2]}"></i>`;
  const head = t =>
    `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Retour</button><h2 class="l3-t">Atelier RJ45</h2><p class="l3-sub">Étape ${step + 1} / 4 · ${t}</p><div class="l3-panel" id="l3p">`;
  const cable = () => {
    const slots = new Array(8).fill(null);
    let sel = null,
      pool = shuf(RJ.B);
    const draw = msg => {
      app.innerHTML = `${head(`Câble le connecteur en <b>T568${T}</b>`)}
 <div class="rj-j">${slots.map((k, i) => `<button data-i="${i}" aria-label="Broche ${i + 1}${k ? ' : ' + RJF[k][0] : ''}">${k ? wire(k) : '<i class="rj-w vide"></i>'}<b>${i + 1}</b></button>`).join('')}</div>
 <div class="l3-chips">${pool.map(k => `<button data-k="${k}" class="${sel === k ? 'on' : ''}"><span class="rj-dot" style="--w:${RJF[k][1]}" data-s="${RJF[k][2]}"></span>${RJF[k][0]}</button>`).join('')}</div>
 <div class="l3-read">${msg || 'Choisis un fil, puis touche sa broche. Touche une broche occupée pour retirer le fil. Vue contacts vers toi, languette derrière.'}</div>
 <button class="btn y" id="rjt" ${slots.includes(null) ? 'disabled' : ''}>Passer au testeur</button>
 <details class="l3-ret"><summary>Un indice</summary>Les paires bleue (4-5) et marron (7-8) ne changent jamais. En B, l’orange est sur 1-2 et la verte sur 3-6. En A, c’est l’inverse. Le blanc vient toujours en premier, sauf pour la bleue.</details></div></div>`;
      $('#bk').onclick = () => go(back);
      $$('[data-k]').forEach(b => (b.onclick = () => ((sel = b.dataset.k), draw())));
      $$('[data-i]').forEach(
        b =>
          (b.onclick = () => {
            const i = +b.dataset.i;
            if (slots[i]) {
              pool.push(slots[i]);
              slots[i] = null;
            } else if (sel) {
              slots[i] = sel;
              pool = pool.filter(k => k !== sel);
              sel = pool[0] || null;
            } else toast('Choisis d’abord un fil.');
            draw();
          })
      );
      $('#rjt').onclick = () => {
        const w = RJ[T],
          bad = slots.map((k, i) => (k === w[i] ? 0 : i + 1)).filter(Boolean);
        if (!bad.length) {
          bump(true, 20);
          draw(
            `<b class="ok">1-2-3-4-5-6-7-8 : lien conforme.</b> ${T === 'B' ? 'C’est le code le plus courant en France dans l’habitat.' : 'Le T568A est aussi valable que le B : l’important est de garder le même aux deux bouts.'}`
          );
          const b = $('#rjt');
          b.textContent = 'Continuer';
          b.onclick = () => next();
        } else {
          err++;
          draw(
            `<b class="ko">Défaut sur ${bad.length > 1 ? 'les broches' : 'la broche'} ${bad.join(', ')}.</b> Retire et replace ces fils.`
          );
        }
      };
    };
    draw();
  };
  // lecture du testeur
  const testeur = () => {
    const P = pick([
      [
        'Fil 4 : aucun voyant au bout distant',
        [1, 2, 3, 0, 5, 6, 7, 8],
        'Le fil 4 est coupé ou mal inséré',
        ['Deux fils sont croisés', 'Le câble est trop long', 'Le lien est conforme'],
        'Un voyant qui reste éteint : le conducteur est ouvert. On refait le connecteur, bleu sur la broche 4.'
      ],
      [
        '1 s’allume en 3, 2 en 6, 3 en 1, 6 en 2',
        [3, 6, 1, 4, 5, 2, 7, 8],
        'Un bout est en A et l’autre en B',
        ['Le fil 1 est coupé', 'Deux fils se touchent', 'Le lien est conforme'],
        'Les paires orange et verte sont échangées : c’est un câble croisé. On refait un des deux bouts.'
      ],
      [
        '7 et 8 s’allument ensemble à chaque fois',
        [1, 2, 3, 4, 5, 6, '7+8', '7+8'],
        'Les fils 7 et 8 se touchent',
        ['La paire marron est coupée', 'Le câble est croisé', 'Le lien est conforme'],
        'Court-circuit dans la paire marron, souvent un isolant écrasé dans le connecteur.'
      ],
      [
        '3 s’allume en 6 et 6 en 3',
        [1, 2, 6, 4, 5, 3, 7, 8],
        'Les deux fils de la paire verte sont inversés',
        ['Un bout est en A et l’autre en B', 'Le fil 3 est coupé', 'Le lien est conforme'],
        'Une seule paire retournée : il faut reprendre un connecteur.'
      ]
    ]);
    app.innerHTML = `${head('Lis le testeur')}<div class="rj-t"><div><small>Émetteur</small>${[1, 2, 3, 4, 5, 6, 7, 8].map(x => `<b>${x}</b>`).join('')}</div><div><small>Distant</small>${P[1].map((x, i) => `<b class="${x === i + 1 ? 'ok' : 'ko'}">${x || '–'}</b>`).join('')}</div></div><div class="l3-read">${P[0]}.</div><div id="rjq"></div></div></div>`;
    $('#bk').onclick = () => go(back);
    l3Ask(
      $('#rjq'),
      { t: 'Quel est le défaut ?', a: [P[2], ...P[3]], x: P[4] },
      ok => (ok || err++, next()),
      { on: ok => bump(ok, ok ? 12 : 2) }
    );
  };
  const next = () => {
    step++;
    if (step === 1) testeur();
    else if (step === 2) ((T = T === 'A' ? 'B' : 'A'), cable());
    else if (step === 3) testeur();
    else {
      const st = err === 0 ? 3 : err <= 2 ? 2 : 1;
      s.g.rj45 = Math.max(s.g.rj45 || 0, st);
      save();
      xpEnd({
        stars: st,
        t: err ? `${err} erreur${err > 1 ? 's' : ''}` : 'Sans faute !',
        m: 'Tu sais câbler en A comme en B et lire un testeur.',
        again: () => rjView(back),
        back
      });
    }
    scrollTo(0, 0);
  };
  cable();
}
