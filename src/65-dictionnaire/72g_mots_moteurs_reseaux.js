/** Dictionnaire : moteurs, industrie, réseaux de communication et bâtiment connecté. */
dico(
  'mot',
  `
@Moteur asynchrone|moteurs asynchrones,moteur triphasé,moteurs triphasés
= Le moteur le plus répandu : simple, solide, sans contact frottant.
? Les trois phases créent un champ magnétique qui tourne dans la partie fixe. Ce champ entraîne la cage en aluminium du rotor, qui tourne un peu moins vite que lui.
* À vide, un moteur « 1 500 » tourne à 1 490 tours par minute ; en charge, vers 1 440
! Sur deux phases seulement, il ronfle, ne démarre pas, et brûle si rien ne le coupe.
> Stator, Rotor, Glissement, Couplage étoile, Plaque signalétique
: an:champ fi:c_moteur fi:f_ronfle
@Stator
= La partie fixe du moteur, avec les trois enroulements.
> Rotor, Moteur asynchrone
@Rotor
= La partie qui tourne. Dans un moteur courant : un empilage de tôles avec une cage d'aluminium.
> Stator, Glissement
@Vitesse de synchronisme
= La vitesse du champ tournant : n = 60 × f ÷ p, où p est le nombre de paires de pôles.
* 1 paire à 50 Hz : 3 000 tr/min
* 2 paires : 1 500
* 3 paires : 1 000
> Glissement, Moteur asynchrone
@Glissement
= Le petit retard du rotor sur le champ tournant, en %.
? Sans retard, pas de courant dans le rotor, donc pas d'effort. Plus on charge le moteur, plus il glisse.
* 1 500 au champ, 1 440 au rotor : 4 %
> Vitesse de synchronisme
: tp:mot1
@Plaque signalétique|plaque du moteur,plaque d'un appareil
= L'étiquette d'un appareil : tension, courant, puissance, fréquence, classe, IP.
? Sur un moteur : 230/400 V veut dire qu'un enroulement supporte 230 V. Le courant écrit sert à régler le relais thermique.
! La puissance est celle rendue sur l'arbre, pas celle prise au réseau.
> Couplage étoile, Relais thermique, Rendement
: an:plaque
@Couplage étoile|°en étoile,couplé en étoile,couplage Y,démarrer en étoile
= Les trois enroulements reliés par un bout à un point commun. Chacun reçoit 230 V sur un réseau 400 V.
? Dans la boîte à bornes : les deux barrettes en ligne, sur la même rangée.
* Plaque 230/400 V sur réseau 400 V : étoile
~ Couplage triangle : chaque enroulement reçoit 400 V.
> Couplage triangle, Plaque signalétique
: an:etoiletri fi:f_couplage tp:mot3
@Couplage triangle|en triangle,couplé en triangle
= Les trois enroulements reliés en boucle. Chacun reçoit la tension entre deux phases, 400 V.
? Dans la boîte à bornes : trois barrettes debout.
* Plaque 400/690 V sur réseau 400 V : triangle
! Un moteur 230/400 V couplé en triangle sur 400 V reçoit √3 fois trop : il fume en quelques minutes.
> Couplage étoile, Plaque signalétique
: an:etoiletri fi:f_couplage tp:mot3
@Contacteur|contacteurs,KM1,°KM
= Un gros interrupteur commandé à distance par une bobine.
? Sous tension, la bobine attire l'armature et ferme les trois contacts de puissance. Sans tension, un ressort rouvre tout : c'est une sécurité, rien ne redémarre seul après une coupure.
* AC-3 : pour les moteurs. AC-1 : pour le chauffage
! Contacts collés : il ne s'ouvre plus, même bobine coupée. C'est la panne dangereuse.
~ Télérupteur : il garde sa position sans être alimenté. Le contacteur retombe.
> Bobine, Auto-maintien, Relais thermique, Catégorie d'emploi
: an:contacteur
@Auto-maintien|automaintien,contact de maintien
= Le montage qui garde un contacteur collé quand on lâche le bouton marche.
? Un contact NO du contacteur, 13-14, est mis en parallèle sur le bouton. Une fois collé, il s'alimente lui-même. Le bouton arrêt coupe la branche, et tout retombe.
! « Il s'arrête dès que je lâche » : c'est ce contact-là qui manque.
> Contacteur, Contact NO, Bouton-poussoir
: an:contacteur fi:f_maintien tp:mot2
@Verrouillage|verrouillage électrique,verrouillage mécanique
= Ce qui empêche deux contacteurs de se fermer ensemble.
? Électrique : le contact NC de l'un coupe la bobine de l'autre. Mécanique : une pièce bloque physiquement le second. On met les deux.
! Sans lui, une inversion de sens fait un court-circuit entre deux phases.
> Inversion de sens, Contact NC
: an:inversion
@Inversion de sens|inverseur de sens,inverser le sens
= Faire tourner un moteur triphasé dans l'autre sens, en échangeant deux phases.
? Deux contacteurs : le second croise L1 et L3. Un seul à la fois, grâce au verrouillage.
> Verrouillage, Ordre des phases
: an:inversion fi:f_envers
@Relais thermique|relais de surcharge
= La protection du moteur contre la surcharge. Trois bilames chauffent avec le courant et ouvrent le contact 95-96.
? On le règle sur le courant de la plaque, ni au-dessus « pour être tranquille », ni en dessous.
* 95-96 : coupe la commande. 97-98 : signale le défaut
! Il ne coupe pas la puissance lui-même : il fait retomber le contacteur.
! Monté dans le triangle d'un étoile-triangle, il se règle à In ÷ √3.
> Disjoncteur-moteur, Fusible aM, Contacteur
: an:thermique fi:f_thermique tp:mot4
@Disjoncteur-moteur|disjoncteur moteur
= Un disjoncteur réglable, fait pour les moteurs : surcharge et court-circuit dans un seul boîtier.
? La molette se règle sur le courant de la plaque. Son magnétique est haut, vers 13 fois, pour laisser passer le démarrage.
> Relais thermique, Contacteur
: an:thermique
@Démarrage étoile-triangle|étoile-triangle
= Démarrer en étoile, puis passer en triangle : trois fois moins de courant au départ.
? Trois contacteurs et une temporisation de quelques secondes.
! Le couple aussi est divisé par trois : impossible pour une charge déjà lourde.
! Il faut un moteur prévu en triangle sur le réseau : 400/690 V chez nous.
> Appel de courant, Démarreur progressif, Couplage triangle
: an:demarrage
@Démarreur progressif
= Un appareil électronique qui fait monter la tension en douceur. Moins d'à-coups, moins de courant.
~ Variateur de fréquence : lui règle aussi la vitesse en marche.
> Variateur de fréquence, Démarrage étoile-triangle
@Variateur de fréquence|variateur de vitesse,°VFD
= L'électronique qui règle la vitesse d'un moteur en changeant la fréquence.
? Elle redresse le courant, puis fabrique un nouveau triphasé, à 20, 35 ou 50 Hz selon l'ordre reçu.
* Une pompe à 80 % de sa vitesse consomme à peu près la moitié
! Après coupure, on attend le temps écrit sur le capot : les condensateurs restent chargés.
! Il fuit un peu à la terre : un différentiel mal choisi saute.
> Fréquence, Condensateur, Harmoniques
: an:variateur tp:mot5
@Condensateur de démarrage|condensateur permanent
= Le condensateur qui donne à un moteur monophasé un sens de rotation et l'élan pour partir.
! Le moteur bourdonne et part si on le lance à la main : c'est lui.
> Condensateur, Volet roulant
: fi:f_condo
@Fin de course|capteur de position,fins de course
= Un contact actionné par une pièce qui arrive au bout de son trajet.
> Volet roulant, Contact NC, Capteur
@Capteur|°détecteur,capteurs
= Ce qui transforme un fait du monde réel (présence, température, position) en signal électrique.
~ Actionneur : il fait l'inverse, il agit.
> Capteur inductif, PNP, Actionneur
: an:capteur
@Capteur inductif|détecteur inductif,capteur capacitif,cellule photoélectrique
= Un capteur sans contact qui voit le métal à quelques millimètres.
~ Capacitif : il voit presque tout, même un liquide à travers le plastique. Photoélectrique : il voit un faisceau coupé.
> PNP, Capteur
: an:capteur
@PNP|NPN,capteur PNP
= La façon dont un capteur 3 fils parle à l'automate. PNP : sa sortie envoie le + 24 V.
* Marron : + 24 V. Bleu : 0 V. Noir : le signal
~ NPN : sa sortie met le signal au 0 V. Les deux ne se remplacent pas.
> Capteur, Automate programmable
: an:capteur
@Automate programmable|API,automate,automate industriel
= L'ordinateur de l'armoire : il lit ses entrées, déroule son programme, met à jour ses sorties, et recommence sans arrêt.
? Un voyant par entrée et par sortie. On sait tout de suite si le problème est avant lui (le capteur), dedans, ou après (le contacteur).
> Capteur, Grafcet, Tout ou rien
: an:automate
@Tout ou rien|TOR
= Un signal à deux états : ouvert ou fermé, 0 ou 1.
~ Analogique : une valeur qui varie, comme 4-20 mA ou 0-10 V.
> Signal analogique, Automate programmable
@Signal analogique|4-20 mA,0-10 V
= Un signal qui varie avec la mesure. 4 mA : le minimum. 20 mA : le maximum. 12 mA : le milieu.
! 0 mA sur une boucle 4-20, ce n'est pas zéro : c'est un fil coupé.
> Tout ou rien, Capteur
@Grafcet
= Un dessin qui décrit une machine étape par étape : ce qu'elle fait, et ce qu'elle attend pour passer à la suite.
? Étape : un carré numéroté. Action : à sa droite. Transition : le trait horizontal, avec sa condition (la réceptivité).
? Une seule étape active à la fois dans une branche. On passe quand l'étape est active et que la condition est vraie.
> Automate programmable, Schéma développé
: an:grafcet
@Arrêt d'urgence|bouton d'arrêt d'urgence,AU
= Le coup de poing rouge sur fond jaune, qui arrête tout et reste enfoncé.
? Contact NC à ouverture positive : même soudé, le mécanisme l'arrache.
! Le déverrouiller ne doit pas relancer la machine. Il faut un nouvel ordre de marche.
~ Consignation : l'arrêt d'urgence ne protège pas celui qui met les mains dedans.
> Contact NC, Relais de sécurité
: an:urgence fi:f_arret
@Relais de sécurité
= Le module qui surveille l'arrêt d'urgence et ses fils, avec deux circuits en double. Au moindre doute, il coupe.
> Arrêt d'urgence
@TGBT|tableau général basse tension
= La grande armoire en tête d'un bâtiment tertiaire ou d'une usine.
> Tableau électrique, Pouvoir de coupure
@Canalisation préfabriquée|gaine à barres
= Des barres de cuivre dans une enveloppe, avec des prises de courant où l'on veut : l'atelier change, on déplace la dérivation.
> Chemin de câbles, TGBT
@Batterie de condensateurs|compensation d'énergie réactive
= Des condensateurs qui fournissent sur place le courant réactif des moteurs, pour que le réseau ne le transporte plus.
? Qc = P × (tan φ de départ − tan φ voulu).
! On attend leur décharge avant d'y toucher.
> Cos φ, Puissance réactive, Condensateur
@Catégorie d'emploi|AC-3,AC-1
= Ce qu'un contacteur sait couper. AC-1 : charges simples. AC-3 : moteurs, avec leur démarrage.
! Le même contacteur est donné pour 25 A en AC-1 et 9 A en AC-3. On lit la bonne ligne.
> Contacteur
@Classe 10|classe de déclenchement,classe 20
= Le temps laissé au démarrage par un relais thermique. Classe 10 : démarrage normal. Classe 20 ou 30 : démarrage long.
> Relais thermique
@Ouverture positive
= Un contact d'arrêt que le bouton écarte directement, sans compter sur un ressort.
> Arrêt d'urgence
@Transformateur de commande
= Celui qui abaisse 400 ou 230 V en 24 V pour les boutons, voyants et bobines d'une armoire.
> TBTS, Transformateur, Puissance et commande
`
);
dico(
  'com',
  `
@Courants faibles|courant faible,VDI
= Tout ce qui transporte de l'information : internet, téléphone, télévision, alarme, interphone.
? On les sépare du 230 V : gaines différentes, boîtes différentes. Un câble réseau collé à un câble de puissance capte ses parasites.
~ Courants forts : ceux qui apportent de l'énergie.
> RJ45, Paire torsadée, Fibre optique
: an:etoile
@RJ45|prise RJ45,prise réseau,prises RJ45
= La prise du réseau informatique : huit contacts, quatre paires.
? Ordre T568B : blanc-orange, orange, blanc-vert, bleu, blanc-bleu, vert, blanc-marron, marron. Le même aux deux bouts.
* Dans un logement neuf : au moins deux dans le séjour, une par chambre
* On ne détorsade pas plus de 13 mm
! Le débit tombe de 1 000 à 100 Mbit/s : un seul fil mal enfoncé suffit.
> Paire torsadée, T568B, Coffret de communication
: an:rj45 fi:c_reseau fi:f_rj45 ap:rj
@T568B|T568A
= Un des deux ordres normalisés des huit fils.
? A ou B, peu importe, mais le même partout. Un bout en A et l'autre en B donne un câble croisé.
> RJ45
: an:rj45
@Paire torsadée|paires torsadées,câble à paires torsadées
= Deux fils enroulés l'un autour de l'autre.
? Un parasite touche les deux pareil. Le récepteur ne lit que leur différence : le parasite disparaît.
> RJ45, Catégorie 6, Blindage
: an:paires tp:vdi1
@Catégorie 6|Cat 6,Cat 6a,Cat 5e
= La qualité du câble réseau.
* Cat 5e : 1 Gbit/s sur 100 m
* Cat 6 : 1 Gbit/s sur 100 m, 10 Gbit/s jusqu'à 55 m environ
* Cat 6a : 10 Gbit/s sur 100 m
! La liaison vaut ce que vaut son maillon le plus faible : câble, prise et cordon.
> Paire torsadée, RJ45
: tp:vdi2
@Blindage|câble blindé,écran du câble
= La feuille ou la tresse métallique autour des paires, contre les parasites. Elle doit être reliée à la terre.
> Paire torsadée, Courants faibles
@Fibre optique|°fibre
= Un fil de verre fin comme un cheveu, qui guide la lumière d'un laser.
? La lumière rebondit à l'intérieur et arrive presque sans perte. L'électricité ne la perturbe pas.
* Débit dans un logement : souvent 1 Gbit/s et plus
! Un coude trop serré, et la lumière s'échappe. Une poussière sur le connecteur, et la perte explose.
! On ne regarde jamais dans une fibre : le laser est invisible et brûle l'œil.
> PTO, DTI, ONT
: an:fibre an:cheminfibre tp:vdi3
@PTO|prise terminale optique
= La petite prise blanche où la fibre arrive chez l'abonné.
> Fibre optique, ONT
: an:cheminfibre
@DTI|DTIO
= La frontière entre le réseau de l'opérateur et celui du logement : en cuivre (DTI) ou en fibre (DTIO).
> PTO, Coffret de communication
@ONT
= Le boîtier qui traduit la lumière en signal électrique, souvent intégré dans la box.
> Fibre optique, PTO
@Câble coaxial|coaxial
= Le câble de la télévision : une âme au centre, un isolant, une tresse autour.
* Impédance : 75 Ω
! Un brin de tresse qui touche l'âme, et l'image disparaît.
> Courants faibles
@Switch|commutateur réseau
= Le boîtier qui ajoute des ports réseau et envoie chaque message au bon appareil.
~ Box : elle fait switch, wifi, et liaison avec l'opérateur.
> PoE, Brassage
@PoE|Power over Ethernet
= L'alimentation par le câble réseau : une caméra ou une borne wifi n'a besoin que d'un seul câble.
> Switch, RJ45
@Brassage|baie de brassage,cordon de brassage
= Relier, avec un petit cordon, la prise d'une pièce à la box ou au switch, dans le coffret.
> Coffret de communication, Switch
: an:etoile
@Domotique
= La maison pilotée : lumières, volets, chauffage, alarmes qui travaillent ensemble.
> KNX, GTB, Capteur
: an:gtb
@GTB|gestion technique du bâtiment,GTC
= Le système qui surveille et pilote tous les équipements d'un bâtiment : chauffage, ventilation, éclairage, alarmes.
? Trois étages : les capteurs et actionneurs sur le terrain, les automates au milieu, l'écran de supervision en haut.
~ Domotique : la même idée, à l'échelle d'une maison.
> KNX, BACnet, Modbus, Supervision
: an:gtb
@Supervision
= L'écran qui montre l'état du bâtiment, les alarmes et l'historique.
> GTB
@Bus|bus de terrain,câble bus
= Un câble partagé où tous les appareils se parlent, chacun avec son adresse.
? Le 230 V va droit aux actionneurs. Les boutons, eux, n'envoient que des messages.
> KNX, DALI, Modbus
: an:knx
@KNX
= Le bus de domotique le plus courant dans le bâtiment. Un bouton envoie un message, l'actionneur abonné obéit.
? Le bouton n'est relié à aucune lampe. On change ce qu'il commande en reprogrammant, sans toucher aux fils.
* Alimentation : environ 30 V continu
* Câble vert, rouge pour le +, noir pour le −
* 64 participants par ligne, 1 000 m de câble au plus
! Pas de boucle : en ligne, en étoile ou en arbre.
> Bus, Actionneur, Domotique
: an:knx tp:vdi5
@DALI
= Le bus de l'éclairage : chaque luminaire a son adresse, on règle et on interroge chacun.
* 64 adresses, 16 groupes, 16 scènes par ligne
* Deux fils, sans polarité
! Son câble peut courir avec le 230 V : on le traite comme du 230 V.
> Driver, Bus
: an:dali
@Modbus|RS-485
= Un langage simple entre appareils : un maître pose les questions, les esclaves répondent à leur adresse.
* Liaison RS-485 : les appareils à la suite, une résistance de 120 Ω à chaque bout
! Deux appareils à la même adresse, et plus aucun des deux ne répond.
> Bus, GTB
@BACnet
= Le langage commun des gros équipements de chauffage et de climatisation dans le tertiaire.
> GTB, CVC
@CVC
= Chauffage, ventilation, climatisation : les plus gros consommateurs d'un bâtiment.
> GTB, Pompe à chaleur
@Actionneur|actionneurs
= Ce qui agit : relais, variateur, vanne, moteur de volet.
~ Capteur : ce qui observe.
> Capteur, KNX
`
);
