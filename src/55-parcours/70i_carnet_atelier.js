/**
 * Carnet d'atelier : les gestes à faire pour de vrai
 *
 * L'application fait comprendre et décider ; la main s'apprend sur du vrai matériel. VR[parcours][niveau] = trois tâches.
 * Règle de rédaction : tout se fait hors tension, sur planche ou sur chantier avec le tuteur. Ce qui demande la tension commence par « Avec ton formateur ».
 * S.vr = { 'parcours/niveau/n': 1 fait, 2 vérifié par le formateur ou le tuteur }
 */
const VR = {
  secu: [
    [
      'Lire l’étiquette de trois appareils chez toi et noter leur classe : terre, ou double carré.',
      'Appuyer sur le bouton test des différentiels de ton logement, après avoir prévenu tout le monde. Noter ceux qui ne tombent pas.',
      'Contrôler tes équipements : gants isolants (date, trous, souffle dedans), écran facial, tapis, tournevis 1 000 V.'
    ],
    [
      'Avec ton formateur : consigner un circuit de l’atelier du début à la fin, cadenas et étiquette compris.',
      'Avec ton formateur : faire les trois tests du VAT, source connue, circuit, source connue.',
      'Dessiner de mémoire l’ordre de la consignation, puis le comparer au cours.'
    ],
    [
      'Lire ton titre d’habilitation, ou celui de ton tuteur, et expliquer ce que chaque symbole autorise.',
      'Repérer sur un vrai chantier trois dangers qui ne sont pas électriques.',
      'Trouver où sont l’extincteur, la trousse de secours et la coupure d’urgence de ton atelier.'
    ],
    [
      'Passer la formation de sauveteur secouriste du travail, ou au moins une initiation aux gestes de secours.',
      'Avec ton formateur : simuler une victime accrochée, du bouton d’arrêt à l’appel au 15.',
      'Écrire et afficher la fiche d’urgence de ton atelier : numéros, adresse exacte, point d’accueil des secours.'
    ],
    [
      'Avec ton formateur : consigner une armoire qui a deux sources d’alimentation.',
      'Avec ton formateur : décharger un condensateur de moteur à travers une résistance et mesurer avant et après.',
      'Faire l’analyse de risques d’un chantier réel, par écrit, et la discuter avec ton tuteur.'
    ]
  ],
  ins: [
    [
      'Dénuder dix fils de 1,5 mm² à 10 mm, sans marquer le cuivre.',
      'Câbler un simple allumage sur planche, hors tension, et le contrôler au multimètre.',
      'Refaire le même montage sans schéma, en moins de 30 minutes.'
    ],
    [
      'Câbler un va-et-vient sur planche, hors tension, et prouver les quatre positions à la continuité.',
      'Poser et raccorder une prise en apparent, à la bonne hauteur et de niveau.',
      'Avec ton formateur : mettre ces montages sous tension après contrôle.'
    ],
    [
      'Tracer au mur, au niveau, l’implantation d’une chambre complète.',
      'Tirer quatre fils dans six mètres de gaine avec deux coudes.',
      'Câbler un télérupteur avec trois poussoirs sur planche.'
    ],
    [
      'Relever une vraie salle de bains et dessiner ses volumes au mètre.',
      'Poser une liaison équipotentielle avec colliers, puis mesurer moins de 2 Ω.',
      'Raccorder une sortie de câble 32 A en 6 mm², hors tension, avec le bon serrage.'
    ],
    [
      'Participer avec ton tuteur à une installation complète, du plan à la mise en service.',
      'Faire l’étude d’un logement réel : circuits, sections, protections, liste de matériel.',
      'Remplir de A à Z un dossier de mise en service, avec les mesures.'
    ]
  ],
  dep: [
    [
      'Photographier dix tableaux, avec l’accord des occupants, et dire à voix haute ce que chacun protège.',
      'Écouter ton tuteur au téléphone avec un client et noter ses questions.',
      'Refaire sur papier l’histoire de trois vraies pannes vues en entreprise.'
    ],
    [
      'Sur planche, hors tension : demander à un collègue de cacher un défaut dans une chaîne de prises et le trouver en coupant par moitiés.',
      'Chercher un appareil qui fuit parmi cinq, au mégohmmètre, appareils débranchés.',
      'Chronométrer ta recherche, puis la refaire en deux fois moins d’essais.'
    ],
    [
      'Avec ton formateur : mesurer une tension à vide puis en charge, et calculer la résistance du contact.',
      'Trouver à la continuité trois défauts cachés dans une platine de câblage.',
      'Remplacer un télérupteur sur planche et prouver la réparation.'
    ],
    [
      'Avec ton formateur : mesurer à la pince de fuite tous les départs d’un tableau et classer les circuits.',
      'Retrouver un neutre inversé entre deux différentiels sur une platine, hors tension.',
      'Ouvrir trois prises anciennes, hors tension, et décrire l’état des contacts.'
    ],
    [
      'Mener seul un dépannage, ton tuteur derrière toi qui se tait.',
      'Écrire trois rapports d’intervention : symptôme, mesures, cause, preuve.',
      'Expliquer une panne à quelqu’un qui n’est pas électricien, sans un mot technique.'
    ]
  ],
  ren: [
    [
      'Récupérer cinq appareillages anciens sur un chantier et les étiqueter : époque, danger, remplacement.',
      'Ouvrir, hors tension, une vieille boîte de dérivation avec ton tuteur et la dessiner.',
      'Reconnaître au toucher et à l’œil : tissu, caoutchouc, PVC.'
    ],
    [
      'Faire avec ton tuteur le relevé des six points de sécurité dans un logement ancien.',
      'Remplacer un porte-fusible par un disjoncteur sur platine, avec la bonne section.',
      'Avec ton formateur : mesurer une prise de terre et juger la valeur.'
    ],
    [
      'Faire une saignée verticale de 50 cm et la reboucher proprement.',
      'Poser deux mètres de goulotte avec un angle, coupes invisibles.',
      'Passer une aiguille dans une cloison creuse, du plafond à la boîte.'
    ],
    [
      'Préparer une pièce habitée : bâche, aspiration, meubles, puis la rendre plus propre qu’avant.',
      'Remplacer des spots encastrés en respectant l’écart avec l’isolant.',
      'Organiser une coupure avec un client : heure, durée, congélateur, box.'
    ],
    [
      'Suivre une rénovation complète du premier rendez-vous à l’attestation.',
      'Faire un état des lieux écrit et photographié, avec tes trois priorités.',
      'Tenir le planning d’un chantier de plusieurs jours avec un autre corps de métier.'
    ]
  ],
  tab: [
    [
      'Nommer sans hésiter chaque module de trois tableaux réels.',
      'Retrouver à la notice le pouvoir de coupure et la courbe de cinq disjoncteurs.',
      'Démonter et remonter un module sur rail, coffret hors tension, sans forcer.'
    ],
    [
      'Monter un tableau de douze modules sur platine : peigne, repérage, étiquettes.',
      'Serrer au tournevis dynamométrique à la valeur du fabricant, puis tirer sur chaque fil.',
      'Faire critiquer ton tableau par ton formateur et noter les trois premières remarques.'
    ],
    [
      'Repérer avec ton tuteur tous les circuits d’un logement, étiquettes comprises.',
      'Relever un vieux tableau : croquis, sections, neutres, photos.',
      'Établir la liste de matériel d’une refonte à partir de ce relevé.'
    ],
    [
      'Assister à une refonte complète et noter l’heure de chaque étape.',
      'Transférer, hors tension, six circuits d’un vieux coffret d’entraînement vers un neuf.',
      'Avec ton formateur : faire tous les essais d’un tableau neuf avant sa mise en service.'
    ],
    [
      'Avec ton formateur : mesurer le courant des trois phases d’une installation et proposer un meilleur équilibre.',
      'Raccorder un parafoudre avec moins de 50 cm de fils au total.',
      'Conduire une refonte sous la surveillance de ton tuteur, du relevé au procès-verbal.'
    ]
  ],
  mes: [
    [
      'Mesurer dix piles et les trier.',
      'Contrôler à la continuité un cordon, un fusible et un interrupteur.',
      'Retrouver dans la notice de ton multimètre sa catégorie (CAT) et ses limites.'
    ],
    [
      'Avec ton formateur : mesurer à la pince le courant de cinq appareils et calculer leur puissance.',
      'Mesurer la résistance d’une bouilloire froide et retrouver ses watts.',
      'Mesurer une résistance connue avec trois appareils et comparer.'
    ],
    [
      'Mesurer l’isolement d’un circuit neuf, hors tension, appareils débranchés.',
      'Avec ton formateur : essayer un différentiel et relever son courant et son temps.',
      'Avec ton formateur : mesurer une terre avec deux piquets, puis vérifier en déplaçant celui du milieu.'
    ],
    [
      'Remplir une fiche de mise en service avec de vraies valeurs.',
      'Avec ton formateur : faire un tour de tableau à la caméra thermique et noter la charge.',
      'Contrôler la continuité de terre de toutes les prises d’un logement.'
    ],
    [
      'Refaire seul toutes les mesures d’un dossier déjà contrôlé et comparer.',
      'Rédiger un avis clair : sain, à reprendre, dangereux, avec les preuves.',
      'Faire vérifier la date d’étalonnage de chaque appareil de l’entreprise.'
    ]
  ],
  pla: [
    [
      'Calculer la résistance de quatre appareils avec leur étiquette, puis la mesurer débranchés.',
      'Refaire de mémoire le triangle U, R, I et celui de la puissance.',
      'Additionner la puissance de tous les appareils d’une cuisine réelle.'
    ],
    [
      'Dessiner à la main, proprement, les schémas du simple allumage, du va-et-vient et du télérupteur.',
      'Lire le schéma d’une armoire réelle à voix haute, contact par contact.',
      'Passer d’un montage câblé à son schéma, sans modèle.'
    ],
    [
      'Relever ton logement et tracer un plan électrique à l’échelle.',
      'Compter les fils de chaque gaine d’une pièce, puis vérifier dans une boîte ouverte, hors tension.',
      'Faire le métré d’une pièce et comparer avec ce qui a vraiment été posé.'
    ],
    [
      'Calculer la chute de tension d’une vraie ligne longue, puis la mesurer avec ton formateur.',
      'Choisir avec un catalogue le câble d’une plaque, d’un ballon et d’une borne.',
      'Mesurer au luxmètre l’éclairement de trois pièces et conclure.'
    ],
    [
      'Refaire l’étude d’un petit local professionnel et la comparer à celle d’un bureau d’études.',
      'Vérifier la longueur protégée de la plus longue ligne d’un chantier.',
      'Présenter ton étude à l’oral en dix minutes, avec des questions.'
    ]
  ],
  con: [
    [
      'Ouvrir le capot d’un ballon hors tension, consigné, et nommer chaque pièce.',
      'Mesurer la résistance et l’isolement d’une résistance de chauffe-eau.',
      'Câbler un contacteur heures creuses sur platine.'
    ],
    [
      'Calculer la puissance de chauffage d’une chambre réelle et la comparer au radiateur posé.',
      'Raccorder un radiateur à fil pilote, hors tension.',
      'Lire la plaque de cinq radiateurs et noter classe, puissance, année.'
    ],
    [
      'Câbler une commande de volet sur platine et prouver que montée et descente ne se croisent jamais.',
      'Nettoyer une bouche et un caisson de VMC, hors tension.',
      'Régler une minuterie et un détecteur sur un vrai lieu de passage.'
    ],
    [
      'Diagnostiquer avec ton tuteur un ballon qui ne chauffe plus.',
      'Régler les fins de course d’un volet roulant avec sa notice.',
      'Expliquer à un client l’entretien de sa ventilation.'
    ],
    [
      'Programmer un scénario simple sur un kit domotique.',
      'Câbler un bus sur platine et mesurer sa tension au point le plus éloigné.',
      'Visiter un bâtiment équipé d’une GTB et noter ce qu’elle surveille.'
    ]
  ],
  vdi: [
    [
      'Reconnaître dans un coffret de communication chaque câble et son rôle.',
      'Compter les paires d’un câble réseau et noter ses marquages.',
      'Dessiner le réseau de ton logement, de l’arrivée à chaque prise.'
    ],
    [
      'Câbler dix prises RJ45 et les passer au testeur. Objectif : dix sur dix.',
      'Sertir deux cordons et les contrôler.',
      'Mesurer la longueur détorsadée de tes prises : moins de 13 mm.'
    ],
    [
      'Câbler et étiqueter un coffret de communication complet sur platine.',
      'Suivre avec ton tuteur l’arrivée d’une fibre jusqu’à la prise optique.',
      'Raccorder et contrôler une prise de télévision.'
    ],
    [
      'Retrouver au testeur trois défauts cachés : coupure, inversion, court-circuit.',
      'Mesurer la longueur d’un câble avec un testeur et la comparer au mètre.',
      'Remplacer une prise réseau chez un particulier avec ton tuteur.'
    ],
    [
      'Câbler deux participants KNX et un poussoir sur platine.',
      'Nettoyer et contrôler un connecteur de fibre avec le matériel prévu.',
      'Rendre un dossier de réseau : plan, repères, résultats de test.'
    ]
  ],
  mot: [
    [
      'Ouvrir la boîte à bornes d’un moteur déposé et réaliser les deux couplages.',
      'Mesurer les trois enroulements et l’isolement d’un moteur.',
      'Relever et expliquer trois plaques signalétiques.'
    ],
    [
      'Câbler sur platine un départ avec auto-maintien, hors tension, puis le contrôler.',
      'Démonter un contacteur déposé et retrouver bobine, pôles et contacts auxiliaires.',
      'Avec ton formateur : mettre la commande sous tension, sans la puissance.'
    ],
    [
      'Câbler un départ moteur complet, puis une inversion de sens avec verrouillage.',
      'Régler un relais thermique d’après la plaque.',
      'Avec ton formateur : vérifier l’ordre des phases et mettre en route.'
    ],
    [
      'Trouver sur platine trois pannes cachées dans la commande.',
      'Avec ton formateur : mesurer les trois courants d’un moteur en charge.',
      'Suivre une maintenance préventive en atelier et remplir la fiche.'
    ],
    [
      'Programmer un départ moteur sur un petit automate.',
      'Paramétrer un variateur avec sa notice : fréquences, rampes, courant.',
      'Vérifier un arrêt d’urgence complet avec ton formateur et rédiger l’essai.'
    ]
  ],
  nrj: [
    [
      'Avec ton formateur : mesurer la tension à vide et le courant d’un petit panneau, au soleil puis à l’ombre.',
      'Lire la fiche d’un module et retrouver ses quatre valeurs importantes.',
      'Observer avec ton tuteur une toiture équipée, depuis le sol, et la décrire.'
    ],
    [
      'Lire l’étiquette du chargeur d’une voiture électrique et en déduire sa vitesse de charge.',
      'Suivre l’installation d’une prise renforcée.',
      'Vérifier si l’entreprise a la qualification pour poser des bornes, et ce qu’elle exige.'
    ],
    [
      'Faire l’étude d’une borne pour un vrai logement : ligne, section, protections, abonnement.',
      'Raccorder une borne sur platine, hors tension.',
      'Avec ton formateur : la mettre en service avec un testeur de borne.'
    ],
    [
      'Sertir quatre connecteurs solaires avec la bonne pince et les contrôler.',
      'Suivre un chantier photovoltaïque, harnais et protections collectives compris.',
      'Repérer toutes les coupures d’urgence d’une installation solaire.'
    ],
    [
      'Diagnostiquer avec ton tuteur une borne ou un onduleur en défaut, notice en main.',
      'Relever la production d’une installation pendant une semaine et la commenter.',
      'Proposer à un client un plan simple pour mieux consommer sa production.'
    ]
  ],
  cli: [
    [
      'Assister à trois rendez-vous et noter les questions qui ont tout débloqué.',
      'T’entraîner à te présenter en trente secondes, avec un collègue.',
      'Reformuler la demande d’un client en une phrase et la faire valider.'
    ],
    [
      'Préparer seul la camionnette d’un chantier et noter ce qui a manqué.',
      'Faire un métré complet et le comparer au matériel consommé.',
      'Trier les déchets d’un chantier jusqu’à la déchetterie.'
    ],
    [
      'Chiffrer un petit chantier réel et comparer avec le devis du patron.',
      'Demander trois prix à trois fournisseurs pour la même liste.',
      'Vérifier le taux de TVA d’un devis avec la règle officielle du moment.'
    ],
    [
      'Faire une réception avec ton tuteur : essais, explications, signature.',
      'Écrire la page « mode d’emploi » du tableau pour un client.',
      'Rappeler un client un mois après et noter sa réponse.'
    ],
    [
      'Calculer avec un artisan son vrai coût horaire.',
      'Rencontrer la chambre de métiers ou un comptable et poser cinq questions.',
      'Organiser une semaine de travail pour deux personnes, imprévus compris.'
    ]
  ]
};
const vrS = () => S.vr || (S.vr = {});
const vrNb = (p, i) => {
  const s = vrS(),
    k = i == null ? p + '/' : `${p}/${i}/`;
  return Object.keys(s).filter(z => z.startsWith(k) && s[z]).length;
};
const VR_T = 180;
const vrCarte = (p, i) =>
  `<section class="vr" data-vrc="${p}/${i}"><h4>${ic('gest')} Pour de vrai</h4><p>Hors tension, sur planche ou avec ton tuteur. Coche quand c’est fait, puis quand il l’a vérifié.</p><ul>${VR[
    p
  ][i]
    .map((t, n) => {
      const c = `${p}/${i}/${n}`,
        e = vrS()[c] || 0;
      return `<li>${esc(t)}<div><button data-vr="${c}" data-e="1" aria-pressed="${e >= 1}">${e >= 1 ? '✓ ' : ''}Fait</button><button data-vr="${c}" data-e="2" aria-pressed="${e === 2}">${e === 2 ? '✓ ' : ''}Vérifié</button></div></li>`;
    })
    .join('')}</ul></section>`;
