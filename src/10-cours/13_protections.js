/**
 * Module : les protections électriques
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'protections',
  t: 'Les protections électriques',
  ic: 'shield',
  col: '#c62828',
  ep: 'EP1 · EP2 · EP3',
  gens: ['calibreDj'],
  cours: `
# 1. Les 3 dangers à protéger
|Défaut|Ce qui se passe|Protection|
|**Surcharge**|courant un peu trop fort trop longtemps (trop d'appareils)|déclencheur **thermique** (bilame), fusible|
|**Court-circuit**|phase et neutre (ou 2 phases) se touchent : courant énorme instantané|déclencheur **magnétique**, fusible|
|**Défaut d'isolement / fuite à la terre**|courant qui part par la masse ou une personne|dispositif **différentiel** (DDR) + prise de terre|
- Plus les **surtensions** (foudre, manœuvres) → **parafoudre**.

# 2. Le disjoncteur magnétothermique (divisionnaire)
- **Partie thermique** (bilame qui se courbe en chauffant) : coupe les **surcharges**, avec un retard d'autant plus court que la surcharge est forte.
- **Partie magnétique** (bobine) : coupe les **courts-circuits** quasi instantanément.
- Caractéristiques : **calibre In** (10, 16, 20, 32 A…), **courbe** de déclenchement, **pouvoir de coupure** (PdC, en kA : 3 kA, 4,5 kA, 6 kA, 10 kA), nombre de pôles (1P+N en logement).
|Courbe|Déclenchement magnétique|Usage|
|B|3 à 5 In|grandes longueurs de câble, générateurs|
|C|5 à 10 In|**usage courant, logement, tertiaire**|
|D|10 à 20 In|forts appels de courant : moteurs, transformateurs|
- Le pouvoir de coupure doit être ≥ au courant de court-circuit présumé au point d'installation.
> Le disjoncteur protège le **câble** : son calibre dépend de la **section** du conducteur. On ne met jamais un disjoncteur 32 A sur du 1,5 mm² !
- Il **coupe la phase et le neutre** (disjoncteur phase + neutre) ; le neutre est repéré **N** côté gauche en général.

# 3. Les fusibles
- Une cartouche dont le fil **fond** si le courant est trop fort. À remplacer après fonctionnement (même calibre !).
- **gG** (anciennement gI) : usage général, protège contre surcharges ET courts-circuits (câbles, circuits de distribution).
- **aM** (accompagnement moteur) : protège seulement contre les **courts-circuits** ; supporte les pointes de démarrage des moteurs. Toujours associé à un **relais thermique** qui gère les surcharges.
- En logement ancien : coupe-circuit à cartouche (10/16/20/32 A, tailles différentes pour éviter les erreurs).

# 4. Le dispositif différentiel (DDR)
- Il compare le courant qui **part** (phase) et celui qui **revient** (neutre) grâce à un **tore**. S'il manque du courant (fuite à la terre), il coupe.
- **Sensibilité IΔn** : **30 mA** = **haute sensibilité** = protection des **personnes** (obligatoire sur tous les circuits d'un logement). 300 mA : protection contre l'**incendie**. 500 mA : AGCP de branchement.
- Ne protège **pas** contre la surcharge ni le court-circuit (sauf **disjoncteur différentiel** qui combine les deux).
- **Interrupteur différentiel (ID)** : tête de rangée, protège un groupe de disjoncteurs. Calibre 25, 40 ou 63 A.
|Type|Détecte|Usage|
|AC|courants de défaut alternatifs|circuits courants (éclairage, prises…)|
|A|alternatif + composante continue pulsée|**plaque de cuisson, lave-linge**, recharge véhicule (selon config.)|
|F (ou Hpi, Si…)|A + hautes fréquences, immunité renforcée|congélateur, informatique, appareils à variateur|
|B|tous, y compris continu lisse|bornes de recharge (selon config.), onduleurs PV, tertiaire|
- On le teste avec le bouton **T** (test) chaque mois ; il doit déclencher.
! Un différentiel 30 mA ne protège pas d'un contact entre phase et neutre (le courant part et revient) : il ne protège que des fuites vers la terre.

# 5. Règles d'un tableau de logement (NF C 15-100)
- **Au moins 2 interrupteurs différentiels 30 mA**, dont **1 type A** (plaque, lave-linge…) ; les autres circuits sur type AC (ou A).
- **8 circuits maximum** par interrupteur différentiel.
- Calibre de l'ID : 25 A, 40 A ou 63 A selon le calcul et la surface (40 A et 63 A courants).
- **20 % de réserve** dans le tableau (modules libres).
- 1 disjoncteur = 1 circuit ; 1 circuit = 1 disjoncteur.
- Depuis l'édition 2024 (obligatoire au 1er septembre 2025) : **type F** en tête des circuits à **variateur de vitesse monophasé** (pompe à chaleur, climatisation, pompe de piscine). Le type F protège au moins aussi bien qu'un type A.

# 6. La prise de terre et les liaisons
- **Prise de terre** : piquet, boucle à fond de fouille (ceinturant les fondations, la meilleure solution en neuf). Résistance **R ≤ 100 Ω** pour un logement avec AGCP 500 mA (on vise le plus bas possible).
- Pourquoi 100 Ω ? La tension de contact ne doit pas dépasser **50 V** (locaux secs) : R ≤ 50 V / 0,5 A = 100 Ω.
- **Conducteur de terre** (prise de terre → borne principale de terre) : 16 mm² cuivre isolé minimum (25 mm² nu) ; il comporte une **barrette de mesure** démontable.
- **Conducteur principal de protection** (borne principale de terre → tableau) : relie la terre au répartiteur de terre du tableau (section minimale fixée par la norme selon l'installation ; on utilise couramment du 16 mm² en logement).
- **Liaison équipotentielle principale** : section au moins 6 mm² en cuivre.
- **Liaison équipotentielle principale (LEP)** : relie à la terre les canalisations métalliques (eau, gaz, chauffage) à l'entrée du bâtiment.
- **Liaison équipotentielle supplémentaire (LES)** : dans la salle de bain, relie les éléments conducteurs (baignoire métallique, canalisations) aux PE des circuits. 2,5 mm² si protégée mécaniquement, 4 mm² sinon.
- Conducteur de protection (PE) : **vert-jaune**, jamais coupé, jamais utilisé pour autre chose.

# 7. Classes de protection des appareils
|Classe|Protection|Symbole / repère|
|0|isolation principale seulement, pas de terre|**interdite** en France dans les installations neuves|
|I|isolation principale + **masse reliée à la terre** (fiche 2P+T)|symbole de terre|
|II|**double isolation**, pas de terre|double carré|
|III|alimenté en **TBTS** (≤ 50 V)|losange avec III|

# 8. Indices de protection IP et IK
- **IP XY** : 1er chiffre (0 à 6) = protection contre les **solides / poussières** (6 = étanche aux poussières) ; 2e chiffre (0 à 8) = protection contre l'**eau** (4 = projections, 5 = jets, 7 = immersion temporaire, 8 = immersion prolongée). X = non spécifié.
- **IK** (00 à 10) : résistance aux **chocs** mécaniques (IK10 = 20 joules, très résistant).
- Ex : IP44 = protégé contre corps > 1 mm et projections d'eau → extérieur abrité, salle de bain volume 2 (IPX4 minimum).

# 9. Parafoudre et sélectivité
- **Parafoudre** (type 2 dans le tableau) : écoule à la terre les surtensions dues à la foudre. Obligatoire dans certaines zones / situations (ligne aérienne, paratonnerre, zone à forte densité de foudroiement…), recommandé ailleurs. Raccordement le plus court possible (règle des 50 cm).
- Édition 2024 : courant nominal **In ≥ 5 kA** obligatoire ; conducteurs d'au moins **6 mm²** pour un parafoudre de type 2 en tête d'installation (16 mm² pour un type 1) ; parafoudre supplémentaire recommandé près d'un équipement à plus de **10 m** du tableau (30 m avant) ; s'il y a un parafoudre sur l'installation, il en faut aussi un sur la ligne de communication cuivre.
- **Sélectivité** : en cas de défaut, seul l'appareil **juste en amont** du défaut doit couper, pas toute l'installation. Ex : AGCP 500 mA sélectif « S » (retardé) en amont des ID 30 mA.
`,
  gloss: [
    ['Surcharge', 'Courant légèrement supérieur au nominal pendant longtemps.'],
    ['Court-circuit', 'Deux conducteurs actifs qui se touchent : courant très élevé.'],
    ["Défaut d'isolement", 'Une partie active touche une masse : le courant fuit vers la terre.'],
    ['Disjoncteur magnétothermique', 'Protège contre surcharge (thermique) et court-circuit (magnétique).'],
    ['Calibre (In)', "Courant nominal d'un disjoncteur : 10, 16, 20, 32 A…"],
    ['Pouvoir de coupure', "Courant de court-circuit maximal qu'un appareil peut couper, en kA."],
    ['Courbe C', 'Déclenchement magnétique entre 5 et 10 In, usage courant.'],
    ['Fusible gG', 'Fusible usage général : surcharges et courts-circuits.'],
    ['Fusible aM', 'Fusible accompagnement moteur : courts-circuits seulement.'],
    ['DDR', 'Dispositif différentiel résiduel : coupe en cas de fuite à la terre.'],
    ['30 mA', 'Sensibilité haute : protection des personnes.'],
    ['Interrupteur différentiel', 'Appareil de tête de rangée protégeant un groupe de circuits (8 max).'],
    ['Type A', 'Différentiel détectant aussi les composantes continues : plaque, lave-linge.'],
    ['Prise de terre', 'Électrode enterrée qui écoule les courants de défaut. ≤ 100 Ω en logement.'],
    ['LEP', 'Liaison équipotentielle principale : canalisations métalliques à la terre.'],
    ['LES', 'Liaison équipotentielle supplémentaire, dans la salle de bain.'],
    ['Classe II', 'Appareil à double isolation, sans fil de terre.'],
    ['IP', 'Indice de protection : solides (1er chiffre), eau (2e chiffre).'],
    ['IK', 'Indice de résistance aux chocs mécaniques (00 à 10).'],
    ['Parafoudre', 'Protège contre les surtensions dues à la foudre.'],
    ['Sélectivité', 'Seule la protection juste en amont du défaut doit déclencher.'],
    ['Bilame', 'Lame de 2 métaux qui se courbe en chauffant : partie thermique.']
  ],
  ex: [
    q(
      'Quelle partie du disjoncteur coupe un court-circuit ?',
      ['Le déclencheur magnétique', 'Le bilame thermique', 'Le tore différentiel', 'Le parafoudre'],
      ''
    ),
    q(
      'Quelle partie du disjoncteur coupe une surcharge ?',
      ['Le déclencheur thermique (bilame)', 'La bobine magnétique', 'Le tore', 'La barrette de terre'],
      ''
    ),
    q(
      'Quel dispositif protège les personnes contre les contacts indirects ?',
      ['Le différentiel 30 mA', 'Le disjoncteur 16 A', 'Le fusible aM', 'Le parafoudre'],
      'Associé à la prise de terre.'
    ),
    q('Quelle courbe de disjoncteur utilise-t-on en logement ?', ['C', 'D', 'Z', 'MA'], ''),
    q('Pour un moteur avec fort courant de démarrage, on choisit une courbe :', ['D', 'B', 'Z', 'A'], ''),
    q(
      'Un fusible aM protège contre :',
      ['Les courts-circuits seulement', 'Les surcharges seulement', 'Les fuites à la terre', 'La foudre'],
      "On l'associe à un relais thermique."
    ),
    q('Combien de circuits au maximum sous un interrupteur différentiel ?', ['8', '5', '12', 'Illimité'], ''),
    q(
      "Combien d'interrupteurs différentiels 30 mA au minimum dans un logement ?",
      ['2 (dont 1 type A)', '1', '3 type AC', 'Aucun si AGCP'],
      ''
    ),
    q(
      'Quel type de différentiel pour une plaque de cuisson ?',
      ['Type A', 'Type AC', 'Type S', 'Courbe D'],
      ''
    ),
    q(
      "La résistance de la prise de terre d'un logement doit être :",
      ['≤ 100 Ω', '≥ 100 Ω', '≤ 1 MΩ', 'Exactement 0 Ω'],
      'Avec un AGCP 500 mA : 50 V / 0,5 A = 100 Ω.'
    ),
    q('Un appareil à double isolation est de classe :', ['II', 'I', '0', 'III'], ''),
    q('Un appareil alimenté en TBTS est de classe :', ['III', 'II', 'I', '0'], ''),
    q(
      'Quelle classe est interdite dans les installations neuves ?',
      ['Classe 0', 'Classe I', 'Classe II', 'Classe III'],
      ''
    ),
    q(
      'Dans IP44, le 2e chiffre 4 signifie :',
      [
        "Protégé contre les projections d'eau",
        "Étanche à l'immersion",
        'Protégé contre la poussière',
        'Résiste aux chocs'
      ],
      ''
    ),
    q(
      "L'indice IK concerne :",
      ['La résistance aux chocs', "L'étanchéité à l'eau", 'La tension', 'La classe'],
      ''
    ),
    q('Le conducteur de protection (PE) est de couleur :', ['Vert-jaune', 'Bleu', 'Marron', 'Noir'], ''),
    q(
      'La LES se trouve principalement :',
      ['Dans la salle de bain', 'Au compteur', 'Dans le garage', 'Dans le tableau de communication'],
      ''
    ),
    q("Le pouvoir de coupure d'un disjoncteur s'exprime en :", ['kA', 'kW', 'mA', 'kV'], ''),
    q(
      'Une sensibilité de 300 mA protège surtout contre :',
      ["L'incendie", "L'électrocution", 'La surcharge', 'La foudre'],
      ''
    ),
    q(
      'Quel appareil protège contre la foudre ?',
      ['Le parafoudre', 'Le différentiel', 'Le fusible gG', 'Le contacteur'],
      ''
    ),
    q(
      'Un différentiel 30 mA protège-t-il si on touche à la fois la phase et le neutre (isolé du sol) ?',
      [
        'Non, le courant revient par le neutre',
        'Oui, toujours',
        'Seulement en type A',
        'Seulement en courbe C'
      ],
      'Aucun courant ne fuit vers la terre : rien à détecter.'
    ),
    q(
      'Le meilleur type de prise de terre en construction neuve est :',
      ['La boucle à fond de fouille', 'Un piquet de 50 cm', 'La canalisation de gaz', 'Le neutre'],
      'Utiliser une canalisation comme prise de terre est interdit.'
    ),

    vf(
      'Un interrupteur différentiel protège contre les courts-circuits.',
      false,
      'Il ne détecte que les fuites à la terre ; ce sont les disjoncteurs en aval qui protègent des surintensités.'
    ),
    vf("Le calibre du disjoncteur dépend de la section du câble qu'il protège.", true, ''),
    vf(
      'On peut remplacer un fusible fondu par un fusible de calibre supérieur.',
      false,
      'Jamais : le câble ne serait plus protégé.'
    ),
    vf("Le bouton test d'un différentiel doit le faire déclencher.", true, 'À faire tous les mois.'),
    vf(
      'Le conducteur vert-jaune peut servir de neutre si besoin.',
      false,
      'Interdit : il est réservé à la protection.'
    ),
    vf("Un appareil de classe II n'a pas besoin d'être relié à la terre.", true, ''),
    vf(
      "Le premier chiffre de l'IP concerne l'eau.",
      false,
      '1er chiffre = solides/poussières ; 2e chiffre = eau.'
    ),
    vf(
      'Un disjoncteur différentiel protège à la fois contre les fuites et les surintensités.',
      true,
      "Contrairement à l'interrupteur différentiel."
    ),
    vf(
      'Le parafoudre se raccorde avec des conducteurs les plus courts possibles.',
      true,
      'Règle des 50 cm max.'
    ),
    vf(
      'Un fusible aM utilisé seul protège un moteur contre les surcharges.',
      false,
      'Il faut lui associer un relais thermique.'
    ),
    vf('La sélectivité permet de ne couper que le circuit en défaut.', true, ''),

    tr(
      'Le disjoncteur magnétothermique protège contre les [surcharges] grâce au bilame et contre les [courts-circuits] grâce à la bobine.',
      ['fuites', 'foudre'],
      ''
    ),
    tr(
      "Le différentiel 30 mA protège les [personnes] ; le 300 mA protège contre l'[incendie].",
      ['moteurs', 'foudre'],
      ''
    ),
    tr(
      'Un appareil de classe [I] doit être relié à la terre ; un appareil de classe [II] a une double isolation.',
      ['III', '0'],
      ''
    ),
    tr(
      "Dans IP 65, le 6 indique une protection totale contre les [poussières] et le 5 contre les [jets] d'eau.",
      ['chocs', 'immersions'],
      ''
    ),
    tr(
      'Un interrupteur différentiel protège au maximum [8] circuits. Il faut au moins [2] interrupteurs différentiels par logement.',
      ['12', '5', '1'],
      ''
    ),
    tr(
      "La prise de terre d'un logement doit avoir une résistance inférieure ou égale à [100] Ω.",
      ['10', '1000'],
      ''
    ),
    tr(
      'Les fusibles [gG] servent aux usages généraux ; les fusibles [aM] accompagnent les moteurs.',
      ['AC', 'B'],
      ''
    ),

    rel('Relie le défaut à sa protection', [
      ['Surcharge', 'Déclencheur thermique'],
      ['Court-circuit', 'Déclencheur magnétique'],
      ['Fuite à la terre', 'Différentiel'],
      ['Surtension foudre', 'Parafoudre']
    ]),
    rel('Relie la courbe à son usage', [
      ['Courbe B', 'Grandes longueurs, générateurs'],
      ['Courbe C', 'Usage courant'],
      ['Courbe D', 'Moteurs, transformateurs']
    ]),
    rel('Relie la classe à sa description', [
      ['Classe 0', 'Isolation principale seule, interdite'],
      ['Classe I', 'Masse reliée à la terre'],
      ['Classe II', 'Double isolation'],
      ['Classe III', 'Alimentée en TBTS']
    ]),
    rel('Relie le type de différentiel au circuit', [
      ['Type AC', 'Éclairage, prises'],
      ['Type A', 'Plaque, lave-linge'],
      ['Type F', 'Congélateur, appareils à variateur'],
      ['Type B', 'Courants continus lisses (onduleurs, certaines bornes)']
    ]),

    cw('Mots croisés : protections', [
      ['DISJONCTEUR', 'Il protège le câble contre les surintensités'],
      ['FUSIBLE', 'Son fil fond'],
      ['DIFFERENTIEL', 'Il détecte les fuites de courant'],
      ['BILAME', 'Partie thermique du disjoncteur'],
      ['TERRE', 'Elle évacue les courants de défaut'],
      ['PARAFOUDRE', 'Contre la foudre'],
      ['SELECTIVITE', 'Seul le bon appareil coupe'],
      ['TORE', 'Anneau qui compare phase et neutre'],
      ['COURTCIRCUIT', 'Phase et neutre en contact direct']
    ]),

    er('Le différentiel 30 mA protège contre les {surcharges|fuites à la terre}.', ''),
    er('En logement, on utilise des disjoncteurs de courbe {D|C}.', ''),
    er('Un fusible aM protège un moteur contre {les surcharges|les courts-circuits}.', ''),
    er("La prise de terre d'un logement doit faire {plus de|au plus} 100 Ω.", ''),
    er('Un appareil de classe {III|II} possède une double isolation.', ''),
    er("On peut mettre jusqu'à {12|8} circuits sous un interrupteur différentiel.", ''),
    er("Dans IPX4, le chiffre 4 concerne la protection contre {les chocs|l'eau}.", ''),
    er('Le conducteur de protection est de couleur {bleue|vert-jaune}.', ''),

    tri('Quelle protection pour quel risque ?', {
      'Protection des personnes': [
        'Différentiel 30 mA',
        'Prise de terre',
        'Liaison équipotentielle',
        'Classe II'
      ],
      'Protection des biens / câbles': [
        'Disjoncteur 16 A',
        'Fusible gG',
        'Différentiel 300 mA (incendie)',
        'Parafoudre'
      ]
    }),
    tri("Classe l'appareil", {
      'Classe I (avec terre)': ['Lave-linge', 'Four', 'Chauffe-eau', 'Radiateur métallique'],
      'Classe II (double isolation)': [
        'Sèche-cheveux',
        'Perceuse portative',
        'Chargeur de téléphone',
        'Sèche-serviettes de salle de bain (volume 2)'
      ]
    }),
    ord('Classe ces sensibilités de la plus sensible à la moins sensible', [
      '10 mA',
      '30 mA',
      '300 mA',
      '500 mA',
      '1 A'
    ])
  ]
});
