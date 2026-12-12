/**
 * Modules : câbles et éclairage
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'cables',
  t: 'Conducteurs, câbles et canalisations',
  ic: 'cable',
  col: '#6d4c41',
  ep: 'EP1',
  gens: ['chute', 'sectionChoix'],
  cours: `
# 1. Conducteur, câble, cordon
- **Conducteur (ou fil)** : une âme (cuivre) + une enveloppe isolante. Ex : H07V-U.
- **Câble** : un ou plusieurs conducteurs isolés + une **gaine** de protection extérieure. Ex : U1000 R2V 3G2,5.
- **Cordon souple** : câble souple pour appareils mobiles. Ex : H05VV-F.
- Âme **rigide massive** (un seul brin, U), **rigide câblée** (plusieurs gros brins, R), **souple** (nombreux brins fins, K ou F).

# 2. Le code couleur (obligatoire)
|Conducteur|Couleur|
|Protection (PE, terre)|**vert-jaune** — exclusivement|
|Neutre (N)|**bleu clair** — réservé au neutre (s'il existe)|
|Phase (L)|toute autre couleur : **marron, noir, rouge, gris**…|
|Retours de commande / navettes|en pratique **orange, violet, noir**… (jamais bleu ni vert-jaune)|
! Le vert-jaune ne doit **jamais** servir à autre chose que la protection, même pour dépanner.

# 3. Lire une désignation harmonisée (ex. H07V-U)
|Position|Exemple|Signification|
|Type de norme|**H**|harmonisée européenne (**U** = norme française UTE ; **A** = type national reconnu)|
|Tension|**05** / **07**|300/500 V / 450/750 V|
|Isolant|**V**|PVC (**R** = caoutchouc, **X** = polyéthylène réticulé)|
|Gaine|**V** / **N**|PVC / polychloroprène (si gaine)|
|Âme|**-U / -R / -K / -F**|rigide massive / rigide câblée / souple pour installation fixe / souple pour cordon|
- **H07V-U** : conducteur rigide 1 brin, isolé PVC, 450/750 V. À tirer dans des conduits. Le plus courant.
- **H07V-R** : rigide multibrins (grosses sections). **H07V-K** : souple, pour tableaux et goulottes.
- **U1000 R2V** : câble rigide français 1 000 V, isolant polyéthylène réticulé (R), gaine PVC (V). Peut être posé apparent, enterré **sous fourreau**, en chemin de câble. Ex : U1000 R2V 3G6 = 3 conducteurs dont un vert-jaune (G), 6 mm².
- **H05VV-F** : cordon souple 300/500 V (rallonges, appareils).
- **H07RN-F** : câble souple caoutchouc, robuste, pour chantier et extérieur.
- Notation **3G2,5** : 3 conducteurs dont 1 vert-jaune, 2,5 mm². **3X2,5** : 3 conducteurs sans vert-jaune.

# 4. Section et calibre (cuivre, logement, NF C 15-100)
|Section|Disjoncteur max|Usage typique|
|1,5 mm²|16 A (ou 10 A)|éclairage, volets roulants, VMC, prises (8 max en 16 A)|
|2,5 mm²|20 A|prises (12 max), circuits spécialisés : lave-linge, lave-vaisselle, four, sèche-linge, chauffe-eau|
|4 mm²|25 A|appareils plus puissants|
|6 mm²|32 A|plaque de cuisson, cuisinière (monophasé)|
> Retiens le trio : **1,5 → 16 A ; 2,5 → 20 A ; 6 → 32 A**.

# 5. La chute de tension
Un long câble « mange » une partie de la tension : le récepteur reçoit moins de 230 V.
= ΔU = b × ρ × L × I × cos φ / S
- b = 2 en monophasé (aller-retour), b = 1 en triphasé ; ρ = 0,0225 Ω·mm²/m (cuivre en service) ; L en m (longueur du câble) ; S en mm².
= ΔU % = ΔU / U × 100
- Limites (installation alimentée par le réseau public BT) : **3 % pour l'éclairage**, **5 % pour les autres usages**.
- Si c'est trop : on **augmente la section**.
- Ex : 30 m de 2,5 mm², 16 A, cos φ = 1 → ΔU = 2 × 0,0225 × 30 × 16 / 2,5 = 8,64 V → 3,8 % (OK pour une prise, trop pour de l'éclairage).

# 6. Les canalisations
|Conduit|Signification|Usage|
|**ICTA**|Isolant Cintrable Transversalement Annelé|encastré dans les murs, cloisons, et **noyé dans le béton**|
|**ICA**|Isolant Cintrable Annelé|encastré en cloisons et doublages, **pas** noyé dans le béton|
|**IRL**|Isolant Rigide Lisse|pose **apparente** (garages, caves), avec colliers|
|Gaine préfilée|ICTA déjà équipée de fils|gain de temps|
- **Goulottes et moulures** : pose apparente en rénovation (un compartiment par type de circuit : fort et faible séparés).
- **Plinthes techniques**, **chemins de câbles** (tertiaire/industrie), **fourreaux TPC** (rouge pour l'électricité enterrée, avec grillage avertisseur rouge au-dessus).
- Taux de remplissage : les conducteurs ne doivent pas occuper plus d'environ **1/3** de la section du conduit (pour pouvoir tirer et remplacer les fils et limiter l'échauffement). Repères usuels : Ø16 → 3 × 1,5 mm² ; Ø20 → 3 × 2,5 mm² (ou 5 × 1,5) ; Ø25 → 3 × 6 mm².
- Les conduits doivent permettre de **remplacer les conducteurs** : les fils sont tirés avec un **tire-fil (aiguille)**.

# 7. Les connexions
- Toujours dans une **boîte** (de dérivation, d'encastrement, de raccordement) **accessible** et fermée par un couvercle. Jamais de connexion noyée dans le mur.
- Bornes à vis, **bornes automatiques** (type Wago), connecteurs à levier, **embouts de câblage** (obligatoires pour les fils souples dans les bornes à vis du tableau).
- Respecter la **longueur de dénudage** indiquée sur l'appareil (environ 8 à 12 mm) : pas de cuivre visible, pas d'isolant pincé.
- Boîtes d'encastrement : profondeur d'au moins **40 mm** (50 mm conseillés), fixées par griffes ou vis.
- Respecter le **couple de serrage** : un mauvais serrage = échauffement = incendie.

# 8. Fourreaux et réseaux enterrés
- Câble enterré (U1000 R2V) sous **fourreau TPC rouge**, à au moins 50 cm de profondeur (85 cm sous voie carrossable), avec un **grillage avertisseur rouge** environ 20 cm au-dessus.
- Couleurs de grillage : rouge = électricité, vert = télécom, jaune = gaz, bleu = eau.
`,
  gloss: [
    ['H07V-U', 'Conducteur rigide 1 brin, PVC, 450/750 V : le fil standard sous conduit.'],
    ['H07V-K', 'Conducteur souple pour câblage de tableaux et goulottes.'],
    ['U1000 R2V', 'Câble rigide 1 000 V, apparent ou enterré sous fourreau.'],
    ['H05VV-F', 'Cordon souple 300/500 V pour appareils mobiles.'],
    ['3G2,5', 'Câble de 3 conducteurs de 2,5 mm² dont un vert-jaune.'],
    ['ICTA', 'Conduit annelé, peut être noyé dans le béton.'],
    ['IRL', 'Tube rigide lisse pour la pose apparente.'],
    ['Goulotte', 'Canalisation apparente à couvercle, en rénovation.'],
    ['Chute de tension', "Perte de tension le long d'un câble : 3 % éclairage, 5 % autres."],
    ['Tire-fil', 'Aiguille servant à tirer les conducteurs dans les conduits.'],
    ['Embout de câblage', 'Manchon serti sur un conducteur souple avant serrage.'],
    ['Boîte de dérivation', 'Boîte accessible où se font les connexions.'],
    ['TPC', "Tube de protection des câbles enterrés (rouge pour l'électricité)."],
    ['Grillage avertisseur', "Treillis coloré posé au-dessus d'un réseau enterré."]
  ],
  ex: [
    q(
      'Quelle couleur est réservée au conducteur de protection ?',
      ['Vert-jaune', 'Bleu', 'Noir', 'Marron'],
      ''
    ),
    q('Quelle couleur est réservée au neutre ?', ['Bleu clair', 'Vert-jaune', 'Marron', 'Rouge'], ''),
    q(
      'Dans H07V-U, le « U » signifie :',
      ['Âme rigide massive (1 brin)', 'Usage universel', 'Norme UTE', 'Unipolaire souple'],
      ''
    ),
    q('Dans H07V-U, « 07 » signifie :', ['450/750 V', '7 mm²', '700 V continu', '7 brins'], ''),
    q('Quel câble peut être enterré sous fourreau ?', ['U1000 R2V', 'H07V-U', 'H05VV-F', 'H07V-K'], ''),
    q(
      'Que signifie 3G2,5 ?',
      [
        '3 conducteurs de 2,5 mm² dont un vert-jaune',
        '3 câbles de 2,5 m',
        '3 conducteurs sans terre',
        '2,5 conducteurs de 3 mm²'
      ],
      ''
    ),
    q(
      'Quelle section pour un circuit prises protégé en 20 A ?',
      ['2,5 mm²', '1,5 mm²', '1 mm²', '6 mm²'],
      ''
    ),
    q(
      'Quelle section pour une plaque de cuisson en 32 A monophasé ?',
      ['6 mm²', '2,5 mm²', '4 mm²', '1,5 mm²'],
      ''
    ),
    q('Quelle section pour un circuit éclairage ?', ['1,5 mm²', '2,5 mm²', '0,75 mm²', '6 mm²'], ''),
    q('Quel conduit peut être noyé dans le béton ?', ['ICTA', 'ICA', 'IRL', 'Goulotte'], ''),
    q(
      'Quel conduit utilise-t-on en pose apparente dans un garage ?',
      ['IRL', 'ICA', 'ICTA noyé', 'Fourreau TPC'],
      ''
    ),
    q("La chute de tension maximale pour l'éclairage est :", ['3 %', '5 %', '10 %', '1 %'], ''),
    q('La chute de tension maximale pour les autres usages est :', ['5 %', '3 %', '8 %', '15 %'], ''),
    q(
      'Si la chute de tension est trop forte, on :',
      [
        'Augmente la section',
        'Diminue la section',
        'Met un disjoncteur plus gros',
        'Change la couleur du fil'
      ],
      ''
    ),
    q(
      'Quel grillage avertisseur signale un câble électrique enterré ?',
      ['Rouge', 'Vert', 'Jaune', 'Bleu'],
      'Vert = télécom, jaune = gaz, bleu = eau.'
    ),
    q(
      'Où doivent se faire les connexions ?',
      ['Dans une boîte accessible', 'Dans le conduit', 'Noyées dans le plâtre', 'Derrière la plinthe'],
      ''
    ),
    q(
      'Un conducteur souple serré dans une borne à vis doit recevoir :',
      ['Un embout de câblage', 'Du ruban adhésif', 'De la soudure', 'Rien'],
      ''
    ),
    q(
      "Quelle est la profondeur minimale d'une boîte d'encastrement ?",
      ['40 mm', '10 mm', '20 mm', '100 mm'],
      ''
    ),
    q(
      'Le conducteur H07V-K est :',
      ['Souple', 'Rigide massif', 'Un câble enterrable', 'Un cordon de rallonge'],
      ''
    ),
    q(
      "Les conducteurs ne doivent pas occuper plus de quelle part de la section d'un conduit ?",
      ['Environ 1/3', 'La totalité', '1/10', '3/4'],
      ''
    ),

    vf(
      "Le vert-jaune peut servir de phase s'il n'y a plus d'autre fil.",
      false,
      'Jamais : il est réservé exclusivement à la protection.'
    ),
    vf('Une phase peut être de couleur bleue.', false, 'Le bleu est réservé au neutre.'),
    vf(
      'Le H07V-U peut être posé directement dans le plâtre sans conduit.',
      false,
      'Ce conducteur sans gaine doit être sous conduit, goulotte ou moulure.'
    ),
    vf('Le U1000 R2V est un câble (il a une gaine).', true, ''),
    vf(
      "On peut faire une connexion à l'intérieur d'un conduit.",
      false,
      'Toujours dans une boîte accessible.'
    ),
    vf('La chute de tension augmente avec la longueur du câble.', true, ''),
    vf(
      'Un circuit prises en 1,5 mm² peut être protégé par un disjoncteur 16 A.',
      true,
      'Avec 8 prises maximum (NF C 15-100 version 2024).'
    ),
    vf(
      'Un circuit de 2,5 mm² peut être protégé par un disjoncteur 32 A.',
      false,
      '20 A maximum : sinon le câble surchauffe sans que le disjoncteur coupe.'
    ),
    vf(
      "L'ICA peut être noyé dans une dalle béton.",
      false,
      "Seul l'ICTA (transversalement annelé, plus résistant à l'écrasement) le peut."
    ),
    vf(
      'Les courants forts et les courants faibles doivent être séparés dans une goulotte.',
      true,
      'Compartiments distincts.'
    ),

    tr(
      'Le conducteur de protection est [vert-jaune], le neutre est [bleu], la phase est par exemple [marron].',
      ['blanc'],
      ''
    ),
    tr(
      'Dans H07V-U : H = [harmonisé], 07 = [450/750] V, V = isolant [PVC], U = âme [rigide] massive.',
      ['souple', '300/500', 'caoutchouc'],
      ''
    ),
    tr(
      "Un circuit 20 A se câble en [2,5] mm² ; un circuit 16 A d'éclairage en [1,5] mm² ; une plaque 32 A en [6] mm².",
      ['4', '10'],
      ''
    ),
    tr(
      "La chute de tension ne doit pas dépasser [3] % pour l'éclairage et [5] % pour les autres usages.",
      ['10', '1'],
      ''
    ),
    tr('Le conduit [ICTA] peut être noyé dans le béton ; le tube [IRL] sert en pose apparente.', ['ICA'], ''),
    tr(
      'Un câble enterré passe dans un fourreau [rouge] avec un grillage avertisseur [rouge] au-dessus.',
      ['vert', 'bleu'],
      ''
    ),

    rel('Relie la désignation à sa description', [
      ['H07V-U', 'Fil rigide 1 brin sous conduit'],
      ['H07V-K', 'Fil souple de tableau'],
      ['U1000 R2V', 'Câble rigide enterrable sous fourreau'],
      ['H05VV-F', "Cordon souple d'appareil"],
      ['H07RN-F', 'Câble souple caoutchouc de chantier']
    ]),
    rel('Relie la section au calibre maximal', [
      ['1,5 mm²', '16 A'],
      ['2,5 mm²', '20 A'],
      ['4 mm²', '25 A'],
      ['6 mm²', '32 A']
    ]),
    rel('Relie le grillage avertisseur au réseau', [
      ['Rouge', 'Électricité'],
      ['Vert', 'Télécommunications'],
      ['Jaune', 'Gaz'],
      ['Bleu', 'Eau potable']
    ]),

    cw('Mots croisés : câbles et conduits', [
      ['GOULOTTE', 'Canalisation apparente à couvercle'],
      ['NEUTRE', 'Son fil est bleu'],
      ['PHASE', 'Son fil peut être marron, noir ou rouge'],
      ['SECTION', "Elle s'exprime en mm²"],
      ['GAINE', "Enveloppe extérieure d'un câble"],
      ['EMBOUT', 'Se sertit sur un fil souple'],
      ['DERIVATION', "Boîte où l'on fait les connexions"],
      ['FOURREAU', 'Tube pour câble enterré'],
      ['AIGUILLE', 'Autre nom du tire-fil']
    ]),

    er('Le conducteur neutre est de couleur {vert-jaune|bleue}.', ''),
    er('Le H07V-U est un conducteur {souple|rigide}.', ''),
    er('Une prise sur un circuit 20 A se câble en {1,5 mm²|2,5 mm²}.', ''),
    er('Le conduit {IRL|ICTA} peut être noyé dans le béton.', ''),
    er("La chute de tension pour l'éclairage est limitée à {5 %|3 %}.", ''),
    er('Pour réduire une chute de tension, on {diminue|augmente} la section.', ''),
    er("Dans 3G1,5, la lettre G indique la présence d'un conducteur {bleu|vert-jaune}.", ''),

    tri('Couleur autorisée pour une phase ?', {
      'Autorisée pour une phase': ['Marron', 'Noir', 'Rouge', 'Gris', 'Orange'],
      'Interdite pour une phase': ['Vert-jaune', 'Bleu clair']
    }),
    tri('Pose encastrée ou apparente ?', {
      Encastrée: ['ICTA', 'ICA', 'Gaine préfilée', "Boîte d'encastrement"],
      Apparente: ['IRL', 'Goulotte', 'Moulure', 'Chemin de câbles', 'Plinthe technique']
    }),
    ord("Remets dans l'ordre le raccordement d'un fil dans une borne", [
      'Couper à la bonne longueur',
      'Dénuder à la longueur indiquée (8 à 12 mm)',
      'Sertir un embout si le fil est souple',
      'Insérer le fil à fond dans la borne',
      'Serrer au bon couple',
      'Tirer légèrement pour vérifier le maintien'
    ]),
    num(
      'Calcule la chute de tension (en V) : monophasé, 25 m de 1,5 mm², I = 10 A, cos φ = 1, ρ = 0,0225.',
      7.5,
      'V',
      0.02,
      "ΔU = 2 × 0,0225 × 25 × 10 / 1,5 = 7,5 V, soit 3,3 % : trop pour de l'éclairage !"
    )
  ]
});

M({
  id: 'eclairage',
  t: "Montages d'éclairage et lampes",
  ic: 'bulb',
  col: '#fbc02d',
  ep: 'EP1 · EP2 · EP3',
  gens: ['lumen'],
  wiring: [
    'sa',
    'da',
    'vv',
    'perm',
    'sav',
    'sa2',
    'tl',
    'tl3',
    'minu',
    'det',
    'pc',
    'prise',
    'repiq',
    'etoile'
  ],
  cours: `
# 1. Simple allumage (SA)
**But** : commander un ou plusieurs points lumineux depuis **un seul endroit**.
- Matériel : 1 interrupteur simple (1 contact, bornes L et 1).
- La **phase** arrive sur l'interrupteur, le **retour** (fil de couleur) va à la lampe ; le **neutre** va directement à la lampe ; la **terre** au luminaire (s'il est de classe I).
> L'interrupteur coupe **toujours la phase**, jamais le neutre : lampe éteinte = douille hors tension.

# 2. Double allumage (DA)
**But** : commander **deux** points lumineux (ou 2 groupes) séparément depuis un même endroit.
- Matériel : 1 interrupteur double allumage (1 borne commune L, 2 sorties).
- 2 retours : un par lampe. Ex : lustre à 2 allumages, salle de bain.

# 3. Va-et-vient (VV)
**But** : commander un point lumineux depuis **deux endroits** (couloir, escalier, chambre).
- Matériel : 2 interrupteurs va-et-vient. Chacun a **3 bornes** : 1 **commun** (L ou C) et 2 **navettes**.
- Câblage : phase → commun du VV1 ; 2 navettes reliant VV1 et VV2 ; commun du VV2 → lampe ; neutre → lampe.
- Chaque manœuvre d'un des deux inverseurs change l'état de la lampe.

# 4. Permutateur
**But** : ajouter un ou plusieurs points de commande à un va-et-vient (3 endroits ou plus).
- Le permutateur (4 bornes) se place **entre les deux va-et-vient**, sur les navettes. Il croise ou décroise les navettes.
- Au-delà de 3 points, on préfère le **télérupteur**.

# 5. Télérupteur (TL)
**But** : commander un éclairage depuis **3 endroits ou plus**, avec des **boutons poussoirs** (BP) câblés en **parallèle**.
- Le télérupteur est un relais « bistable » : chaque **impulsion** sur un BP alimente sa **bobine** (A1-A2) et fait changer l'état de son contact (fermé ↔ ouvert). Le contact reste dans sa position jusqu'à l'impulsion suivante.
- Circuit de **commande** : phase → BP (en parallèle) → bobine A1 ; A2 → neutre.
- Circuit de **puissance** : phase → contact du TL (bornes 1-2) → lampes → neutre.
- Bobine en 230 V ou en **TBT** (8, 12, 24 V) via un transformateur, pour plus de sécurité.
- Avantages : nombre de points de commande illimité, peu de fils (2 vers chaque BP), boutons lumineux possibles.

# 6. Minuterie
**But** : allumer un éclairage pendant une **durée réglable** puis l'éteindre automatiquement (cages d'escalier, parties communes, caves).
- Commandée par des **BP en parallèle**. Durée réglable (de 30 s à quelques minutes), **préavis d'extinction** possible (clignotement).
- **Minuterie 3 fils** : les BP sont alimentés par la phase et ramènent l'ordre à la minuterie. **4 fils** : circuit de commande séparé, permet des BP lumineux et un câblage plus souple.
- Souvent une position **marche forcée** (éclairage permanent pour l'entretien).

# 7. Autres commandes
- **Détecteur de mouvement** (infrarouge passif) : allume quand il détecte une présence, avec réglage de la durée et du seuil de luminosité (crépusculaire). Extérieur, couloirs, WC.
- **Interrupteur crépusculaire** : allume à la tombée de la nuit (cellule photoélectrique).
- **Interrupteur horaire programmable** : allume / coupe selon un programme (heures, jours).
- **Variateur** : règle la luminosité. Il faut des lampes **dimmables** (compatibles).
- **Interrupteur à voyant** : voyant lumineux qui indique l'état ou permet de repérer l'interrupteur dans le noir.
- **Prise commandée** : une prise alimentée par un interrupteur (lampe de chevet, lampadaire). Elle compte dans le circuit éclairage.

# 8. Les lampes
|Lampe|Principe|À savoir|
|Incandescence|filament chauffé|très mauvais rendement (≈ 5 % de lumière), retirée de la vente|
|Halogène|filament + gaz halogène|meilleure que l'incandescence, chauffe beaucoup|
|Fluocompacte / tube fluorescent|décharge dans un gaz + poudre fluorescente|contient du **mercure** → recyclage obligatoire ; ballast + starter ou ballast électronique|
|LED|semi-conducteur qui émet de la lumière|meilleur rendement, très longue durée de vie (25 000 h et plus), allumage instantané|
- **Température de couleur** en kelvins : 2 700 K = blanc chaud (salon) ; 4 000 K = blanc neutre (bureau, cuisine) ; 6 500 K = blanc froid (lumière du jour).
- **IRC** (indice de rendu des couleurs) : sur 100, plus il est élevé, plus les couleurs sont fidèles (> 80 en logement).
|Culot|Description|
|E27|vis Edison 27 mm (le classique)|
|E14|petite vis 14 mm (lustres, bougies)|
|B22|baïonnette 22 mm|
|GU10|2 ergots, spot 230 V|
|GU5.3|2 broches fines, spot 12 V (MR16)|
|G9|2 petites boucles, 230 V|
|G13|2 broches, tube fluorescent T8|
|R7s|crayon halogène (lampadaire)|
`,
  gloss: [
    ['Simple allumage', '1 point de commande, 1 ou plusieurs lampes allumées ensemble.'],
    ['Double allumage', '2 commandes séparées depuis un même endroit.'],
    ['Va-et-vient', "Commande d'une lampe depuis 2 endroits."],
    ['Navette', 'Fil reliant les 2 va-et-vient entre eux.'],
    ['Permutateur', 'Ajoute un 3e point de commande entre 2 va-et-vient.'],
    ['Télérupteur', 'Relais bistable commandé par impulsions sur des BP en parallèle.'],
    ['Bouton poussoir', "Contact qui ne reste fermé que pendant l'appui."],
    ['Minuterie', "Allume l'éclairage pendant une durée réglable."],
    ['Détecteur de mouvement', "Allume lors d'une présence (infrarouge passif)."],
    ['Variateur', "Règle l'intensité lumineuse (lampes dimmables)."],
    ['Prise commandée', "Prise alimentée par l'intermédiaire d'un interrupteur."],
    ['Culot E27', 'Culot à vis Edison de 27 mm.'],
    ['GU10', 'Culot à 2 ergots pour spot 230 V.'],
    ['Température de couleur', 'En kelvins : 2 700 K chaud, 6 500 K froid.'],
    ['IRC', 'Indice de rendu des couleurs, sur 100.'],
    ['Retour', "Fil qui revient de l'interrupteur vers la lampe."]
  ],
  ex: [
    q(
      'Quel montage pour commander une lampe depuis 2 endroits ?',
      ['Va-et-vient', 'Simple allumage', 'Double allumage', 'Prise commandée'],
      ''
    ),
    q(
      'Quel montage pour commander une lampe depuis 5 endroits ?',
      ['Télérupteur', 'Va-et-vient', 'Double allumage', 'Simple allumage'],
      'Au-delà de 3 points, le télérupteur est la solution.'
    ),
    q(
      "Quel conducteur l'interrupteur doit-il couper ?",
      ['La phase', 'Le neutre', 'La terre', 'Les deux'],
      ''
    ),
    q('Combien de bornes a un interrupteur va-et-vient ?', ['3', '2', '4', '5'], '1 commun + 2 navettes.'),
    q('Combien de bornes a un permutateur ?', ['4', '3', '2', '6'], ''),
    q(
      'Où se place le permutateur ?',
      [
        'Entre les deux va-et-vient, sur les navettes',
        'Avant le premier va-et-vient',
        'Après la lampe',
        'Dans le tableau'
      ],
      ''
    ),
    q(
      "Les boutons poussoirs d'un télérupteur sont câblés en :",
      ['Parallèle', 'Série', 'Étoile', 'Triangle'],
      "N'importe quel BP doit pouvoir envoyer l'impulsion."
    ),
    q(
      "Les bornes de la bobine d'un télérupteur sont repérées :",
      ['A1 et A2', '1 et 2', 'L et N', '13 et 14'],
      ''
    ),
    q(
      'Quel appareil allume un éclairage pendant un temps réglable ?',
      ['La minuterie', 'Le télérupteur', 'Le variateur', 'Le va-et-vient'],
      ''
    ),
    q(
      "Une lampe doit être compatible avec un variateur. On dit qu'elle est :",
      ['Dimmable', 'Classe II', 'Halogène', 'E27'],
      ''
    ),
    q(
      'Quelle lampe contient du mercure ?',
      ['Fluocompacte', 'LED', 'Halogène', 'Incandescence'],
      "D'où le recyclage obligatoire."
    ),
    q('Quelle lampe a le meilleur rendement ?', ['LED', 'Incandescence', 'Halogène', 'Toutes pareilles'], ''),
    q('Un culot à vis de 27 mm se note :', ['E27', 'B22', 'GU10', 'G9'], ''),
    q('Un spot 230 V à 2 ergots a un culot :', ['GU10', 'E14', 'GU5.3', 'R7s'], ''),
    q('Une lumière blanc chaud correspond environ à :', ['2 700 K', '6 500 K', '10 000 K', '500 K'], ''),
    q(
      'Combien de retours pour un double allumage ?',
      ['2', '1', '3', '0'],
      'Un retour par lampe (ou groupe).'
    ),
    q(
      'Quel appareil allume à la tombée de la nuit ?',
      ["L'interrupteur crépusculaire", 'Le télérupteur', 'Le permutateur', 'Le délesteur'],
      ''
    ),
    q(
      'Dans un télérupteur, que se passe-t-il quand on relâche le bouton ?',
      [
        'Le contact reste dans sa nouvelle position',
        "La lampe s'éteint",
        'La lampe clignote',
        'Le disjoncteur saute'
      ],
      "C'est un relais bistable."
    ),

    vf(
      'Un interrupteur peut couper le neutre à la place de la phase.',
      false,
      'La douille resterait sous tension : danger.'
    ),
    vf('Dans un va-et-vient, la phase arrive sur le commun du premier interrupteur.', true, ''),
    vf('Les navettes relient les deux va-et-vient.', true, ''),
    vf('Un télérupteur peut avoir une bobine en 12 V.', true, 'Bobine TBT avec transformateur : plus sûr.'),
    vf("Les boutons poussoirs d'un télérupteur se câblent en série.", false, 'En parallèle.'),
    vf("Une LED dure beaucoup plus longtemps qu'une lampe à incandescence.", true, ''),
    vf('Une prise commandée par interrupteur compte dans le circuit éclairage.', true, ''),
    vf('Un détecteur de mouvement fonctionne souvent par infrarouge passif.', true, ''),
    vf("La température de couleur s'exprime en lux.", false, 'En kelvins (K).'),
    vf(
      'On peut jeter un tube fluorescent avec les ordures ménagères.',
      false,
      'Il contient du mercure : collecte spécifique.'
    ),

    tr(
      'Le va-et-vient permet de commander une lampe depuis [deux] endroits. Chaque interrupteur a un [commun] et deux [navettes].',
      ['trois', 'neutres'],
      ''
    ),
    tr(
      'Le télérupteur est commandé par des [boutons poussoirs] montés en [parallèle] ; sa bobine est repérée [A1]-[A2].',
      ['interrupteurs', 'série', '13', '14'],
      ''
    ),
    tr(
      "L'interrupteur doit toujours couper la [phase]. Le [neutre] va directement à la lampe.",
      ['terre'],
      ''
    ),
    tr(
      'Pour 3 points de commande, on ajoute un [permutateur] entre les deux va-et-vient.',
      ['télérupteur', 'variateur'],
      ''
    ),
    tr(
      "La [minuterie] éteint automatiquement l'éclairage après une durée réglable ; le [variateur] règle la luminosité.",
      ['télérupteur'],
      ''
    ),
    tr('Le culot [E27] est une vis de 27 mm ; le culot [B22] est une baïonnette.', ['GU10', 'G9'], ''),

    rel('Relie le besoin au montage', [
      ['1 lampe, 1 endroit', 'Simple allumage'],
      ['2 lampes séparées, 1 endroit', 'Double allumage'],
      ['1 lampe, 2 endroits', 'Va-et-vient'],
      ['1 lampe, 3 endroits', 'Va-et-vient + permutateur'],
      ['1 lampe, 6 endroits', 'Télérupteur'],
      ["Escalier d'immeuble", 'Minuterie']
    ]),
    rel('Relie le culot à sa description', [
      ['E27', 'Grosse vis'],
      ['E14', 'Petite vis'],
      ['B22', 'Baïonnette'],
      ['GU10', '2 ergots, spot 230 V'],
      ['G13', 'Tube fluorescent'],
      ['R7s', 'Crayon halogène']
    ]),
    rel("Relie la température de couleur à l'ambiance", [
      ['2 700 K', 'Blanc chaud, salon'],
      ['4 000 K', 'Blanc neutre, bureau'],
      ['6 500 K', 'Blanc froid, lumière du jour']
    ]),

    cw('Mots croisés : éclairage', [
      ['VAETVIENT', 'Montage à deux points de commande'],
      ['NAVETTE', 'Fil entre deux va-et-vient'],
      ['PERMUTATEUR', 'Ajoute un point de commande'],
      ['TELERUPTEUR', 'Relais commandé par impulsions'],
      ['POUSSOIR', 'Bouton qui ne reste pas enfoncé'],
      ['MINUTERIE', 'Elle éteint toute seule'],
      ['VARIATEUR', 'Il règle la luminosité'],
      ['CULOT', 'Partie de la lampe qui se visse'],
      ['DIMMABLE', 'Lampe compatible variateur']
    ]),

    er('Pour commander une lampe de deux endroits, on utilise un {double allumage|va-et-vient}.', ''),
    er("L'interrupteur doit couper {le neutre|la phase}.", ''),
    er("Les boutons poussoirs d'un télérupteur sont montés en {série|parallèle}.", ''),
    er('Le permutateur possède {3|4} bornes.', ''),
    er('Une lampe fluocompacte contient du {plomb|mercure} : on la recycle.', ''),
    er('Le culot {E27|GU10} est utilisé pour les spots 230 V à ergots.', ''),
    er(
      "Un éclairage de cage d'escalier qui s'éteint seul est commandé par {un télérupteur|une minuterie}.",
      ''
    ),

    ord("Remets dans l'ordre le câblage d'un va-et-vient (en suivant le courant)", [
      'Disjoncteur (phase)',
      'Commun du va-et-vient n°1',
      'Navettes',
      'Commun du va-et-vient n°2',
      'Lampe',
      'Retour au neutre'
    ]),
    ord("Remets dans l'ordre le fonctionnement d'un télérupteur", [
      'Appui sur un bouton poussoir',
      'La bobine A1-A2 est alimentée',
      "Le contact du télérupteur change d'état",
      "La lampe s'allume",
      "Nouvel appui : le contact s'ouvre et la lampe s'éteint"
    ]),
    tri('Interrupteur ou bouton poussoir ?', {
      'Interrupteur (reste en position)': [
        'Simple allumage',
        'Va-et-vient',
        'Double allumage',
        'Permutateur'
      ],
      'Bouton poussoir (impulsion)': [
        'Télérupteur',
        'Minuterie',
        'Sonnette',
        'Commande de volet roulant (montée/descente)'
      ]
    })
  ]
});
