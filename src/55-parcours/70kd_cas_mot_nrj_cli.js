/** Cas d'école : moteurs, solaire et recharge, client et devis (format : 70k_cas_ecole.js). */
ceCas(
  'mot',
  `
# 1 | La plaque du moteur
Un moteur neuf à brancher. Sa plaque : 230/400 V, 3,8/2,2 A, 0,75 kW, 1 410 tr/min.
* Réseau de l’atelier : 400 V entre phases
? Quel couplage ?
= Étoile
- Triangle
- Peu importe
- Série
! Un enroulement supporte la plus petite tension, 230 V. En étoile sur 400 V, il reçoit bien 230.
? À combien régler la protection ?
= 2,2 A
- 3,8 A
- 6 A
- 0,75 A
! C’est le courant qui correspond à 400 V. 3,8 A serait pour un réseau 230 V triphasé.
§ Sur une plaque, le premier nombre va avec le premier, le second avec le second.
# 2 | Il part, puis s’arrête
Un contacteur à auto-maintien : le moteur tourne tant qu’on tient le bouton.
* Bobine : colle franchement
* Contact 13-14 : fil dévissé côté 14
? Pourquoi s’arrête-t-il ?
= Le contact qui devait prendre le relais du bouton n’est plus relié
- La bobine est trop faible
- Le thermique saute
- Le moteur est en surcharge
! Le bouton marche ferme le circuit ; en le lâchant, plus rien n’alimente la bobine.
? Un apprenti propose de coincer le bouton avec une cale. Le risque ?
= Après une coupure de courant, la machine redémarrerait toute seule
- Le bouton s’use
- Le moteur tournerait à l’envers
- Aucun
! L’auto-maintien protège aussi : si le courant disparaît, il faut un nouvel ordre.
§ L’auto-maintien garde l’ordre en mémoire, mais seulement tant qu’il y a du courant. C’est fait exprès.
# 3 | La pompe à l’envers
Après des travaux du distributeur, la pompe d’un arrosage débite très peu. Elle tournait bien avant.
* Tensions entre phases : 400, 401, 399 V
* Courant : un peu plus bas que d’habitude
? Ton hypothèse ?
= Deux phases ont été échangées à l’arrivée : elle tourne à l’envers
- Il manque une phase
- La pompe est bouchée
- Le relais thermique est mal réglé
! Trois tensions parfaites et un moteur calme : seul l’ordre a pu changer.
? Une pompe centrifuge à l’envers…
= débite un peu quand même : c’est ce qui trompe
- aspire et refoule à l’envers
- ne débite rien du tout
- explose
! La roue brasse l’eau dans le mauvais sens de ses aubes, mais l’eau sort toujours du même côté.
? Où corriger ?
= À l’arrivée, si toutes les machines sont à l’envers ; sur la pompe, si elle est seule
- Toujours sur la pompe
- Sur le neutre
- Dans la commande
! On contrôle les autres moteurs avant de croiser quoi que ce soit.
§ Après toute intervention sur l’arrivée : ordre des phases, avant de redonner les machines.
# 4 | Le relais du lundi
Le relais thermique d’un convoyeur saute tous les lundis vers 7 h, jamais ensuite.
* Courant du lundi matin : 6,9 A
* Du reste de la semaine : 5,1 A
* Plaque : 5,4 A. Réglage : 5,4 A
? Le réglage est-il en cause ?
= Non : il est juste, et il fait son travail
- Oui, il faut 7 A
- Oui, il faut 5 A
- On ne peut pas savoir
! 6,9 A, c’est 28 % de trop. Le moteur souffre vraiment.
? Que cherches-tu ?
= Ce qui rend le lundi plus dur : graisse froide, tapis collé, charge laissée le vendredi
- Un court-circuit
- Un défaut du réseau le week-end
- Un mauvais contact
! Tout le week-end à 4 °C : la graisse d’un réducteur devient très épaisse.
? L’opérateur demande de monter à 7 A. Tu réponds ?
= Non : le moteur chaufferait sans protection. On traite la mécanique
- D’accord, juste le lundi
- D’accord, mais on ne le dit pas
- Oui, si on ajoute un ventilateur
! 1,28 fois le courant, c’est 1,64 fois plus de chaleur.
§ Un thermique qui saute raconte quelque chose sur la machine. On ne lui coupe pas la parole.
# 5 | Quarante hertz
Un ventilateur de 11 kW est piloté par un variateur. On passe de 50 à 40 Hz. La puissance d’un ventilateur varie comme le cube de sa vitesse.
?# Quelle puissance demande-t-il à 40 Hz, en kW ? (11 × 0,8³) | 5,6 | kW | 0.03
! 0,8 × 0,8 × 0,8 = 0,512. 11 × 0,512 = 5,6 kW.
? Et le débit d’air ?
= Il baisse de 20 %
- Il baisse de moitié
- Il ne change pas
- Il double
! Le débit suit la vitesse. On perd un cinquième d’air, on gagne presque la moitié d’énergie.
? Sur un convoyeur, aurait-on le même gain ?
= Non : son effort reste à peu près constant, la puissance suit seulement la vitesse
- Oui, exactement
- Oui, en mieux
- Non, il consommerait plus
! La loi du cube vaut pour les pompes centrifuges et les ventilateurs.
§ Un variateur ne fait pas toujours des économies. Il en fait beaucoup là où l’effort chute avec la vitesse.
# 6 | Deux phases sur trois
Une machine s’arrête sur thermique. L’opérateur réarme, elle ronfle et refuse de partir.
* L1-L2 : 402 V
* L2-L3 : 168 V
* L1-L3 : 236 V
? Que montrent ces mesures, prises moteur branché ?
= La phase 3 est coupée ; ce qu’on y lit revient par les enroulements du moteur
- Les trois phases sont faibles
- Le neutre est coupé
- Le voltmètre est faux
! Une phase morte n’affiche pas forcément 0 : le moteur la réalimente par l’intérieur.
? Comment confirmer proprement ?
= Mesurer en amont du contacteur, moteur débranché
- Lancer le moteur à la main
- Changer le moteur
- Resserrer sous tension
! Sans le moteur, la vraie valeur apparaît : 0 V.
? La cause trouvée : un fusible aM fondu. Tu…
= Remplaces les trois, et tu cherches pourquoi il a fondu
- Remplaces celui-là et tu repars
- Mets un fusible plus gros
- Pontes le porte-fusible
! Les deux autres ont subi le même choc. Et un aM ne fond pas sans court-circuit.
§ Un moteur est aussi une source de fausses tensions : on mesure avant lui, sans lui.
# 6 | L’étoile-triangle qui claque
Un compresseur démarre en étoile, puis disjoncte au passage en triangle.
* Temporisation : 2 s
* Vitesse atteinte à 2 s : 55 % de la vitesse normale
? Pourquoi ça coupe à ce moment-là ?
= Il passe en triangle bien trop lent : le courant remonte presque comme un démarrage direct
- Le triangle est interdit pour un compresseur
- La temporisation est trop longue
- Le neutre manque
! On passe en triangle vers 80 % de la vitesse.
? Tu rallonges à 8 s, mais il n’accélère plus au-delà de 60 %. Pourquoi ?
= En étoile, le couple est divisé par trois : il ne suffit pas contre la pression
- La tension est trop haute
- Le relais est réglé trop bas
- Le moteur est trop gros
! La machine cale à la vitesse où l’effort rattrape le couple.
? La solution ?
= Démarrer à vide avec une électrovanne de décharge, ou un variateur
- Une temporisation de 30 s
- Un disjoncteur courbe B
- Un contacteur plus petit
! On enlève la charge au départ, ou on change de façon de démarrer.
§ L’étoile-triangle est réservé aux machines qui partent presque à vide.
# 6 | Le verrouillage oublié
Un portail : deux contacteurs, montée et descente. À chaque changement de sens rapide, les fusibles sautent.
* Verrouillage électrique : présent
* Verrouillage mécanique : absent
? Le contact NC de l’autre contacteur coupe pourtant la bobine. Que reste-t-il comme risque ?
= Les contacts mettent quelques millisecondes à s’ouvrir, avec un arc : l’autre se ferme trop tôt
- Aucun
- Le moteur tourne trop vite
- La bobine reste chaude
! Pendant ce court instant, deux phases se touchent.
? Que faut-il ajouter ?
= Un verrouillage mécanique et un petit temps mort entre les deux sens
- Un troisième contacteur
- Un fusible plus gros
- Un voyant
! Mécanique contre la collision, temps mort contre l’arc et le choc sur la mécanique.
§ Deux protections différentes pour un même danger : l’une rattrape l’autre.
# 7 | Le moteur qui fuit
Un moteur de broyeur fait tomber le différentiel après 20 minutes, jamais avant.
* Isolement à froid : 45 MΩ
* Juste après une coupure, à chaud : 0,03 MΩ
? Que se passe-t-il ?
= Un isolant qui lâche en chauffant : il se dilate, se fend, et touche la carcasse
- L’humidité
- Une surcharge
- Une phase coupée
! L’humidité ferait l’inverse : mauvaise à froid, meilleure une fois sec.
? Pourquoi la mesure à froid était-elle trompeuse ?
= Elle ne reproduit pas les conditions de la panne
- L’appareil était mal réglé
- 45 MΩ, c’est mauvais
- Il fallait la faire sous 230 V
! On mesure dans l’état où la panne se montre.
? Le client veut le faire durer un mois. Ta réponse ?
= Non : c’est une carcasse qui va se retrouver sous tension. Rebobinage ou échange
- Oui, avec un 300 mA
- Oui, sans la terre
- Oui, en le refroidissant à l’eau
! Le différentiel l’arrête aujourd’hui. On ne parie pas là-dessus.
§ Une panne à chaud se mesure à chaud.
# 7 | L’automate a raison
Une porte automatique ne se ferme plus. Le client veut changer l’automate.
* Entrée I4 « passage libre » : éteinte
* Voyant de la cellule : allumé
* Tension sur le fil noir de la cellule : 23,8 V
* Tension sur la borne I4 : 0 V
? Où est la panne ?
= Entre la cellule et l’automate : le fil ou une borne
- Dans la cellule
- Dans l’automate
- Dans le moteur
! Le signal part à 23,8 V et n’arrive pas.
? Et si tu avais lu 23,8 V sur I4, voyant d’entrée éteint ?
= Alors l’entrée de l’automate serait en cause, ou son 0 V commun
- La cellule serait en panne
- Tout serait bon
- Le fil serait coupé
! On vérifie d’abord le commun : sans retour, 23,8 V ne servent à rien.
? Pourquoi l’automate a-t-il refusé de fermer ?
= Sans preuve que le passage est libre, il reste ouvert : c’est voulu
- Il a planté
- Il manque de mémoire
- Il attend une mise à jour
! Une sécurité bien faite traite « je ne sais pas » comme « danger ».
§ On suit le signal borne par borne. L’automate est accusé souvent et coupable rarement.
# 7 | Le capteur du collègue
Un détecteur PNP est remplacé par un modèle identique… en NPN. L’entrée ne réagit plus.
* Marron : 24 V. Bleu : 0 V. Noir, pièce présente : 0,8 V
? Que fait un NPN quand il détecte ?
= Il tire son fil noir vers 0 V
- Il envoie 24 V
- Il ne fait rien
- Il inverse sa polarité
! PNP : il donne le plus. NPN : il donne le moins.
? L’entrée de l’automate attend un 24 V. Peut-on inverser marron et bleu pour s’arranger ?
= Non : on risque de détruire le capteur, et ça ne le transforme pas en PNP
- Oui, c’est l’astuce
- Oui, si on va vite
- Non, il faut inverser noir et bleu
! La seule vraie solution : le bon capteur, ou un relais d’interface.
? Où le voir avant de le monter ?
= Dans la référence et sur le schéma imprimé du corps
- À la couleur du boîtier
- Au poids
- Au prix
! Quatre lettres évitent une heure de recherche.
§ Deux capteurs qui se ressemblent peuvent parler deux langues.
# 8 | La machine qui redémarre
Une scie s’est arrêtée sur une micro-coupure. Trente secondes après, elle est repartie seule. Personne n’a été blessé.
* Commande : sélecteur 0/1 à la place des boutons
? Pourquoi est-elle repartie ?
= Le sélecteur est resté sur 1 : dès le retour du courant, la bobine se réalimente
- Un bouton s’est coincé
- Le contacteur était collé
- L’automate l’a décidé
! Un sélecteur garde sa position. Un bouton, non.
? La correction ?
= Une commande par impulsion avec auto-maintien, ou un relais à manque de tension
- Une pancarte
- Un sélecteur plus dur
- Un onduleur
! La machine doit attendre un ordre humain après une coupure.
? Que fais-tu de cet événement ?
= On le déclare et on vérifie toutes les machines montées pareil
- On n’en parle pas, personne n’a été blessé
- On change seulement la scie
- On attend la suivante
! Un presque-accident coûte zéro et vaut une leçon entière.
§ Après une coupure, aucune machine dangereuse ne repart toute seule.
# 8 | Le cos φ de la scierie
Une scierie paie des pénalités d’énergie réactive.
* Puissance active : 80 kW
* tan φ actuel : 0,88 (cos φ 0,75)
* tan φ visé : 0,40 (cos φ 0,93)
?# Puissance des condensateurs, en kvar ? | 38,4 | kvar | 0.02
! 80 × (0,88 − 0,40) = 38,4 kvar.
?# Courant avant, en 400 V triphasé, en ampères ? (80 000 ÷ (1,732 × 400 × 0,75)) | 154 | A | 0.02
! 154 A. Après, à cos φ 0,93 : 124 A. Le câble respire.
? La scierie s’arrête à midi. Pourquoi une batterie qui s’adapte ?
= Moteurs arrêtés, une batterie fixe surcompenserait : la tension monterait
- Pour faire du bruit
- Pour stocker de l’énergie
- Pour économiser les condensateurs
! Trop de condensateurs est un défaut aussi. On les branche par paquets, selon le besoin.
§ On compense ce qui tourne, au moment où ça tourne.
# 8 | Le défaut toutes les 40 minutes
Un variateur se met en défaut « surtension du bus continu », toujours en fin de cycle d’une centrifugeuse.
* Rampe d’arrêt : 5 s
* Inertie : très grande
* Réseau : 401 V, stable
? D’où vient la surtension ?
= Au freinage, la machine entraîne le moteur, qui renvoie son énergie dans le variateur
- Du réseau
- De la foudre
- Du câble trop long
! Un moteur qu’on pousse devient un générateur.
? Deux solutions ?
= Allonger la rampe d’arrêt, ou ajouter une résistance de freinage
- Raccourcir la rampe, ou couper la terre
- Monter la fréquence
- Changer de couplage
! Ou bien on laisse le temps, ou bien on donne un endroit où brûler l’énergie.
? Le client veut un arrêt en 5 s « pour la sécurité ». Qu’est-ce qui compte alors ?
= L’analyse de risques : si l’arrêt rapide protège, il faut une résistance ou un frein dimensionné
- Son avis
- Le prix
- La notice du voisin
! Une exigence de sécurité se dimensionne. Elle ne se règle pas au hasard.
§ Freiner, c’est mettre de l’énergie quelque part. Si on ne choisit pas où, c’est l’électronique qui la prend.
`
);
ceCas(
  'nrj',
  `
# 1 | Le panneau et le nuage
Un panneau de 425 Wc donne 390 W à midi. Un nuage passe : 80 W. Le client pense qu’il est en panne.
? Que lui réponds-tu ?
= C’est normal : la production suit la lumière, presque à la seconde
- Qu’il faut le changer
- Qu’il faut le laver
- Que le nuage l’a abîmé
! Moins de lumière, moins de courant. La tension, elle, change peu.
? À midi en plein soleil, pourquoi 390 et pas 425 ?
= Il est plus chaud que les 25 °C des essais, et l’angle n’est pas parfait
- Il est défectueux
- La norme est fausse
- Il manque un fil
! Une cellule perd environ 0,35 % par degré au-dessus de 25.
§ La puissance écrite est celle d’un jour parfait en laboratoire.
# 2 | Dix heures pour 100 km
Une cliente branche sa voiture sur la prise du garage. Elle consomme 16 kWh aux 100 km.
* Câble de secours : 8 A sous 230 V
* Pertes : 10 %
?# Puissance de charge, en kW ? | 1,84 | kW | 0.02
! 8 × 230 = 1 840 W.
?# Heures pour récupérer 100 km ? (16 ÷ (1,84 × 0,9)) | 9,7 | h | 0.03
! Presque dix heures.
? Elle demande si elle peut régler le câble sur 13 A. Ta réponse ?
= Pas sur une prise ordinaire : des heures à 13 A la feraient surchauffer
- Oui, une prise supporte 16 A
- Oui, la nuit
- Non, c’est interdit par la voiture
! Une prise renforcée sur son propre circuit est faite pour ça.
§ Une prise accepte 16 A de temps en temps. Pas toute la nuit, toutes les nuits.
# 3 | La borne et le vieux tableau
Client en 6 kVA. Il veut une borne de 7,4 kW.
* Consommation du soir : 4 kW
? Sans rien d’autre, que se passe-t-il ?
= Le compteur coupe : la borne seule dépasse déjà l’abonnement
- Rien
- La borne prendra ce qui reste
- Le différentiel tombe
! 7,4 kW pour 6 kVA.
? Il ne veut pas changer d’abonnement. Est-ce possible ?
= Oui, avec une borne pilotée : elle descend quand la maison consomme
- Non, jamais
- Oui, en enlevant le différentiel
- Oui, avec un câble plus gros
! Elle lit la consommation et laisse 1,5 kW le soir, 5 ou 6 la nuit.
?# La nuit, il reste 5,5 kW. Combien d’heures pour 30 kWh ? (sans les pertes) | 5,5 | h | 0.02
! 30 ÷ 5,5 = 5,45 h. La nuit suffit.
§ La question n’est pas « quelle puissance de borne ? » mais « combien de kWh d’ici demain matin ? ».
# 4 | La chaîne en hiver
12 panneaux en série. Voc : 41,2 V à 25 °C, −0,27 % par degré. Onduleur : 550 V maximum.
* Température la plus basse du lieu : −10 °C
?# Voc d’un panneau à −10 °C, en volts ? | 45,1 | V | 0.02
! 35 degrés de moins : 41,2 × (1 + 0,0027 × 35) = 45,1 V.
?# Tension de la chaîne, en volts ? | 541 | V | 0.02
! 12 × 45,1 = 541 V : ça passe, avec 9 V de marge.
? Le client veut ajouter un treizième panneau. Alors ?
= Non : 586 V détruiraient l’onduleur un matin d’hiver
- Oui, l’onduleur s’adapte
- Oui, en été seulement
- Oui, si le panneau est plus petit
! Une seule matinée froide et claire suffit.
§ Le solaire se calcule pour le jour le plus froid, pas pour le jour le plus ensoleillé.
# 5 | Plus de panneaux, moins d’économies
Un client a 9 kWc. Il n’utilise que 30 % de sa production. Il veut 3 kWc de plus.
* Production actuelle : 10 500 kWh par an
* Prix d’achat du kWh : 0,20 €. Vente du surplus : bien moins
?# Combien de kWh consomme-t-il lui-même ? | 3150 | kWh | 0.01
! 10 500 × 0,30.
? Que conseilles-tu d’abord ?
= Consommer mieux ce qui est déjà produit : chauffe-eau, lave-linge et voiture en journée
- Les 3 kWc de plus
- Une batterie de 30 kWh
- Changer l’onduleur
! Chaque kWh déplacé vaut le prix d’achat. Chaque kWh ajouté sera surtout vendu.
? Le chauffe-eau (2 200 kWh par an) passé en journée porte la part à…
= Environ 50 %
- 30 %
- 100 %
- 35 %
! (3 150 + 2 200) ÷ 10 500 = 51 %. Au mieux : l’hiver, le soleil ne suffit pas toujours.
§ Le kWh le plus rentable est celui qu’on produit déjà et qu’on n’utilise pas.
# 6 | La borne qui refuse
La borne affiche « défaut terre ». La voiture charge très bien chez un ami.
* Terre de la maison : 72 Ω
* Entre neutre et terre à la borne : 24 V, voiture débranchée
? 72 Ω, c’est conforme. Alors pourquoi ?
= 24 V entre neutre et terre, ce n’est pas normal : le neutre ou la terre a un problème en chemin
- La borne est trop exigeante
- La voiture est en cause
- Il faut 10 Ω
! La borne surveille cette différence. Au repos, on attend quelques volts au plus.
? Que mesures-tu ensuite ?
= La même chose au tableau : si on y lit 2 V, le défaut est sur la ligne de la borne
- La batterie de la voiture
- Le câble Type 2
- La couleur du voyant
! On coupe la distance en deux, comme pour n’importe quelle panne.
+ Au tableau : 1,5 V. Dans le garage, un gros congélateur est raccordé sur la même ligne.
? Conclusion ?
= La ligne n’est pas dédiée, et une connexion y est mauvaise : on refait une ligne pour la borne seule
- On débranche la surveillance
- On change la borne
- On ajoute un piquet
! Une borne a toujours son propre circuit.
§ Une borne est aussi un appareil de mesure. Quand elle refuse, elle a vu quelque chose.
# 6 | Le connecteur mélangé
Production en baisse de 40 % sur une chaîne. À la caméra : un connecteur à 88 °C.
* Les deux moitiés du connecteur : deux marques différentes, « compatibles MC4 »
? Pourquoi chauffe-t-il ?
= Les contacts ne sont pas faits l’un pour l’autre : mauvais serrage, résistance, chaleur
- Trop de soleil dessus
- Le câble est trop gros
- Le panneau produit trop
! Ça clipse, ça marche deux ans, puis ça fond.
? Peux-tu le débrancher tout de suite ?
= Non : en charge, tu ferais un arc continu. On arrête l’onduleur et on ouvre le sectionneur avant
- Oui, avec des gants
- Oui, d’un coup sec
- Oui, il n’y a que 40 V
! La chaîne fait plusieurs centaines de volts, et un arc continu ne s’éteint pas.
? Et même après, la chaîne…
= reste sous tension tant qu’il fait jour
- est morte
- se décharge en une minute
- passe en alternatif
! On travaille avec l’équipement adapté, en vérifiant l’absence de courant.
§ Même marque, même modèle, bon outil : un connecteur solaire ne pardonne pas l’à-peu-près.
# 6 | Le surplus fantôme
L’appli d’un client montre 2,4 kW vendus au réseau en pleine nuit.
* Panneaux : 0 W
* Batterie : 2,4 kW en décharge
* Mesure du compteur : 2,4 kW consommés
? Que se passe-t-il ?
= La pince de mesure est montée à l’envers : le système croit vendre ce qu’il achète
- Les panneaux captent la lune
- Le compteur est faux
- La batterie est trop grosse
! Il voit « je vends », mais le compteur dit « j’achète ».
? La conséquence pour la batterie ?
= Elle se vide ou se charge au mauvais moment, en croyant bien faire
- Aucune
- Elle double de capacité
- Elle s’arrête
! Toute la régulation repose sur ce signe.
? La vérification ?
= Allumer un gros appareil et regarder si la valeur va dans le bon sens
- Redémarrer l’appli
- Attendre l’été
- Changer la batterie
! La flèche de la pince va vers la maison, ou vers le réseau, selon la notice. On contrôle toujours.
§ Un capteur à l’envers donne une valeur juste et une décision fausse.
# 7 | L’ombre de la cheminée
Toit de 14 panneaux sur deux chaînes de 7. Chaque après-midi, une cheminée ombre un panneau de la chaîne A.
* Chaîne A, l’après-midi : −45 %
* Chaîne B : normale
? Un seul panneau à l’ombre. Pourquoi 45 % de perte sur la chaîne ?
= En série, le courant du plus faible limite les autres, sauf si ses diodes le contournent bien
- L’ombre refroidit les autres
- L’onduleur s’arrête
- Le câble est trop fin
! Les diodes court-circuitent une partie du panneau ombré, mais l’onduleur doit retrouver le bon point.
? Trois remèdes. Lequel est le plus simple si rien n’est encore posé ?
= Déplacer ce panneau hors de l’ombre
- Des optimiseurs partout
- Une troisième chaîne
- Raccourcir la cheminée
! Le meilleur panneau est celui qu’on ne pose pas à l’ombre.
? L’installation existe déjà. Tu proposes ?
= Un optimiseur ou un micro-onduleur pour les panneaux touchés
- Un onduleur plus gros
- Une chaîne de 14
- Des diodes plus grosses
! Chacun travaille alors à son propre rythme.
§ Dans une chaîne, une ombre se paie au prix de tous.
# 7 | Quarante places, une seule arrivée
Un immeuble veut équiper 40 places de parking. Disponible pour la recharge : 60 kVA.
* Une borne : 7,4 kW
?# Si toutes chargeaient en même temps, quelle puissance, en kW ? | 296 | kW | 0
! 40 × 7,4 = 296 kW : cinq fois trop.
?# En partageant 60 kW pendant 9 h de nuit, combien de kWh par voiture en moyenne ? | 13,5 | kWh | 0.01
! 60 × 9 ÷ 40 = 13,5 kWh, soit environ 75 km. Suffisant pour la plupart, chaque nuit.
? Que faut-il donc ?
= Une gestion d’énergie qui répartit entre les voitures branchées
- 296 kVA d’abonnement
- 10 bornes et une liste d’attente
- Des prises ordinaires
! Quand 8 voitures sont branchées, chacune a 7,4 kW. À 40, elles se partagent.
? Et la sécurité incendie du parking souterrain ?
= Une coupure d’urgence des bornes et le respect des règles du bâtiment
- Rien de spécial
- Des extincteurs à eau
- Des bornes en plastique
! Le syndic doit aussi prévenir son assurance.
§ On ne dimensionne pas pour 40 bornes à fond, mais pour 40 personnes qui dorment.
# 7 | Le différentiel de l’onduleur
Une installation solaire fait tomber le différentiel 30 mA certains matins, au lever du soleil.
* Panneaux : couverts de rosée
* Onduleur : sans transformateur
? D’où vient la fuite ?
= Panneaux mouillés et cadre à la terre forment un grand condensateur : un courant y passe
- De la lune
- Du compteur
- D’un court-circuit
! Plus la surface est grande et humide, plus il est fort.
? Un isolement mesuré à midi donne 80 MΩ. Tout va bien ?
= Ça ne prouve rien : il faut mesurer le matin, avec la rosée
- Oui
- Non, il faut 0,5 pile
- Oui, si le toit est propre
! La panne a ses conditions. On les reproduit.
? La notice de l’onduleur demande un différentiel de 300 mA, type A. Peux-tu suivre ?
= Oui, si l’onduleur a sa propre protection des personnes et que la règle le permet pour ce circuit dédié
- Non, 30 mA partout, toujours
- Oui, pour toute la maison
- Non, il faut l’enlever
! Le circuit de production ne porte aucune prise. On applique la notice, et on l’écrit.
§ Dehors, l’humidité fait partie du schéma.
# 8 | Le jour de la coupure
Maison autonome sur batterie, reliée aussi au réseau. Un agent répare la ligne. Il reçoit une décharge.
* Onduleur : fonction « secours » activée
* Inverseur de source : absent
? Quelle est la cause ?
= La maison, passée en secours, a renvoyé du courant sur la ligne qu’on croyait morte
- La foudre
- Le voisin
- Une erreur de l’agent
! Par le transformateur, 230 V deviennent 20 000.
? L’onduleur a pourtant une protection de découplage. Pourquoi n’a-t-elle pas suffi ?
= En mode secours, il continue exprès d’alimenter : il faut une séparation physique du réseau
- Elle était usée
- Elle ne marche qu’en été
- Elle protège les panneaux seulement
! Le mode secours crée un petit réseau à part. Il doit être coupé de l’autre.
? Que faut-il installer ?
= Un dispositif de coupure automatique qui ouvre phases et neutre avant de passer en secours
- Un panneau d’avertissement
- Un disjoncteur 63 A
- Un parafoudre
! Et le neutre de la maison doit retrouver une liaison à la terre, sinon les différentiels ne voient plus rien.
§ Avoir du courant quand les autres n’en ont pas est une responsabilité.
# 8 | La batterie vendue trop grande
On a vendu à un couple 4 kWc et une batterie de 15 kWh. Ils te demandent pourquoi elle est « toujours à moitié ».
* Production d’un jour moyen : 12 kWh
* Consommation de jour : 5 kWh. De nuit : 6 kWh
?# Combien reste-t-il pour la batterie, un jour moyen, en kWh ? | 7 | kWh | 0
! 12 − 5 = 7 kWh.
? Même ce jour-là, la nuit n’en demande que 6. Quelle taille aurait suffi ?
= 6 à 7 kWh
- 15 kWh
- 30 kWh
- 1 kWh
! Le reste de la batterie n’a jamais servi.
? Et en décembre, avec 3 kWh par jour ?
= Elle ne se remplit pas : tout est consommé le jour même
- Elle se remplit deux fois
- Elle chauffe la maison
- Elle produit
! Une batterie déplace l’énergie de quelques heures, pas de quelques mois.
§ Une batterie se dimensionne sur la nuit, pas sur le catalogue.
# 8 | L’étude contradictoire
Deux devis pour le même toit. Le premier promet 9 200 kWh par an avec 6 kWc. Le second : 6 900.
* Lieu : productible d’environ 1 150 kWh par kWc, plein sud
* Toit : est-ouest, perte d’environ 15 %
?# Production réaliste, en kWh par an ? | 5865 | kWh | 0.02
! 6 × 1 150 × 0,85 = 5 865 kWh.
? Que penses-tu des deux devis ?
= Les deux sont trop hauts : le second oublie l’orientation, le premier invente
- Le premier est meilleur
- Le second est exact
- Il faut faire la moyenne
! 9 200 ÷ 6 = 1 533 kWh par kWc : on ne trouve ça nulle part en France métropolitaine sur un toit est-ouest.
? Que demandes-tu à chaque installateur ?
= L’hypothèse d’orientation, d’inclinaison, d’ombre, et l’outil de calcul utilisé
- Une remise
- Une photo de famille
- Leur chiffre d’affaires
! Un chiffre sans hypothèses n’est pas une étude.
§ Entre deux promesses, on refait le calcul soi-même. Trois multiplications suffisent.
`
);
ceCas(
  'cli',
  `
# 1 | « Ça ne marche plus »
Une dame appelle : « Bonjour, ça ne marche plus chez moi. »
? Ta première question ?
= « Qu’est-ce qui ne marche plus : tout, une pièce, ou un appareil ? »
- « Vous avez appuyé sur quoi ? »
- « Vous êtes chez vous ? »
- « Ça vous coûtera 120 €, d’accord ? »
! Cette question coupe le problème en trois.
+ « Toute la cuisine. Et ça sent un peu le brûlé. »
? Que dis-tu ?
= De baisser le disjoncteur général et de ne plus rien toucher, tu arrives
- De remettre le disjoncteur pour vérifier
- D’ouvrir la prise pour regarder
- De rappeler demain
! Une odeur de brûlé change tout : on met en sécurité avant de comprendre.
§ Au téléphone, on protège d’abord, on diagnostique ensuite.
# 2 | Le camion oublié
Chantier à 45 minutes de route. Sur place, il manque des boîtes pour cloison creuse. Il est 9 h.
* Temps perdu pour un aller-retour : 1 h 30
* Équipe : deux personnes, 45 € de l’heure chacune
?# Combien coûte cet oubli, en euros ? | 135 | € | 0
! 2 × 1,5 × 45 = 135 €, sans le carburant.
? Comment éviter que ça se reproduise ?
= Une liste de sortie relue avant de partir, faite à partir du bon de visite
- Faire attention
- Emporter tout le dépôt
- Rouler plus vite
! La mémoire oublie, une liste non.
§ On gagne un chantier la veille, devant les étagères.
# 3 | La remise du vendredi
Devis de 2 400 € HT. Le client : « Faites-moi 10 % et je signe. » Tes achats : 1 100 €. Main-d’œuvre : 1 000 €.
?# Que reste-t-il avant la remise, en euros ? | 300 | € | 0
! 2 400 − 1 100 − 1 000 = 300 € pour les frais et le bénéfice.
?# Et après 10 % de remise, en euros ? | 60 | € | 0
! 2 160 − 2 100 = 60 € : 10 % de remise, 80 % de ta marge.
? Ta réponse ?
= « Je peux enlever une prestation, pas travailler à perte. » Et tu proposes quoi retirer
- « D’accord »
- « Non » et tu raccroches
- « D’accord » et tu mets du matériel moins bon sans le dire
! On change ce qu’on fait, pas ce que ça vaut.
§ Une remise se prend toujours sur la marge, jamais sur les coûts.
# 4 | Le salon livré sale
Travail parfait, tous les essais bons. Le client met une mauvaise note : « poussière partout, personne ne m’a rien expliqué ».
? Où est la faute ?
= Dans la fin du chantier : nettoyage et explications font partie du travail
- Chez le client
- Dans l’installation
- Nulle part
! Il ne peut pas juger ton câblage. Il juge ce qu’il voit.
? Qu’aurais-tu dû lui montrer en dix minutes ?
= Le tableau et ses étiquettes, le bouton test, quoi faire si ça saute, et les papiers
- Tes factures d’achat
- Les plans du quartier
- Comment changer un disjoncteur
! Quelqu’un qui comprend son tableau t’appelle moins souvent pour rien, et te recommande.
§ Le chantier se termine quand le client sait s’en servir et que le balai est passé.
# 5 | Le client pressé
Une crèche te demande d’ajouter 6 prises « avant lundi ». Tu découvres un tableau sans aucun 30 mA.
? Peux-tu ajouter tes prises et partir ?
= Non : tes circuits neufs doivent être protégés, et tu dois signaler le reste par écrit
- Oui, on ne t’a rien demandé d’autre
- Oui, si tu factures vite
- Non, tu refais tout sans prévenir
! Tu réponds de ce que tu installes, et tu ne peux pas ignorer un danger que tu as vu.
? La directrice n’a pas le budget pour tout. Tu proposes ?
= Les différentiels tout de suite, le reste chiffré et daté
- Rien, tu refuses le chantier
- Une réduction sur les prises
- D’attendre un accident
! Avec des enfants, le 30 mA passe avant les prises.
? Elle refuse aussi. Tu…
= L’écris, fais signer, et ne raccordes pas dans ces conditions
- Le fais quand même
- Lui dis de vive voix
- Préviens les parents par affiche
! Un écrit protège les enfants, elle, et toi.
§ Devoir de conseil : dire, écrire, et savoir refuser.
# 6 | Le devis à deux vitesses
Tu dois chiffrer la rénovation d’une boutique. Le client a reçu un devis 30 % moins cher que le tien.
* Le sien : « Électricité boutique, forfait, 4 900 € »
* Le tien : 41 lignes, 7 000 €
? Que fais-tu ?
= Tu proposes de comparer ligne par ligne ce que l’autre comprend
- Tu baisses de 30 %
- Tu dis que l’autre est un escroc
- Tu abandonnes
! Éclairage de sécurité, terre, Consuel, nettoyage, garantie : souvent, la différence est là.
+ Le client découvre que le forfait n’inclut ni l’éclairage de sécurité ni l’attestation.
? Que valent ces deux postes pour une boutique ouverte au public ?
= Ils sont obligatoires : il les paiera de toute façon, plus tard et plus cher
- Rien
- Un bonus
- 100 €
! Un devis détaillé fait le tri entre pas cher et pas complet.
§ On ne se bat pas sur le prix, on se bat sur ce qu’il y a dedans.
# 6 | L’acompte et le fournisseur
Chantier de 18 000 € TTC. Acompte de 30 %. Matériel : 7 200 €, à payer à la commande. Salaires du mois : 6 000 €.
?# Combien touches-tu à la commande, en euros ? | 5400 | € | 0
! 18 000 × 0,30.
?# Combien dois-tu avancer avant la fin du mois, en euros ? | 7800 | € | 0
! 7 200 + 6 000 − 5 400 = 7 800 €.
? Tu n’as que 5 000 € en banque. Quelle est la meilleure idée ?
= Un échéancier : acompte, puis une facture à mi-chantier
- Commander moins de matériel et improviser
- Payer les salaires en retard
- Attendre que le client paie tout d’avance
! Beaucoup d’entreprises meurent avec un carnet de commandes plein. C’est la trésorerie qui manque.
§ Gagner de l’argent et avoir de l’argent sont deux choses différentes.
# 6 | Le voisin qui aide
Le client propose que son beau-frère « tire les gaines pour économiser ». Tu signerais l’attestation de conformité.
? Que risques-tu ?
= Tu t’engages sur un travail que tu n’as pas fait, et peut-être pas vu
- Rien, c’est la famille
- Une amende pour le beau-frère
- De travailler moins
! L’attestation porte ton nom, pas le sien.
? À quelles conditions accepterais-tu ?
= Tu traces, tu contrôles chaque passage avant fermeture, et tu écris qui fait quoi
- S’il promet d’être soigneux
- S’il apporte le café
- Jamais, c’est interdit
! Rien ne l’interdit, mais ce que tu ne peux pas vérifier, tu ne le signes pas.
? Il a refermé une cloison avant ta visite. Tu…
= Demandes à rouvrir un point de contrôle, ou tu exclus cette partie de l’attestation
- Fais confiance
- Signes avec une réserve orale
- Perces au hasard
! Une photo avant fermeture, avec un mètre visible, évite la moitié de ces disputes.
§ On signe ce qu’on a vu.
# 7 | Le retard en cascade
Cinq jours de travail prévus. Le plaquiste a trois jours de retard. Ton client suivant commence lundi.
* Pénalité prévue au contrat : 80 € par jour de retard
? Qui doit la pénalité ?
= Pas toi si tu as prouvé par écrit que tu ne pouvais pas commencer
- Toi, forcément
- Le plaquiste, automatiquement
- Personne, jamais
! Sans trace, le retard devient le tien.
? Ce que tu fais le jour même ?
= Un message daté au client et au maître d’œuvre : l’état du chantier, une photo, une nouvelle date
- Tu attends sans rien dire
- Tu commences par-dessus les rails
- Tu pars en vacances
! Deux minutes qui valent 240 €.
? Et pour le client de lundi ?
= Tu l’appelles maintenant, avec deux dates possibles
- Tu l’appelles lundi matin
- Tu y vas en laissant l’autre
- Tu ne décroches plus
! Une mauvaise nouvelle annoncée tôt est un problème d’organisation. Tard, c’est une trahison.
§ Un retard se gère par écrit, et par avance.
# 7 | L’heure qui vaut quoi ?
Seul à ton compte, tu veux gagner 2 000 € net par mois.
* Charges sociales et impôts, ordre de grandeur : autant que le net, soit 2 000 €
* Frais fixes (véhicule, assurance, téléphone, outils) : 1 400 € par mois
* Heures vraiment facturées : 100 par mois
?# Combien doit rapporter une heure facturée, en euros ? | 54 | € | 0.01
! (2 000 + 2 000 + 1 400) ÷ 100 = 54 €.
? Pourquoi 100 heures et pas 160 ?
= Devis, trajets, achats, papiers : du travail que personne ne paie directement
- Par paresse
- C’est la loi
- Les jours sont plus courts
! Compter 160 heures, c’est se tromper d’un tiers dès le départ.
? Un concurrent affiche 35 €. Que penses-tu ?
= Il a d’autres revenus, il oublie des frais, ou il ne tiendra pas
- Il est meilleur
- Tu dois faire pareil
- Il triche forcément
! Connaître son vrai coût évite de courir après un prix qui fait couler.
§ Son tarif se calcule à partir de ses heures vendues, pas de ses heures travaillées.
# 7 | La panne gratuite
Six mois après ton chantier, une prise ne marche plus. Le client exige que ce soit gratuit.
* Cause trouvée : un clou de tableau planté dans la gaine
? Est-ce sous ta garantie ?
= Non : c’est un dommage causé après, par quelqu’un d’autre
- Oui, tout est garanti
- Oui, pendant dix ans
- Non, la garantie n’existe pas
! La garantie couvre tes défauts, pas les accidents.
? Comment l’annonces-tu ?
= Tu lui montres le clou, tu expliques, et tu donnes le prix avant de réparer
- « C’est votre faute »
- Tu répares et tu envoies la facture après
- Tu pars
! Voir la cause de ses yeux calme plus que n’importe quel argument.
? Pourquoi le clou était-il là où passe la gaine ?
= Il avait percé juste au-dessus de la prise, là où descend toujours un fil
- Par malchance
- Ta gaine était mal posée
- Le mur était trop fin
! Au-dessus, au-dessous et à côté d’une prise : on ne perce pas. À lui expliquer en partant.
§ On répare la prise, et on répare la relation. Dans cet ordre, mais les deux.
# 8 | Le chantier à perte
Tu relis un chantier terminé. Vendu 9 500 € HT. Prévu : 90 heures et 3 200 € de matériel.
* Réel : 128 heures, 3 650 € de matériel
* Une heure te coûte : 42 €
?# Bénéfice prévu, en euros ? | 2520 | € | 0
! 9 500 − 3 200 − 90 × 42 = 2 520 €.
?# Résultat réel, en euros ? | 474 | € | 0.02
! 9 500 − 3 650 − 128 × 42 = 474 €.
? Les heures en plus : 12 d’attente, 14 de reprises, 12 de demandes « tant que vous êtes là ». Que corriges-tu en premier ?
= Les demandes en plus : chacune devient une ligne signée
- Le prix du café
- Le nombre de salariés
- Rien, c’est la vie
! 12 heures offertes, c’est 504 € : plus que ce qu’il te reste.
§ Un chantier se juge après, chiffres en main. Sinon, on refait les mêmes erreurs au même prix.
# 8 | Le responsable, c’est qui ?
Un incendie dans une maison que tu as rénovée il y a trois ans. L’expert t’appelle.
* Départ : une multiprise derrière la télé
* Ton installation : circuit conforme, essais datés, attestation
? Que lui envoies-tu ?
= Tes essais, tes photos, le schéma et l’attestation, sans commentaire
- Un message d’excuses
- Rien sans avocat
- Une version corrigée des essais
! Des documents faits à l’époque valent mieux que des explications faites aujourd’hui.
? Tu t’aperçois qu’une valeur d’isolement manque sur ta fiche. Tu…
= Le dis tel quel
- Ajoutes un chiffre vraisemblable
- Caches la fiche
- Dis que l’appareil était en panne
! Inventer une mesure transforme un oubli en faute grave.
? La multiprise était surchargée. Ta responsabilité ?
= Elle n’est pas dans ce que tu as installé, mais ton nombre de prises sera regardé
- Totale
- Nulle, tu n’as rien à craindre de personne
- Partagée à 50 %
! Si tu avais posé moins de prises que prévu, la question serait différente.
§ Trois ans après, il ne reste de ton travail que l’installation et les papiers.
# 8 | L’équipe qui grandit
Tu as deux salariés et trop de travail. Tu hésites entre embaucher et sous-traiter.
* Travail en plus : 90 heures par mois, sûres pendant 4 mois
* Salarié : 3 400 € par mois, tout compris
* Sous-traitant : 48 € de l’heure
?# Coût mensuel en sous-traitance, en euros ? | 4320 | € | 0
! 90 × 48.
? Le salarié coûte moins cher par mois. L’embauches-tu ?
= Pas sur ce seul calcul : il faut du travail après les 4 mois, et du temps pour le former
- Oui, 3 400 est plus petit que 4 320
- Non, jamais de salarié
- Oui, pour 4 mois au noir
! Un salarié s’engage pour longtemps. Un sous-traitant part avec le pic.
? Avec un sous-traitant, que vérifies-tu avant de signer ?
= Son assurance décennale, sa déclaration, son attestation de vigilance, et ses habilitations
- La marque de son camion
- Son âge
- Rien, il est recommandé
! S’il n’est pas en règle, tu peux être tenu pour responsable avec lui.
§ Grandir coûte avant de rapporter. On calcule les mauvais mois, pas les bons.
`
);