function vrBind(root = app) {
  root.querySelectorAll('[data-vr]').forEach(
    b =>
      (b.onclick = () => {
        const s = vrS(),
          c = b.dataset.vr,
          e = +b.dataset.e,
          v = s[c] || 0;
        if (e === 1) s[c] = v ? 0 : 1;
        else s[c] = v === 2 ? 1 : 2;
        if (!s[c]) delete s[c];
        else if (s[c] > v) bump(true, s[c] === 2 ? 20 : 12);
        save();
        fxSound(s[c] ? 'ok' : 'tick');
        const h = b.closest('.vr'),
          [p, i] = c.split('/');
        h.outerHTML = vrCarte(p, +i);
        vrBind(root);
      })
  );
}
function vrHome(back = home) {
  const s = vrS(),
    n = Object.keys(s).length,
    v = Object.values(s).filter(x => x === 2).length;
  app.innerHTML = `<div class="wrap pa-b vr-h"><button class="back" id="bk">${ic('back')} Retour</button><h1>Mon carnet d’atelier</h1><p>L’application t’apprend à comprendre et à décider. La main, elle, s’apprend sur du vrai matériel : voici quoi faire, compétence par compétence.</p><p class="vr-s"><b>Toujours hors tension.</b> La mise sous tension, les mesures sous tension et la consignation se font avec ton formateur ou ton tuteur, selon ton habilitation.</p><p><b>${n}</b> gestes faits sur ${VR_T}, dont <b>${v}</b> vérifiés.</p><div class="pa-nv">${PA_IDS.map(
    p =>
      `<details><summary><span class="pa-num">${vrNb(p)}</span><span><b>${esc(PAR[p].n)}</b><small>${vrNb(p)} sur 15</small></span></summary>${PAR[
        p
      ].niv
        .slice(0, 5)
        .map(
          (N, i) => `<h3>${PA_NV[i]}, ${esc(N.t.charAt(0).toLowerCase() + N.t.slice(1))}</h3>${vrCarte(p, i)}`
        )
        .join('')}</details>`
  ).join('')}</div></div>`;
  scrollTo(0, 0);
  $('#bk').onclick = () => go(back);
  vrBind();
}
