/**
 * Modules : sécurité électrique et maintenance
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'securite',
  cons: true,
  t: 'Sécurité électrique et habilitation',
  ic: 'helmet',
  col: '#d32f2f',
  ep: 'EP1 · EP2 · EP3 (et PSE)',
  gens: ['contact'],
  cours: `
# 1. Les effets du courant sur le corps
- **Électrisation** : passage du courant dans le corps (brûlures, contractions, chute…). **Électrocution** : électrisation **mortelle**.
- Le danger dépend de l'**intensité**, du **trajet** (main-main ou main-pied à travers le cœur = le plus grave), de la **durée**, de l'état de la peau (humide = résistance faible).
|Courant (alternatif 50 Hz)|Effet|
|0,5 mA|seuil de **perception**|
|10 mA|**non-lâcher** (contraction des muscles, on ne peut plus lâcher)|
|30 mA|**paralysie respiratoire** (risque d'asphyxie)|
|75 mA|**fibrillation ventriculaire** (le cœur s'emballe : mortel sans défibrillateur)|
|1 A|**arrêt cardiaque**, brûlures graves|
> C'est pourquoi le différentiel de protection des personnes est réglé à **30 mA**.
- **Tension limite conventionnelle de contact (UL)** : **50 V** en local sec, **25 V** en local humide (12 V en immersion).
- Autres dangers : **arc électrique** (brûlures, projection, éblouissement), **incendie**, **chute** consécutive à l'électrisation.

# 2. Contacts directs et indirects
- **Contact direct** : on touche une **partie active** (conducteur sous tension, borne dénudée). Prévention : isolation, enveloppes, obstacles, éloignement, **TBTS**, et en complément le **différentiel 30 mA**.
- **Contact indirect** : on touche une **masse** (carcasse métallique) mise **accidentellement** sous tension par un défaut d'isolement. Prévention : **mise à la terre des masses + coupure automatique par différentiel**, **classe II**, séparation électrique, TBTS.

# 3. L'habilitation électrique (NF C 18-510)
C'est la reconnaissance, par l'**employeur**, de la capacité d'une personne à effectuer en sécurité des tâches fixées. Elle nécessite une **formation**, est délivrée par écrit (**titre d'habilitation**) et doit être **recyclée** (tous les 3 ans conseillés). Le salarié ne peut pas s'auto-habiliter.
|Symbole|Signification|
|1re lettre **B** / **H**|domaine **BT et TBT** / **HT**|
|**0**|travaux **non électriques** (peintre, maçon…) au voisinage|
|**1**|**exécutant** de travaux électriques|
|**2**|**chargé de travaux**|
|**C**|**consignation**|
|**R**|chargé d'**intervention générale** (dépannage, mise en service, raccordement)|
|**S**|chargé d'**intervention élémentaire** (remplacer une prise, une lampe, un fusible…)|
|**E**|opérations **spécifiques** : essai, mesurage, vérification, manœuvre|
|**P**|opérations sur installations **photovoltaïques**|
|attribut **V**|travaux au **voisinage**|
|attribut **T**|travaux **sous tension**|
- Exemples : **B0** (non-électricien), **B1V** (exécutant électricien au voisinage), **B2V** (chargé de travaux), **BR**, **BC**, **BS**, **BE Mesurage**. Un électricien CAP en entreprise sera souvent **B1V, BR, BC**.

# 4. La consignation (avant de travailler hors tension)
Les 5 étapes, dans l'ordre :
- 1. **Séparer** l'ouvrage de toute source de tension (ouverture d'un organe de séparation à coupure visible ou pleinement apparente).
- 2. **Condamner** l'organe de séparation en position ouverte : **cadenas** personnel + **pancarte** « ne pas manœuvrer ».
- 3. **Identifier** l'ouvrage sur le lieu de travail (être sûr d'intervenir sur le bon circuit).
- 4. **Vérifier l'absence de tension (VAT)** avec un VAT testé avant et après, sur tous les conducteurs actifs (et entre chacun et la terre).
- 5. **Mettre à la terre et en court-circuit (MALT-CC)** : obligatoire en HT ; en BT, si risque de tension induite, de réalimentation ou de condensateurs.
- Puis : délimiter et baliser la zone, délivrer l'**attestation de consignation**.
! Ne jamais enlever un cadenas qui n'est pas le sien. La **déconsignation** suit l'ordre inverse, après vérification que tout le monde a terminé et que le chantier est en ordre.

# 5. EPI et EPC
- **EPI** (équipements de protection individuelle) : **gants isolants** (classe 00 jusqu'à 500 V, classe 0 jusqu'à 1 000 V, vérifiés par gonflage avant usage), **écran facial anti-UV** (arc électrique), **casque** isolant, **vêtements** non propagateurs de flamme (sans parties métalliques), **chaussures** de sécurité isolantes, **lunettes**.
- **Outillage isolé** : marqué du **double triangle** et **1 000 V** (pas « isolant » bricolé).
- **EPC** (protections collectives, prioritaires sur les EPI) : **balisage**, **nappes isolantes**, **protecteurs** (capots), **écrans**, **cadenas** et pancartes.
- **Tapis isolant** devant les tableaux, éclairage suffisant.

# 6. Les zones d'environnement
Autour des pièces nues sous tension en BT : la **zone de voisinage** s'étend jusqu'à **0,30 m** (zone 4). Pénétrer dans cette zone demande une habilitation avec l'attribut **V** et des précautions (EPI, nappes, surveillant…). On travaille **hors tension** chaque fois que c'est possible.

# 7. Conduite à tenir face à une personne électrisée
- **Protéger** : **couper le courant** (disjoncteur, prise) **sans toucher la victime** ; si impossible, l'écarter avec un objet **isolant** sec (sans se mettre en danger).
- **Alerter** : **15** (SAMU), **18** (pompiers), **112** (numéro d'urgence européen). Dire : où, quoi, combien de victimes, leur état.
- **Secourir** : si la victime ne respire pas → **massage cardiaque + défibrillateur (DAE)** ; si elle est inconsciente et respire → **PLS** ; brûlure → arroser à l'eau tempérée. Toute personne électrisée doit voir un médecin, même si elle semble aller bien.

# 8. L'incendie d'origine électrique
- **Triangle du feu** : combustible + comburant (oxygène) + énergie d'activation (chaleur, étincelle). Supprimer un côté éteint le feu.
- Causes : surcharge, mauvais serrage, câble sous-dimensionné, arc, multiprise surchargée.
- Feu sur matériel électrique sous tension : **couper le courant** puis extincteur **CO₂** (ou poudre). **Jamais d'eau** sur un appareil sous tension.
|Classe de feu|Combustible|
|A|solides (bois, papier, tissu)|
|B|liquides (essence, solvants)|
|C|gaz|
|D|métaux|
|F|huiles et graisses de cuisson|
`,
  gloss: [
    ['Électrisation', 'Passage du courant dans le corps humain.'],
    ['Électrocution', 'Électrisation mortelle.'],
    ['Contact direct', 'Contact avec une partie active sous tension.'],
    ['Contact indirect', 'Contact avec une masse mise accidentellement sous tension.'],
    ['Masse', "Partie conductrice accessible d'un appareil, normalement hors tension."],
    ['Habilitation', "Reconnaissance par l'employeur de la capacité à travailler en sécurité."],
    ['B1V', 'Exécutant de travaux électriques en BT, au voisinage.'],
    ['BR', "Chargé d'intervention générale en BT (dépannage, mise en service)."],
    ['BC', 'Chargé de consignation en BT.'],
    ['BS', "Chargé d'intervention élémentaire (remplacement simple)."],
    ['B0', 'Personnel non électricien travaillant au voisinage.'],
    ['Consignation', 'Séparer, condamner, identifier, VAT, MALT-CC.'],
    ['MALT-CC', 'Mise à la terre et en court-circuit des conducteurs.'],
    ['EPI', 'Équipement de protection individuelle (gants, écran facial…).'],
    ['EPC', 'Équipement de protection collective (balisage, nappe…).'],
    ['Zone de voisinage BT', "Jusqu'à 0,30 m des pièces nues sous tension."],
    ['UL', 'Tension limite de contact : 50 V sec, 25 V humide.'],
    ['Triangle du feu', "Combustible + comburant + énergie d'activation."],
    ['Extincteur CO₂', "Adapté aux feux d'origine électrique."],
    ['PLS', 'Position latérale de sécurité, victime inconsciente qui respire.'],
    ['DAE', 'Défibrillateur automatisé externe.']
  ],
  ex: [
    q(
      'À partir de quel courant apparaît le risque de paralysie respiratoire ?',
      ['30 mA', '0,5 mA', '1 A', '500 mA'],
      ''
    ),
    q("Le seuil de non-lâcher est d'environ :", ['10 mA', '1 A', '75 mA', '0,1 mA'], ''),
    q('La fibrillation ventriculaire apparaît vers :', ['75 mA', '1 mA', '10 mA', '5 A'], ''),
    q(
      "Toucher une carcasse de machine à laver mise sous tension par un défaut, c'est un contact :",
      ['Indirect', 'Direct', 'Neutre', 'Sans danger'],
      ''
    ),
    q(
      "Toucher un fil dénudé sous tension, c'est un contact :",
      ['Direct', 'Indirect', 'Normal', 'Équipotentiel'],
      ''
    ),
    q(
      "Qui délivre l'habilitation électrique ?",
      ["L'employeur", 'Le Consuel', 'Le formateur', "L'inspection du travail"],
      "Après une formation, par écrit (titre d'habilitation)."
    ),
    q("Quelle habilitation pour un peintre qui travaille près d'un tableau ?", ['B0', 'BR', 'B2V', 'BC'], ''),
    q(
      'Que signifie la lettre C dans BC ?',
      ['Consignation', 'Chargé de travaux', 'Contrôle', 'Courant continu'],
      ''
    ),
    q(
      'Que signifie la lettre R dans BR ?',
      ['Intervention générale (dépannage)', 'Réseau', 'Raccordement uniquement', 'Rénovation'],
      ''
    ),
    q(
      'Quelle est la première étape de la consignation ?',
      [
        "Séparer l'ouvrage des sources de tension",
        "Vérifier l'absence de tension",
        'Mettre à la terre',
        'Poser le balisage'
      ],
      ''
    ),
    q(
      'Quelle étape suit la condamnation ?',
      ["Identifier l'ouvrage", 'Séparer', 'Remettre sous tension', "Mesurer l'isolement"],
      'Séparer → Condamner → Identifier → VAT → MALT-CC.'
    ),
    q('La tension limite de contact en local humide est :', ['25 V', '50 V', '12 V', '230 V'], ''),
    q(
      'Quel extincteur sur un feu de tableau électrique ?',
      ['CO₂', 'Eau pulvérisée', 'Eau + additif mousse sur matériel sous tension', 'Sable mouillé'],
      'Après avoir coupé le courant si possible.'
    ),
    q(
      "Face à une personne électrisée encore en contact, on doit d'abord :",
      ['Couper le courant', 'La tirer par le bras', "Lui jeter de l'eau", "Appeler sans rien faire d'autre"],
      ''
    ),
    q('Quel numéro appelle le SAMU ?', ['15', '18', '17', '115'], ''),
    q(
      "Les gants isolants de classe 0 protègent jusqu'à :",
      ['1 000 V', '500 V', '230 V', '50 V'],
      'Classe 00 : 500 V.'
    ),
    q(
      "Le symbole d'un outil isolé 1 000 V est :",
      ['Un double triangle', 'Un double carré', 'Un éclair dans un triangle', 'Un losange'],
      "Le double carré, c'est la classe II."
    ),
    q(
      "La zone de voisinage autour d'une pièce nue sous tension BT s'étend jusqu'à :",
      ['0,30 m', '3 m', '1 cm', '10 m'],
      ''
    ),
    q('Un feu de graisses de cuisson est de classe :', ['F', 'A', 'B', 'D'], ''),
    q(
      'Une victime inconsciente qui respire doit être mise :',
      ['En PLS', 'Debout', 'Assise', 'Sur le ventre'],
      ''
    ),

    vf(
      "Un tournevis testeur suffit pour vérifier l'absence de tension.",
      false,
      'Seul un VAT normalisé est admis.'
    ),
    vf('Le trajet main-pied passant par le cœur est particulièrement dangereux.', true, ''),
    vf(
      "Un salarié peut s'auto-habiliter s'il a son CAP.",
      false,
      "C'est l'employeur qui habilite, le CAP ne suffit pas."
    ),
    vf(
      "On peut retirer le cadenas d'un collègue s'il est parti.",
      false,
      'Jamais : chacun retire son propre cadenas.'
    ),
    vf(
      'Les protections collectives sont prioritaires sur les protections individuelles.',
      true,
      'Principe général de prévention.'
    ),
    vf(
      "On peut éteindre un feu électrique avec de l'eau si l'appareil est sous tension.",
      false,
      "Risque d'électrisation."
    ),
    vf('La peau humide diminue la résistance du corps.', true, 'Le courant traversant est donc plus fort.'),
    vf(
      "Une personne électrisée qui se sent bien n'a pas besoin de voir un médecin.",
      false,
      'Des troubles cardiaques peuvent apparaître plus tard.'
    ),
    vf('Le différentiel 30 mA est une protection complémentaire contre les contacts directs.', true, ''),
    vf('La VAT se fait avant la condamnation.', false, 'Ordre : séparer, condamner, identifier, puis VAT.'),
    vf('Les gants isolants se vérifient avant chaque utilisation (gonflage).', true, ''),

    tr(
      'La consignation : 1) [séparer], 2) [condamner], 3) [identifier], 4) [VAT], 5) MALT-CC.',
      ['mesurer', 'réarmer'],
      ''
    ),
    tr(
      'Un contact [direct] se fait avec une partie active ; un contact [indirect] avec une masse en défaut.',
      ['neutre'],
      ''
    ),
    tr('Face à un accident : [protéger], [alerter], [secourir].', ['fuir', 'filmer'], ''),
    tr("Le triangle du feu : [combustible], [comburant] et énergie d'activation.", ['eau', 'terre'], ''),
    tr(
      'Dans B1V, B = [basse tension], 1 = [exécutant], V = [voisinage].',
      ['chargé de travaux', 'vérification'],
      ''
    ),

    rel('Relie le courant à son effet', [
      ['0,5 mA', 'Perception'],
      ['10 mA', 'Non-lâcher'],
      ['30 mA', 'Paralysie respiratoire'],
      ['75 mA', 'Fibrillation ventriculaire'],
      ['1 A', 'Arrêt cardiaque']
    ]),
    rel("Relie le symbole d'habilitation à son rôle", [
      ['B0', 'Non-électricien au voisinage'],
      ['B1V', 'Exécutant au voisinage'],
      ['B2V', 'Chargé de travaux'],
      ['BC', 'Chargé de consignation'],
      ['BR', 'Intervention générale (dépannage)'],
      ['BS', 'Intervention élémentaire']
    ]),
    rel('Relie la classe de feu au combustible', [
      ['A', 'Bois, papier'],
      ['B', 'Liquides inflammables'],
      ['C', 'Gaz'],
      ['D', 'Métaux'],
      ['F', 'Huiles de cuisson']
    ]),
    rel("Relie le numéro d'urgence au service", [
      ['15', 'SAMU'],
      ['18', 'Pompiers'],
      ['17', 'Police / gendarmerie'],
      ['112', 'Urgence européen']
    ]),

    cw('Mots croisés : sécurité', [
      ['CONSIGNATION', 'Mise en sécurité avant travaux'],
      ['CADENAS', "Pour condamner l'organe de séparation"],
      ['HABILITATION', "Délivrée par l'employeur"],
      ['ELECTRISATION', 'Passage du courant dans le corps'],
      ['GANTS', 'EPI isolants'],
      ['BALISAGE', 'Protection collective de la zone'],
      ['FIBRILLATION', "Le cœur s'emballe"],
      ['DEFIBRILLATEUR', 'DAE'],
      ['VOISINAGE', 'Attribut V']
    ]),

    er('Le différentiel de protection des personnes est réglé à {300 mA|30 mA}.', ''),
    er("L'habilitation est délivrée par {l'organisme de formation|l'employeur}.", ''),
    er('La première étape de la consignation est {la VAT|la séparation}.', ''),
    er('Pour un feu électrique, on utilise un extincteur {à eau|au CO₂}.', ''),
    er('Toucher une masse en défaut est un contact {direct|indirect}.', ''),
    er('La tension limite de contact en local sec est {25 V|50 V}.', ''),
    er("Pour vérifier l'absence de tension, on utilise un {multimètre en position ohm|VAT}.", ''),

    ord("Remets la consignation dans l'ordre", [
      "Séparer l'ouvrage des sources de tension",
      "Condamner en position d'ouverture (cadenas + pancarte)",
      "Identifier l'ouvrage sur le lieu de travail",
      "Vérifier l'absence de tension (VAT)",
      'Mettre à la terre et en court-circuit si nécessaire',
      "Baliser la zone et délivrer l'attestation de consignation"
    ]),
    ord("Remets dans l'ordre la conduite à tenir face à une personne électrisée", [
      'Couper le courant sans toucher la victime',
      'Baliser / éviter un suraccident',
      'Examiner la victime (conscience, respiration)',
      'Alerter les secours (15, 18 ou 112)',
      'Pratiquer les gestes adaptés (PLS, massage + DAE)',
      "Surveiller jusqu'à l'arrivée des secours"
    ]),
    tri('EPI ou EPC ?', {
      'EPI (individuel)': [
        'Gants isolants',
        'Écran facial',
        'Casque',
        'Chaussures de sécurité',
        'Vêtements ignifugés'
      ],
      'EPC (collectif)': [
        'Balisage',
        'Nappe isolante',
        'Protecteur / capot',
        'Garde-corps',
        'Panneau de signalisation'
      ]
    }),
    tri('Contact direct ou indirect ?', {
      'Contact direct': [
        'Toucher un fil dénudé sous tension',
        'Mettre les doigts dans une douille',
        'Toucher une borne de disjoncteur',
        'Introduire un objet dans une prise'
      ],
      'Contact indirect': [
        "Toucher la carcasse d'un lave-linge en défaut",
        'Toucher un radiateur métallique en défaut',
        "Toucher le capot d'un moteur dont l'isolant a fondu"
      ]
    })
  ]
});

M({
  id: 'maintenance',
  t: 'Mise en service, maintenance et dépannage',
  ic: 'wrench',
  col: '#5d4037',
  ep: 'EP2 · EP3',
  gens: [],
  panne: true,
  cours: `
# 1. Avant la mise en service : l'autocontrôle
On vérifie **hors tension** puis **sous tension**, dans cet ordre :
- 1. **Examen visuel** : conformité au plan, serrages, repérage, couleurs, sections et calibres, présence des protections, capots en place, IP adaptés, fixations, propreté.
- 2. **Essais hors tension** : **continuité** des conducteurs de protection (PE) et des liaisons équipotentielles ; **résistance d'isolement** (mégohmmètre 500 V, ≥ 0,5 MΩ) ; **résistance de la prise de terre** ; vérification de la **polarité** (l'interrupteur coupe bien la phase).
- 3. **Mise sous tension progressive** : général fermé, puis différentiels, puis les disjoncteurs **un par un**.
- 4. **Essais sous tension** : mesure de la tension, **test des différentiels** (bouton test + contrôleur), **ordre des phases** en triphasé, essais de **fonctionnement** de chaque circuit (allumages, prises, moteurs, sens de rotation).
- 5. **Rédiger le PV** (procès-verbal) / fiche d'essais avec les valeurs mesurées, et **expliquer au client** le fonctionnement (réception).

# 2. Les types de maintenance
|Type|Principe|Exemple|
|**Préventive systématique**|à intervalles fixes, selon un échéancier|resserrage annuel des connexions du tableau, remplacement des tubes tous les X ans|
|**Préventive conditionnelle**|déclenchée par une mesure ou un seuil|thermographie qui révèle un point chaud ; isolement qui baisse|
|**Corrective palliative**|**dépannage** provisoire pour remettre en marche vite|shunter provisoirement, appareil de secours|
|**Corrective curative**|**réparation** définitive|remplacer le câble abîmé|
|**Améliorative**|améliorer la sécurité ou les performances|remplacer par des LED, ajouter un parafoudre|
- La **GMAO** (gestion de la maintenance assistée par ordinateur) et le **carnet de maintenance** gardent l'historique.

# 3. La méthode de dépannage (6 étapes)
- 1. **Constater** et **s'informer** : écouter le client, noter les symptômes (quoi, quand, depuis quand, après quelle action ?). Reproduire le défaut si c'est sans danger.
- 2. **Analyser** : lire le schéma, émettre des **hypothèses** sur les causes possibles, de la plus probable à la moins probable.
- 3. **Localiser** : vérifier les hypothèses par des **mesures** (tension sous tension avec précautions, puis continuité / isolement **hors tension**). Méthode par **élimination** ou du **demi-circuit** (on coupe le problème en deux).
- 4. **Réparer** : après **consignation**, remplacer ou corriger l'élément défectueux, avec du matériel équivalent.
- 5. **Vérifier et remettre en service** : essais de fonctionnement et de sécurité.
- 6. **Rendre compte** : fiche d'intervention (défaut, cause, solution, pièces, temps), informer le client.

# 4. Diagnostiquer par les symptômes
|Symptôme|Cause probable|
|Le **disjoncteur saute immédiatement** au réarmement|**court-circuit** (phase-neutre) : vis dans un câble, fils inversés, appareil HS|
|Le **disjoncteur saute après un moment**|**surcharge** : trop d'appareils, calibre trop faible, appareil défaillant qui chauffe|
|Le **différentiel saute**|**défaut d'isolement / fuite à la terre** : humidité, appareil en défaut, neutre relié à la terre en aval, isolant abîmé|
|**Rien ne fonctionne** sur un circuit, protections enclenchées|**coupure** : fil coupé, connexion desserrée, borne oxydée, fusible fondu|
|La lampe ne s'allume pas mais il y a 230 V à la douille|**lampe HS** ou mauvais contact de douille|
|Le contacteur ne « colle » pas|bobine coupée, tension de bobine absente, **relais thermique déclenché (95-96 ouvert)**, bouton arrêt défectueux|
|Le moteur tourne à l'envers|**deux phases inversées** → permuter deux phases|
|Le moteur ronfle sans démarrer|**une phase manquante** (fusible fondu)|
|Le relais thermique déclenche souvent|moteur en surcharge, réglage trop bas, manque de phase|
|Échauffement, odeur de brûlé à une borne|**mauvais serrage** → consigner, resserrer ou remplacer|
|Le différentiel saute quand il pleut|défaut d'isolement sur un circuit extérieur (humidité)|

# 5. Localiser avec le multimètre
- **Sous tension** (EPI, habilitation BR) : suivre la tension de la source vers le récepteur. Là où la tension disparaît, le défaut est entre ce point et le précédent.
- **Hors tension** (après consignation) : mesurer la **continuité** des conducteurs et contacts (0 Ω = bon ; OL = coupé), l'**isolement** pour un défaut de fuite (on isole les circuits un par un).
- Différentiel qui saute : on déconnecte les circuits / appareils **un par un** jusqu'à trouver le coupable, puis mesure d'isolement.

# 6. La fiche d'intervention et la relation client
Elle contient : date, client, lieu, intervenant, symptôme, diagnostic, travaux réalisés, pièces remplacées, mesures relevées, temps passé, observations, signature du client. Elle sert de **preuve** et de **suivi**.
- Avec le client : se présenter, écouter, expliquer simplement, respecter les lieux (protections, propreté), rendre compte, conseiller.
`,
  gloss: [
    ['Autocontrôle', 'Vérification de son propre travail avant mise en service.'],
    ["PV d'essais", 'Procès-verbal où sont notées les mesures de mise en service.'],
    ['Maintenance préventive', 'Avant la panne : systématique (échéancier) ou conditionnelle (mesure).'],
    ['Maintenance corrective', 'Après la panne : palliative (dépannage) ou curative (réparation).'],
    ['Maintenance améliorative', "Améliorer sécurité ou performance d'un équipement."],
    ['Dépannage', 'Remise en état provisoire (maintenance palliative).'],
    ['Réparation', 'Remise en état définitive (maintenance curative).'],
    ['Hypothèse', "Cause possible d'une panne, à vérifier par mesure."],
    ['Méthode du demi-circuit', 'Couper la zone suspecte en deux pour localiser vite.'],
    ["Fiche d'intervention", 'Document qui trace la panne, la cause, les travaux.'],
    ['Thermographie', 'Caméra infrarouge qui révèle les points chauds.'],
    ['GMAO', 'Logiciel de gestion de la maintenance.']
  ],
  ex: [
    q(
      "Le disjoncteur saute dès qu'on le réarme. Cause la plus probable ?",
      ['Un court-circuit', 'Une surcharge légère', 'Un défaut de terre', 'Une lampe grillée'],
      ''
    ),
    q(
      'Le disjoncteur saute après 20 minutes de fonctionnement du radiateur et du four. Cause ?',
      ['Une surcharge', 'Un court-circuit franc', 'Une fuite à la terre', 'Un neutre coupé'],
      ''
    ),
    q(
      "Le différentiel 30 mA saute. On pense d'abord à :",
      [
        "Un défaut d'isolement / fuite à la terre",
        'Un court-circuit phase-neutre',
        'Une surcharge',
        'Une lampe grillée'
      ],
      ''
    ),
    q(
      "Un moteur triphasé tourne à l'envers. Que faire ?",
      [
        'Permuter deux phases',
        'Changer le relais thermique',
        'Inverser phase et neutre',
        'Changer le différentiel'
      ],
      ''
    ),
    q(
      "Quel est l'ordre correct des vérifications avant mise en service ?",
      [
        'Examen visuel, essais hors tension, essais sous tension',
        'Essais sous tension, examen visuel, isolement',
        'Isolement sous tension, puis visuel',
        'Test différentiel avant tout'
      ],
      ''
    ),
    q(
      "Remplacer un câble abîmé définitivement, c'est de la maintenance :",
      ['Corrective curative', 'Préventive systématique', 'Palliative', 'Améliorative'],
      ''
    ),
    q(
      "Resserrer les connexions du tableau chaque année, c'est de la maintenance :",
      ['Préventive systématique', 'Corrective', 'Palliative', 'Conditionnelle'],
      ''
    ),
    q(
      'Une caméra thermique montre un point chaud, on intervient : maintenance…',
      ['Préventive conditionnelle', 'Corrective curative', 'Systématique', 'Améliorative'],
      ''
    ),
    q(
      "Remplacer des tubes fluorescents par des LED pour économiser, c'est de la maintenance :",
      ['Améliorative', 'Palliative', 'Curative', 'Systématique'],
      ''
    ),
    q(
      'Le contacteur ne colle pas, le moteur ne démarre pas. Que vérifier en premier ?',
      [
        'Le contact 95-96 du relais thermique (déclenché ?)',
        'Le sens de rotation',
        'La couleur des fils',
        'Le différentiel type A'
      ],
      'Puis la tension aux bornes A1-A2 de la bobine.'
    ),
    q(
      'Pendant une recherche de panne sous tension, la tension disparaît entre deux points. Le défaut est :',
      ['Entre ces deux points', 'Dans le tableau', 'Au compteur', 'Après le récepteur'],
      ''
    ),
    q(
      'Quelle est la première étape de la méthode de dépannage ?',
      [
        "Constater et s'informer auprès du client",
        'Remplacer le disjoncteur',
        "Mesurer l'isolement",
        'Rédiger la facture'
      ],
      ''
    ),
    q(
      'Une borne noircie et une odeur de brûlé indiquent :',
      [
        'Un mauvais serrage (échauffement)',
        'Un manque de terre',
        'Un différentiel trop sensible',
        'Une lampe trop puissante'
      ],
      ''
    ),
    q(
      'Le test du différentiel se fait :',
      [
        'Sous tension, avec le bouton test et un contrôleur',
        'Hors tension au mégohmmètre',
        'Avec un VAT',
        'Au multimètre en ohm'
      ],
      ''
    ),
    q(
      "Que doit contenir la fiche d'intervention ?",
      [
        'Symptôme, diagnostic, travaux, pièces, mesures, temps, signature',
        'Seulement le prix',
        'Le numéro de série du multimètre',
        "Rien, c'est oral"
      ],
      ''
    ),

    vf(
      "On remet sous tension tous les disjoncteurs d'un coup lors de la première mise en service.",
      false,
      'Progressivement, un par un, pour repérer un défaut.'
    ),
    vf("La mesure d'isolement fait partie des essais hors tension.", true, ''),
    vf('Un dépannage provisoire est de la maintenance palliative.', true, ''),
    vf('On peut réparer sous tension pour gagner du temps.', false, 'On répare après consignation.'),
    vf('Un moteur qui ronfle sans démarrer peut avoir perdu une phase.', true, ''),
    vf(
      "La fiche d'intervention n'est utile que pour la facture.",
      false,
      "Elle sert de preuve et d'historique pour la maintenance."
    ),
    vf('Après une réparation, on vérifie le fonctionnement avant de partir.', true, ''),
    vf(
      "Un différentiel qui saute à chaque pluie peut indiquer un défaut d'isolement sur un circuit extérieur.",
      true,
      ''
    ),

    tr(
      'Les 3 temps de la vérification : examen [visuel], essais [hors] tension, essais [sous] tension.',
      ['thermique'],
      ''
    ),
    tr(
      'Disjoncteur qui saute tout de suite = [court-circuit] ; qui saute après un moment = [surcharge] ; différentiel qui saute = [fuite] à la terre.',
      ['lampe'],
      ''
    ),
    tr(
      'La maintenance [préventive] se fait avant la panne ; la maintenance [corrective] après.',
      ['améliorative'],
      ''
    ),
    tr("Moteur qui tourne à l'envers : on [permute] deux [phases].", ['coupe', 'neutres'], ''),

    rel('Relie le symptôme à sa cause probable', [
      ['Disjoncteur saute aussitôt', 'Court-circuit'],
      ['Disjoncteur saute après un moment', 'Surcharge'],
      ['Différentiel saute', "Défaut d'isolement"],
      ['Rien ne marche, protections OK', 'Coupure de conducteur'],
      ["Moteur à l'envers", '2 phases inversées'],
      ['Moteur qui ronfle', 'Phase manquante']
    ]),
    rel("Relie l'action au type de maintenance", [
      ['Resserrage annuel', 'Préventive systématique'],
      ['Intervention suite à thermographie', 'Préventive conditionnelle'],
      ['Remise en marche provisoire', 'Corrective palliative'],
      ['Remplacement définitif', 'Corrective curative'],
      ['Passage aux LED', 'Améliorative']
    ]),

    cw('Mots croisés : maintenance', [
      ['PREVENTIVE', 'Maintenance avant la panne'],
      ['CORRECTIVE', 'Maintenance après la panne'],
      ['DEPANNAGE', 'Remise en marche provisoire'],
      ['HYPOTHESE', 'Cause supposée à vérifier'],
      ['SURCHARGE', "Trop d'appareils sur un circuit"],
      ['ISOLEMENT', 'Se mesure hors tension'],
      ['AUTOCONTROLE', 'Vérifier son propre travail'],
      ['THERMOGRAPHIE', 'Elle détecte les points chauds']
    ]),

    er('Un disjoncteur qui saute immédiatement signale une {surcharge|court-circuit}.', ''),
    er("La mesure d'isolement se fait {sous tension|hors tension}.", ''),
    er('Le dépannage provisoire est de la maintenance {curative|palliative}.', ''),
    er("Pour un moteur qui tourne à l'envers, on {inverse phase et neutre|permute deux phases}.", ''),
    er('Lors de la mise en service, on enclenche les disjoncteurs {tous en même temps|un par un}.', ''),

    ord("Remets dans l'ordre la méthode de dépannage", [
      'Constater le défaut et questionner le client',
      'Analyser le schéma et émettre des hypothèses',
      'Localiser par des mesures',
      'Consigner puis réparer',
      'Vérifier et remettre en service',
      "Rendre compte (fiche d'intervention)"
    ]),
    ord("Remets dans l'ordre la mise en service d'un logement", [
      'Examen visuel',
      'Continuité des conducteurs de protection',
      "Mesure d'isolement",
      'Mesure de la résistance de terre',
      'Mise sous tension progressive',
      'Test des différentiels',
      'Essais de fonctionnement',
      "PV d'essais et explications au client"
    ]),
    tri('Essai hors tension ou sous tension ?', {
      'Hors tension': ['Continuité du PE', 'Isolement', 'Examen visuel', "Mesure de résistance d'une bobine"],
      'Sous tension': [
        'Test des différentiels',
        'Ordre des phases',
        'Fonctionnement des circuits',
        'Mesure de la tension aux prises'
      ]
    })
  ]
});
