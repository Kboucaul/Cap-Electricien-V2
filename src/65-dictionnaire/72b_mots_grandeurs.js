/**
 * Dictionnaire : les grandeurs, les lois et le courant alternatif
 *
 * Une fiche = un bloc. @ nom | autres formes, + définition, + comment ça marche, + où on le trouve, * valeurs,
 * ! pièges, ~ à ne pas confondre, > mots voisins, : liens choisis (an:, fi:, ap:, tp:, mm:, ge:, cs:, to:outil).
 * Une forme précédée de ° se cherche mais ne se transforme pas en lien dans les textes.
 */
dico(
  'gran',
  `
@Tension|tension électrique,différence de potentiel,voltage
= La « pression » électrique entre deux points. Elle se note U et se mesure en volts (V).
? Compare avec l'eau : la tension, c'est la différence de hauteur entre deux bassins. Sans différence de hauteur, l'eau ne coule pas. Sans tension, pas de courant.
? Une tension se mesure toujours entre deux points. Dire « il y a 230 V sur ce fil » veut dire : entre ce fil et le neutre, ou entre ce fil et la terre.
+ Elle existe même si rien ne marche : une prise vide a ses 230 V, prêts à pousser un courant.
* Entre phase et neutre : 230 V
* Entre deux phases : 400 V
* Limites acceptées au compteur : 207 à 253 V (230 V à ± 10 %)
! Un fil sous tension ne se voit pas, ne s'entend pas, ne chauffe pas. Seul un VAT dit s'il est mort.
~ Intensité : la tension pousse, l'intensité est ce qui passe.
> Intensité, Résistance, Loi d'Ohm, Tension simple, VAT
: an:tension an:mesurer mm:0
@Intensité|courant électrique,ampérage,°courant,°ampère
= Le débit du courant : la quantité d'électricité qui passe chaque seconde dans un fil. Elle se note I et se mesure en ampères (A).
? C'est le débit d'un tuyau. Il dépend de la pression (la tension) et de ce qui freine (la résistance) : I = U ÷ R.
? C'est l'appareil branché qui décide du courant. La prise propose 230 V ; un chargeur prend 0,1 A, un four 13 A, sur la même prise.
+ C'est elle qui chauffe les fils, fait tomber les disjoncteurs et blesse le corps.
* Ampoule LED de 10 W : environ 0,04 A
* Radiateur de 2 000 W : 8,7 A
* Plaque de cuisson : jusqu'à 32 A
! Un ampèremètre se met en série, jamais entre phase et neutre : ce serait un court-circuit franc.
~ Calibre : le calibre est le courant que l'appareil accepte, l'intensité est celui qui passe vraiment.
> Tension, Puissance, Pince ampèremétrique, Surcharge
: an:tension an:ampere ap:pince
@Résistance|résistance électrique,°ohm
= Ce qui freine le courant. Elle se note R et se mesure en ohms (Ω).
? Tout matériau freine un peu : le cuivre presque pas, l'air énormément. Dans un radiateur, la résistance est voulue : elle transforme tout le courant en chaleur.
? Un fil résiste plus s'il est long, et moins s'il est gros : R = ρ × L ÷ S.
* 100 m de cuivre en 2,5 mm² : environ 0,7 Ω
* Radiateur de 2 000 W sous 230 V : 26,5 Ω
* Isolant en bon état : plusieurs millions d'ohms (MΩ)
! On mesure une résistance hors tension, et un fil débranché : sinon le courant fait le tour par un autre chemin et la valeur est fausse.
~ Résistance d'isolement : elle doit être énorme, celle d'un fil doit être minuscule.
> Loi d'Ohm, Résistivité, Continuité, Effet Joule
: an:ohm an:resfil an:continuite
@Loi d'Ohm|loi d'ohm
= La relation entre les trois grandeurs de base : U = R × I.
? Elle se lit dans les trois sens. Tu cherches le courant : I = U ÷ R. Tu cherches la résistance : R = U ÷ I.
? À résistance égale, si la tension double, le courant double. À tension égale, si la résistance devient presque nulle, le courant explose : c'est le court-circuit.
+ Elle sert tous les jours : calculer un courant de défaut, vérifier la résistance d'un chauffe-eau, comprendre un choc électrique.
* 230 V sur 46 Ω : 230 ÷ 46 = 5 A
* 230 V sur un corps de 1 000 Ω : 0,23 A, largement mortel
! En alternatif, avec un moteur ou une bobine, R ne suffit plus : on utilise l'impédance Z.
> Tension, Intensité, Résistance, Impédance
: an:ohm to:t-calc tp:pla1
@Puissance|puissance électrique,°watt,°kW
= Ce qu'un appareil consomme à chaque instant. Elle se note P et se mesure en watts (W).
? P = U × I pour tout ce qui chauffe ou éclaire simplement. Avec un moteur, on ajoute le cos φ : P = U × I × cos φ.
? La formule sert surtout à l'envers : I = P ÷ U. Elle donne le courant, donc la section du fil et le calibre du disjoncteur.
* 1 kW sous 230 V : 4,35 A
* 16 A sous 230 V : 3 680 W au maximum
* 20 A sous 230 V : 4 600 W au maximum
! Les puissances s'additionnent, même entre appareils de pièces différentes, si elles sont sur le même circuit.
~ Énergie : la puissance est une vitesse, l'énergie est la distance parcourue.
> Énergie, Puissance apparente, Cos φ, Puissance souscrite
: an:puissance an:plaque
@Énergie|kilowattheure,énergie électrique,kWh,Wh
= La puissance multipliée par la durée : E = P × t. C'est ce que compte le compteur et ce qu'on paie, en kilowattheures (kWh).
? Un appareil de 1 000 W pendant 1 heure a consommé 1 kWh. Un appareil de 100 W pendant 10 heures aussi.
* 1 kWh = 1 000 Wh = 3 600 000 joules
* Box internet de 10 W toute l'année : 88 kWh
* Chauffe-eau de 200 L : souvent plus de 2 000 kWh par an
! Les kW et les kWh se mélangent facilement. kW : combien à l'instant. kWh : combien au total.
~ Puissance : une bouilloire est puissante (2 000 W) mais consomme peu, car elle marche trois minutes.
> Puissance, Linky, Heures creuses, Rendement
: an:energie tp:cli1
@Effet Joule|pertes Joule,pertes par effet Joule
= L'échauffement de tout ce qui est traversé par un courant : P = R × I².
? Le carré change tout : deux fois plus de courant, quatre fois plus de chaleur. C'est pour cela qu'une petite surcharge abîme vite un fil.
? On l'utilise exprès dans un radiateur, un grille-pain, un chauffe-eau. On le subit dans les câbles et les mauvaises connexions.
* Un mauvais contact de 0,5 Ω parcouru par 16 A : 128 W dans un point gros comme un petit pois
! Une borne desserrée ne fait sauter aucun disjoncteur : le courant est normal, c'est la résistance qui a augmenté. Elle chauffe jusqu'au feu.
> Résistance, Section, Surcharge, Serrage
: an:joule an:contactmauvais fi:f_trente2
@Résistivité|°rhô
= Ce qui dit si un matériau est bon conducteur, quelle que soit sa forme. Elle se note ρ (rhô).
? Résistance d'un fil : R = ρ × L ÷ S. L en mètres, S en mm², ρ en Ω·mm²/m.
* Cuivre à 20 °C : 0,017 Ω·mm²/m
* Cuivre chaud, en service : environ 0,0225, la valeur prise pour la chute de tension
* Aluminium : 0,028, donc un câble plus gros pour le même courant
! La longueur, c'est tout le fil parcouru : aller et retour, donc deux fois la distance.
> Résistance, Chute de tension, Section
: an:resfil
@Montage série|en série,montage en série
= Des éléments branchés l'un à la suite de l'autre : le même courant les traverse tous.
? Les tensions se partagent, les résistances s'additionnent. Si un élément se coupe, tout s'arrête.
+ Un interrupteur, un fusible, un disjoncteur, un ampèremètre se mettent en série avec ce qu'ils commandent, protègent ou mesurent.
* Deux lampes de 230 V en série : 115 V chacune, elles éclairent à peine
! Deux prises ne se branchent jamais en série : la seconde n'aurait plus ses 230 V.
~ Montage parallèle : même tension pour tous, le courant se partage.
> Montage parallèle, Loi des mailles
: an:serpar tp:ins1
@Montage parallèle|en parallèle,en dérivation,montage en dérivation
= Des éléments branchés côte à côte entre les deux mêmes fils : ils ont tous la même tension.
? Les courants s'additionnent dans l'arrivée. Plus on branche d'appareils, plus le courant total monte, et plus la résistance de l'ensemble baisse.
+ Toute la maison est câblée ainsi : une lampe grillée n'éteint pas les autres.
* Deux radiateurs de 1 000 W en parallèle : 4,35 A chacun, 8,7 A dans le fil commun
! C'est le fil commun qui porte la somme. C'est lui qui chauffe si on ajoute toujours une prise de plus.
~ Montage série : même courant pour tous, la tension se partage.
> Montage série, Loi des nœuds
: an:serpar tp:ins1
@Loi des nœuds
= Tout le courant qui arrive à un croisement de fils en repart. Rien ne se perd.
? Dans une boîte de dérivation, si 10 A arrivent et que 6 A partent à gauche, 4 A partent à droite.
+ C'est le principe du différentiel : ce qui part par la phase doit revenir par le neutre. S'il manque 30 mA, ils sont passés ailleurs.
> Loi des mailles, Montage parallèle, Différentiel
: an:noeud
@Loi des mailles
= En faisant le tour d'un circuit fermé, toutes les tensions s'équilibrent : ce que la source donne, les récepteurs le prennent.
? 230 V au tableau, 6 V perdus dans le câble : il reste 224 V à la prise.
+ Elle explique la chute de tension, et pourquoi un fil coupé affiche 230 V à ses deux bouts : toute la tension est restée là.
> Loi des nœuds, Chute de tension, Montage série
@Courant continu|DC,°CC
= Un courant qui va toujours dans le même sens, du + vers le −.
? Une pile, une batterie, un panneau solaire, un chargeur USB, un driver de LED donnent du continu.
* Alimentation d'un automate : 24 V
* Une chaîne de panneaux solaires : souvent plusieurs centaines de volts
! Un arc en courant continu ne s'éteint pas tout seul, car le courant ne repasse jamais par zéro. Un appareil prévu pour l'alternatif ne sait pas forcément le couper.
~ Courant alternatif : il change de sens 100 fois par seconde.
> Courant alternatif, Onduleur, Redresseur
: an:cellule an:arretpv
@Courant alternatif|AC,°CA
= Un courant qui change de sens sans arrêt, en suivant une vague régulière.
? L'alternateur de la centrale tourne, et sa tension monte, redescend, s'inverse, 50 fois par seconde.
? On l'a choisi parce qu'un transformateur sait en changer la tension : très haute pour voyager sans pertes, basse pour la maison.
* En France : 50 Hz, soit 50 allers-retours par seconde
> Fréquence, Valeur efficace, Transformateur, Alternateur
: an:alternatif
@Fréquence|°hertz,°Hz
= Le nombre d'allers-retours du courant alternatif en une seconde, en hertz (Hz).
? f = 1 ÷ T, où T est la durée d'un aller-retour. À 50 Hz, T = 20 millisecondes.
+ Un variateur de moteur joue sur elle : il baisse la fréquence pour ralentir le moteur.
* Réseau européen : 50 Hz
* Réseau nord-américain : 60 Hz
! Un moteur prévu pour 60 Hz tourne moins vite sur 50 Hz, et chauffe plus.
> Période, Courant alternatif, Variateur de fréquence
: an:alternatif
@°Période
= La durée d'un aller-retour complet du courant alternatif. T = 1 ÷ f.
* À 50 Hz : 20 ms
* Le courant passe par zéro toutes les 10 ms
+ Un différentiel qui coupe en 30 ms a laissé passer une vague et demie.
> Fréquence
@Valeur efficace|°RMS,°TRMS
= La valeur affichée par un voltmètre en alternatif : celle qui chaufferait autant qu'un courant continu.
? La tension du secteur monte et descend sans cesse. 230 V est sa valeur « utile ». Sa crête est plus haute : Umax = U × √2.
* 230 V efficaces : 325 V de crête
* 400 V efficaces : 566 V de crête
! Un multimètre simple se trompe sur les courants déformés par l'électronique. Il faut un appareil TRMS (« valeur efficace vraie »).
> Valeur crête, Courant alternatif, Multimètre
: an:alternatif
@Valeur crête|valeur maximale,tension de crête
= Le point le plus haut de la vague du courant alternatif. Umax = U × √2.
* Pour 230 V : 325 V
+ C'est elle que subissent les isolants et les composants électroniques.
> Valeur efficace
@Impédance|°Z
= La « résistance » en courant alternatif, quand il y a une bobine ou un condensateur. Elle se note Z, en ohms.
? La loi d'Ohm devient U = Z × I. Une bobine freine le courant même si son fil résiste peu, parce que son champ magnétique s'y oppose.
* Bobine de contacteur : souvent quelques centaines d'ohms à l'ohmmètre, mais bien plus en fonctionnement
! Mesurer un moteur à l'ohmmètre donne la résistance du fil, pas son impédance. On ne peut pas en déduire le courant.
> Résistance, Loi d'Ohm, Impédance de boucle
@Cos φ|facteur de puissance,cos phi,cosinus phi
= La part du courant qui travaille vraiment. Il va de 0 à 1.
? Un moteur prend du courant pour créer son champ magnétique. Ce courant fait l'aller-retour sans produire de travail, mais il passe dans les fils et les chauffe.
? Image du verre de bière : la bière est la puissance utile, la mousse est ce qui prend de la place pour rien. Cos φ = bière ÷ verre.
* Radiateur, chauffe-eau : 1
* Moteur chargé : 0,8 à 0,85
* Moteur à vide : 0,2 ou 0,3
! Oublier le cos φ d'un moteur donne un courant trop petit, donc un câble trop petit.
> Puissance active, Puissance réactive, Puissance apparente, Batterie de condensateurs
: an:cosphi an:pqs
@Puissance active
= La puissance qui travaille : elle chauffe, éclaire, fait tourner. En watts.
* Monophasé : P = U × I × cos φ
* Triphasé équilibré : P = √3 × U × I × cos φ, avec U = 400 V
+ C'est elle que paie un particulier.
> Puissance réactive, Puissance apparente, Cos φ
: an:pqs
@Puissance réactive|énergie réactive,°var
= La puissance qui va et vient entre le réseau et les bobines des moteurs, sans rien produire. Elle se note Q, en vars.
? Elle est nécessaire au champ magnétique, mais elle charge les câbles et le transformateur pour rien.
+ Dans un atelier, on la compense sur place avec des condensateurs.
> Cos φ, Batterie de condensateurs, Puissance apparente
: an:pqs
@Puissance apparente|VA,kVA,voltampère
= Le total que les fils transportent vraiment : S = U × I, en voltampères (VA).
? Elle réunit l'utile et le réactif : S² = P² + Q². Les câbles, les transformateurs et l'abonnement se choisissent avec elle.
* Abonnement de 6 kVA : réglage de 30 A
* Abonnement de 9 kVA : réglage de 45 A
> Puissance souscrite, Puissance active, Transformateur
: an:pqs
@Triphasé|courant triphasé,réseau triphasé
= Trois tensions alternatives identiques, décalées d'un tiers de tour, portées par trois phases.
? Il y a toujours une phase qui pousse pendant que les autres retombent : un moteur démarre seul et tourne rond.
? Si les trois phases sont chargées pareil, leurs courants s'annulent dans le neutre.
* Entre une phase et le neutre : 230 V
* Entre deux phases : 400 V, soit 230 × √3
! Une seule phase trop chargée fait couper le disjoncteur général, alors que la puissance totale est loin du maximum.
~ Monophasé : une phase et un neutre, comme dans la plupart des logements.
> Tension composée, Tension simple, Équilibrage des phases, Neutre
: an:triphase an:equilibre
@Monophasé|courant monophasé,réseau monophasé
= Une alimentation avec une seule phase et un neutre, en 230 V.
? C'est la règle dans les logements. Au-delà d'une certaine puissance, ou avec des moteurs, on passe en triphasé.
* Abonnements particuliers : 3 à 12 kVA
> Triphasé, Phase, Neutre
@Tension simple
= La tension entre une phase et le neutre : 230 V.
> Tension composée, Triphasé
~ Tension composée : entre deux phases, 400 V.
+ C'est celle des prises et de l'éclairage, même dans un bâtiment en triphasé.
@Tension composée
= La tension entre deux phases : 400 V.
? Elle vaut √3 fois la tension simple (1,732), à cause du décalage entre les phases : 230 × 1,732 = 398 V.
+ C'est celle des moteurs et des fours professionnels.
! Brancher un appareil 230 V entre deux phases le détruit aussitôt.
> Tension simple, Triphasé, Couplage triangle
: fi:f_neutretri
@Équilibrage des phases|équilibrer les phases,équilibrer les trois phases,équilibre des phases
= Répartir les circuits pour que les trois phases portent à peu près le même courant.
? Chaque phase a sa propre limite. Avec 15 A par phase, un four et un chauffe-eau sur la même font tout couper, même si les deux autres ne servent à rien.
+ On le vérifie à la pince, phase par phase, un jour normal.
> Triphasé, Neutre, Abonnement
: an:equilibre fi:f_troisphases tp:tab5
@Rendement
= La part de ce qu'on fournit qui ressort utile. Il se note η et reste toujours sous 1 (ou 100 %).
? Rendement = puissance utile ÷ puissance absorbée. Le reste part en chaleur.
* Moteur courant : 0,75 à 0,95
* Transformateur : plus de 0,95
! La puissance écrite sur la plaque d'un moteur est celle de l'arbre. Il absorbe davantage : Pa = Pu ÷ η.
> Puissance, Plaque signalétique, COP
: an:rendement
@Court-circuit|°Icc
= Deux fils qui se touchent sans appareil entre eux. Le courant n'est plus freiné que par les câbles : il monte à des centaines, voire des milliers d'ampères.
? C'est la loi d'Ohm avec une résistance presque nulle : 230 V sur 0,2 Ω donnent 1 150 A.
? La partie magnétique du disjoncteur coupe en quelques millièmes de seconde, avant que le fil ne fonde.
+ Causes habituelles : isolant blessé, vis dans un câble, prise mouillée, appareil grillé.
! Réarmer « pour voir » recommence l'explosion. On cherche d'abord.
~ Surcharge : trop d'appareils, courant un peu trop fort, longtemps. Ici, le courant est énorme et immédiat.
~ Défaut d'isolement : le courant part vers la terre, c'est le différentiel qui réagit.
> Surcharge, Disjoncteur, Pouvoir de coupure, Magnétique
: an:troiscauses fi:f_perce fi:f_chevet tp:dep1
@Surcharge
= Trop d'appareils sur le même circuit : le courant dépasse le calibre, sans défaut dans les fils.
? Le fil chauffe lentement. La partie thermique du disjoncteur chauffe elle aussi, et coupe avant que l'isolant ne souffre.
* Disjoncteur 16 A, courant de 23 A (1,45 fois) : il coupe en moins d'une heure
* À 41 A (2,55 fois) : entre 1 et 60 secondes
! Le mauvais réflexe : mettre un disjoncteur plus gros. Le fil, lui, n'a pas grossi.
~ Court-circuit : courant énorme, coupure immédiate.
> Court-circuit, Thermique, Calibre, Section
: an:troiscauses fi:f_surcharge
@Surintensité
= Tout courant plus fort que ce que le circuit supporte. Une surcharge et un court-circuit sont deux surintensités.
> Surcharge, Court-circuit, Disjoncteur
@Appel de courant|courant d'appel,courant de démarrage,pointe de démarrage
= Le courant très fort que prend un appareil au tout début, avant de se stabiliser.
? Un moteur arrêté se comporte presque comme un court-circuit : il lui faut 5 à 8 fois son courant normal pour se lancer. Les alimentations de LED chargent leurs condensateurs d'un coup.
+ C'est pour cela que l'on choisit des disjoncteurs de courbe D pour les gros moteurs et les transformateurs.
! Dix spots LED de 5 W ne prennent que 0,2 A, mais leur appel peut coller les contacts d'un interrupteur ou d'un détecteur.
> Courbe de déclenchement, Démarrage étoile-triangle, Démarreur progressif
: an:demarrage an:courbes
@Harmoniques|harmonique
= Des courants parasites, à 150 Hz, 250 Hz et plus, créés par l'électronique (LED, ordinateurs, variateurs).
? Ils déforment la vague. Ceux de rang 3 s'additionnent dans le neutre au lieu de s'y annuler.
! Dans un bâtiment plein d'informatique, le neutre peut porter plus de courant que les phases. On ne le réduit donc pas.
> Neutre, Triphasé, Valeur efficace
@Induction|courant induit,tension induite
= La création d'une tension dans un fil par un champ magnétique qui bouge ou qui varie.
? C'est ce qui fait marcher l'alternateur, le transformateur, la plaque à induction, le moteur asynchrone et le tore du différentiel.
+ On la subit aussi : un fil posé à côté d'un câble chargé peut afficher quelques dizaines de volts.
> Transformateur, Tension fantôme, Alternateur
: an:transfo
@Condensateur|°capacité
= Deux plaques face à face, séparées par un isolant, qui se chargent et se déchargent comme un petit réservoir.
? En alternatif, il se charge et se décharge 100 fois par seconde : le courant semble passer, et il est en avance. C'est l'inverse d'une bobine, d'où son rôle pour relever le cos φ.
+ Il lance les moteurs monophasés (pompe, volet roulant) et lisse les alimentations.
* Moteur de volet roulant : quelques µF
* Pompe de piscine : 10 à 30 µF en général
! Il garde sa charge après la coupure. On attend ou on le décharge avant de toucher.
> Condensateur de démarrage, Batterie de condensateurs
: tp:secu5 fi:f_condo
@Redresseur|pont de diodes
= Le montage qui transforme l'alternatif en continu, avec des diodes qui ne laissent passer que dans un sens.
+ Il y en a un dans chaque chargeur, chaque driver de LED, chaque variateur de moteur.
~ Onduleur : il fait le contraire, du continu vers l'alternatif.
> Diode, Onduleur, Courant continu
@Diode
= Un composant qui laisse passer le courant dans un seul sens.
? La LED est une diode qui éclaire. Une diode de dérivation contourne la partie d'un panneau solaire restée à l'ombre.
> Redresseur, LED, Diode bypass
@Conducteur|°âme conductrice
= Un matériau qui laisse passer le courant. Dans le métier, le mot désigne surtout un fil avec son isolant.
* Cuivre : la référence dans le bâtiment
* Aluminium : gros câbles du réseau
! L'eau du robinet, la terre humide, le corps humain conduisent assez pour tuer.
~ Câble : plusieurs conducteurs réunis sous une même gaine.
> Isolant, Câble, Âme
@Isolant|isolation électrique
= Un matériau qui ne laisse pas passer le courant : plastique, caoutchouc, verre, porcelaine, air sec.
? Il vieillit. La chaleur, le soleil, l'humidité et les coups le font craquer. Un isolant fatigué fuit, et le différentiel saute.
! Un ruban adhésif ne répare pas un isolant blessé dans un mur : on remplace le fil.
> Isolement, Résistance d'isolement, Défaut d'isolement
`
);
