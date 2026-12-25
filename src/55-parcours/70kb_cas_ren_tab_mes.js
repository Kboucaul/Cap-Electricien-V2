/** Cas d'école : rénovation, tableaux, mesures (format : 70k_cas_ecole.js). */
ceCas(
  'ren',
  `
# 1 | Le fil vert de 1962
Dans une boîte d’un appartement ancien, tu trouves trois fils : rouge, gris, vert uni. Le client te dit que le vert est la terre.
* Phase supposée (rouge) et gris : 230 V
* Rouge et vert : 230 V
* Gris et vert : 0 V
? Que peux-tu affirmer ?
= Que le gris et le vert sont proches de 0 V : l’un est le neutre, l’autre peut être une terre ou un deuxième neutre
- Que le vert est la terre
- Que le gris est la phase
- Que l’installation est aux normes
! La terre et le neutre sont tous les deux proches de 0 V. La tension seule ne les distingue pas.
? Pour en être sûr ?
= Hors tension, mesurer la continuité du vert jusqu’à la borne de terre du tableau
- Regarder la couleur de plus près
- Demander au voisin
- Le brancher et voir si ça saute
! Un vert uni a pu servir à tout avant les règles actuelles.
§ Les vieilles couleurs racontent une époque, pas une fonction. On identifie par la mesure.
# 2 | Six points, un seul budget
Maison de 1970. Le client a 1 200 €. Tu as relevé :
* Tableau : fusibles à broche, pas de différentiel 30 mA
* Terre : 65 Ω, présente dans la cuisine seulement
* Salle de bains : un radiateur en métal sans terre, à 40 cm de la douche
* Salon : prises jaunies, mais serrées
? Que fais-tu en premier ?
= Poser les différentiels 30 mA et traiter la salle de bains
- Changer les prises jaunies
- Refaire l’éclairage du salon
- Attendre qu’il ait tout le budget
! On va d’abord là où l’eau, le métal et l’absence de protection se rencontrent.
? Avec 65 Ω, la prise de terre convient-elle ?
= Oui, sous 100 Ω avec un branchement de 500 mA
- Non, il faut 10 Ω
- Non, il faut 50 Ω exactement
- Oui, quelle que soit la valeur
! Reste à l’amener jusqu’aux autres pièces.
§ Un petit budget se dépense par ordre de danger, et le reste se note sur le devis pour plus tard.
# 3 | Le mur qu’on ne touche pas
Il faut alimenter une prise contre un mur porteur en béton armé, dans un immeuble de 1974.
* Passage possible : plinthe technique, moulure, saignée
* Diagnostic amiante : non fourni
? La saignée est la plus discrète. Alors ?
= Non : on n’entaille pas un mur porteur, et sans repérage amiante on ne perce pas
- Oui, si elle fait moins de 5 cm
- Oui, si on la rebouche le jour même
- Oui, avec un masque
! Deux raisons indépendantes, et une seule suffirait.
? Le client insiste pour ne rien voir. Tu proposes ?
= Une plinthe technique peinte, avec un compartiment pour les courants faibles
- Un câble collé puis enduit
- Un cordon sous la moquette
- Une prise sur batterie
! Peinte de la couleur du mur, on l’oublie en une semaine.
§ Avant 1997 : amiante. Béton armé : pas de saignée. On pose la question avant de sortir l’outil.
# 4 | Le congélateur de Mme Prieur
Tu refais le tableau d’une maison habitée. Coupure prévue : 6 heures. Elle a un congélateur plein, un respirateur de nuit, et une alarme.
? Que prépares-tu avant de couper ?
= Une alimentation provisoire protégée pour ce qui ne peut pas attendre, et l’heure de fin annoncée
- Rien, 6 heures ça passe
- Un sac de glaçons
- Une rallonge depuis le voisin, sans le prévenir
! Un congélateur fermé tient une journée. Le respirateur, lui, doit être prêt pour la nuit, quoi qu’il arrive.
? À 17 h, tu découvres un circuit inconnu qui alimente la chaudière. Tu…
= Le testes, le repères, le protèges, et tu préviens si l’heure change
- Le laisses débranché sans rien dire
- Le raccordes au hasard
- Reviens la semaine suivante
! Les surprises sont normales en rénovation. Le silence, non.
§ Chez les gens, le planning fait partie de l’installation.
# 5 | La maison en trois couches
Maison de 1955, refaite en 1980, bricolée en 2010. Tu ouvres un interrupteur : un fil en tissu, un H07V-U, et un câble souple.
? Quel est le premier travail sur une telle maison ?
= Un relevé complet : quel fil alimente quoi, dans quel état, avec quelle protection
- Remplacer tous les interrupteurs
- Changer le tableau
- Peindre les boîtes
! Sans relevé, chaque choix est un pari.
? Sur le fil en tissu, tu mesures 0,4 MΩ d’isolement. Verdict ?
= Il est sous 0,5 MΩ : on l’abandonne et on tire du neuf
- Il a tenu 70 ans, il tiendra encore
- On ajoute du ruban isolant
- On met un différentiel et on le garde
! Le caoutchouc sec tombe en poussière au premier pliage : il sera pire après ton passage.
? Le client demande un prix ferme tout de suite. Tu réponds ?
= Un prix pour ce qui est vu, et une ligne « découvertes » chiffrée à l’heure
- Un prix au hasard
- Gratuit s’il y a des surprises
- « On verra bien »
! Écrire ce qu’on ne sait pas évite la dispute de la fin.
§ Une vieille maison se lit comme des couches de terrain. On relève d’abord, on promet ensuite.
# 6 | Le différentiel qui révèle tout
Tu poses un 30 mA dans une maison qui n’en avait jamais eu. Il tombe aussitôt. Le client : « Avant votre passage, ça marchait ! »
* Isolement global, tout branché : 0,008 MΩ
? Que lui expliques-tu ?
= Le défaut existait déjà ; personne ne le voyait, et maintenant l’appareil le montre
- Que le différentiel est défectueux
- Qu’il faut s’habituer
- Qu’il a trop d’appareils
! La maison fuyait depuis des années. C’est justement ce qu’on voulait savoir.
?# À 0,008 MΩ, quelle fuite sous 230 V, en mA ? | 28,8 | mA | 0.03
! 230 ÷ 8 000 = 0,0288 A : largement de quoi faire tomber un 30 mA, qui coupe entre 15 et 30.
+ Tu débranches tout. L’isolement remonte à 0,08 MΩ, le différentiel tient… jusqu’au soir.
? Ta suite ?
= Circuit par circuit, hors tension, jusqu’à trouver les mauvais fils, puis les remplacer
- Un 300 mA à la place
- Remettre l’ancien tableau
- Facturer et partir
! 0,08 MΩ reste six fois sous le minimum. Ça retombera.
§ Un différentiel neuf sur du vieux trouve ce que tout le monde ignorait. On le dit au client avant, pas après.
# 6 | Le neutre commun
En refaisant un tableau de 1978, tu trouves un seul gros fil bleu pour trois circuits, chacun avec sa phase.
* Installation : monophasée
* Phases : trois fils de 2,5 mm², fusibles de 20 A
* Neutre commun : 2,5 mm²
?# Si les trois circuits sont à 15 A, quel courant dans le neutre, en ampères ? | 45 | A | 0
! En monophasé, les trois retours s’additionnent : 3 × 15 = 45 A dans un fil prévu pour 20.
? Pourquoi aucun fusible n’a jamais fondu ?
= Chaque fusible ne voit que sa phase : personne ne surveille le neutre
- Les fusibles étaient trop vieux
- Le neutre ne chauffe pas
- La terre aidait
! C’est le fil le plus chargé, et le seul sans protection.
? Que fais-tu ?
= Un neutre par circuit, chacun sur le même disjoncteur que sa phase
- Un neutre commun en 6 mm²
- Un seul disjoncteur de 63 A
- Rien, ça a tenu 40 ans
! C’est aussi obligatoire pour que les différentiels fonctionnent.
§ Un neutre partagé porte la somme. Une phase, un neutre, un disjoncteur.
# 6 | La cloison humide
Tu dois ajouter une prise dans une cuisine en rez-de-jardin. Le mur est froid, la peinture cloque au bas.
* Isolement d’une prise existante sur ce mur : 0,7 MΩ
* Prises des autres murs : plus de 200 MΩ
? 0,7 est au-dessus du minimum. Poses-tu la nouvelle prise ici ?
= Non : l’écart montre que l’eau est déjà dans la boîte
- Oui, c’est conforme
- Oui, plus haut de 10 cm
- Non, il faut 0,5 pile
! Demain il pleuvra, et 0,7 deviendra 0,2.
? Que dis-tu au client ?
= De traiter l’humidité d’abord, et de laisser la prise sur un mur sain
- De chauffer davantage
- De peindre avec une peinture étanche
- Que ce n’est pas ton métier, sans autre mot
! Tu ne répares pas le mur, mais tu dois signaler ce que tu as vu.
§ On ne construit pas une installation neuve dans un mur malade.
# 7 | Le plafond de l’entresol
Tu dois poser 12 spots LED dans un faux plafond, sous 20 cm de laine de verre, au-dessus d’une chambre.
* Spots choisis par le client : modèles ouverts, non prévus pour être couverts
? Quel est le risque ?
= Sans refroidissement, le driver et le spot surchauffent : panne, voire feu
- La laine absorbe la lumière
- Aucun, une LED ne chauffe pas
- Le différentiel tombera
! Une LED chauffe peu, mais dans un sac de couchage, tout finit par chauffer.
? Deux solutions correctes ?
= Des spots prévus pour être recouverts, ou une protection qui garde un vide autour
- Couper la laine en carrés, ou baisser la tension
- Des spots plus puissants, ou un ventilateur
- Du ruban aluminium
! On ne découpe pas l’isolant à tout va : on perd la chaleur de la chambre, et de l’air humide passe.
?# 12 spots de 6 W : quel courant au total, en ampères ? | 0,31 | A | 0.05
! 72 ÷ 230 = 0,31 A. Presque rien. Mais l’appel de courant au démarrage peut dépasser 100 fois cette valeur, pendant un instant.
§ Un spot encastré se choisit d’abord d’après ce qu’il y a au-dessus.
# 7 | La salle de bains sans terre
Appartement de 1965 au 4e étage. Pas de terre dans les étages. Le client veut un sèche-serviettes et un lave-linge dans la salle de bains.
? Peux-tu utiliser la conduite d’eau comme prise de terre ?
= Non, c’est interdit, et un tronçon en plastique peut l’avoir coupée
- Oui, si elle est en cuivre
- Oui, au-dessus du 3e étage
- Oui, avec un collier neuf
! Et le jour d’un défaut, toute la colonne d’eau de l’immeuble serait sous tension.
? D’où faire venir la terre ?
= De la colonne de l’immeuble, avec l’accord de la copropriété
- D’un piquet dans un pot de fleurs
- Du neutre
- Du radiateur du chauffage central
! C’est une partie commune : syndic, vote parfois, et une colonne qui servira à tous.
? En attendant ?
= Des appareils de classe II et un 30 mA, et pas de lave-linge ici
- Le lave-linge sur une rallonge
- Un disjoncteur 10 A
- Rien, tout est permis
! Le lave-linge est de classe I : sans terre, son premier défaut est pour celui qui le touche.
§ Pas de terre ? On n’en invente pas une. On limite à la classe II et on fait venir la vraie.
# 7 | Le relevé qui ment
Tu numérotes les circuits d’un vieux tableau. Tu coupes le fusible 4 : la cuisine s’éteint. Tu notes « 4 : cuisine ».
+ Le lendemain, 4 coupé, un collègue prend une décharge dans la cuisine.
? Qu’avais-tu oublié ?
= De vérifier chaque point de la pièce : la hotte était sur un autre circuit
- De mettre des gants
- De couper le 5
- De noter la date
! « La cuisine s’éteint » voulait dire « la lampe s’éteint ».
? La bonne méthode ?
= Couper un seul circuit et tester toutes les prises, lampes et sorties de câble de la maison
- Couper pièce par pièce
- Demander au propriétaire
- Se fier aux couleurs
! C’est long. Une heure de repérage évite une journée d’erreurs.
? Et tant que ce n’est pas fini ?
= On consigne par le général, et le VAT a le dernier mot
- On travaille d’une main
- On ne travaille que le jour
- On prévient la famille
! Le repérage aide à choisir. Le VAT autorise.
§ Un circuit porte le nom de tout ce qu’il alimente, pas de la première chose qui s’éteint.
# 8 | Garder ou refaire
Maison de 1995 en vente. L’acheteur te demande : « On refait tout ? »
* Terre : 40 Ω, présente partout
* Tableau : un seul différentiel 30 mA de 40 A, disjoncteurs
* Fils : H07V-U sous gaine, 2,5 et 1,5 mm², isolement supérieur à 100 MΩ
* Cuisine : 3 prises, plaque sur un circuit en 4 mm² sous 32 A
? Quel est le défaut le plus grave ?
= La plaque : du 4 mm² protégé à 32 A au lieu de 25
- Le nombre de prises
- Le différentiel unique
- L’âge de la maison
! C’est le seul point où un fil peut chauffer sans que rien ne coupe.
? Ta réponse à l’acheteur ?
= On garde les fils, on refait le tableau, la ligne de la plaque et la cuisine
- On refait tout, c’est plus simple
- On ne touche à rien
- On change seulement les prises
! Remplacer des fils sains coûte cher et n’apporte rien.
? Pour la plaque, en attendant les travaux ?
= Un disjoncteur 25 A tout de suite, et moins de feux en même temps
- Un disjoncteur 40 A
- Rien, elle marche
- Une multiprise
! On ramène la protection à ce que le fil supporte. C’est provisoire et immédiat.
§ Rénover, c’est savoir quoi garder. On le prouve par des mesures, pas par une date de construction.
# 8 | Le mystère des 80 volts
Ancienne ferme. Entre l’évier en inox et le robinet, le chien refuse de boire et toi, tu sens un picotement.
* Évier et robinet : 78 V alternatif
* Prise de terre de la maison : 480 Ω
* Pompe du puits : dans la cave, classe I
? Que raconte cette mesure ?
= Une masse en défaut n’est pas ramenée à zéro, car la terre est trop mauvaise
- C’est de l’électricité statique
- C’est normal à la campagne
- L’évier est mal nettoyé
! Avec 480 Ω, le courant de défaut reste trop faible pour faire tomber la tension, et peut-être pour faire couper.
?# Quel courant part à la terre si 78 V restent sur 480 Ω, en mA ? | 163 | mA | 0.03
! 78 ÷ 480 = 0,163 A. Un 30 mA aurait coupé : il n’y en a donc pas, ou il est mort.
? L’ordre des travaux ?
= Couper la pompe, poser un 30 mA, refaire la terre, puis relier tout le métal
- Refaire la terre d’abord et laisser la pompe tourner
- Changer l’évier
- Mettre un tapis en caoutchouc
! On supprime la source, on met la protection qui coupe, puis on construit durablement.
§ Un picotement est un avertissement. La prochaine fois, quelqu’un sera mouillé.
# 8 | La réception difficile
Fin d’une rénovation complète. Le client refuse de payer : « Le salon n’a que 6 prises, et l’interrupteur de la chambre est à gauche. »
* Plan signé : 7 prises dans le salon de 28 m², interrupteur à droite de la porte
* Posé : 6 prises, interrupteur à gauche
? Sur les prises, qui a raison ?
= Lui : la norme et le plan signé en demandent 7
- Toi : 5 suffisent toujours
- Personne
- L’architecte
! 28 m² ÷ 4 = 7. Au-dessus de 20 m², la surface compte.
? Sur l’interrupteur ?
= Lui aussi : on a changé le sens de la porte sans le faire écrire
- Toi : gauche ou droite, c’est pareil
- La norme impose la droite
- Le menuisier
! Un changement en cours de chantier se note et se signe, même pour un interrupteur.
? Tu proposes ?
= Un procès-verbal avec ces deux réserves, une date de reprise, et le paiement du reste
- Un avocat
- Une remise de 50 %
- De reprendre ton matériel
! Les réserves permettent d’accepter le chantier sans abandonner ce qui manque.
§ La fin du chantier se prépare au début : un plan signé, et chaque changement écrit.
`
);
ceCas(
  'tab',
  `
# 1 | Lequel protège qui ?
Une rangée : un interrupteur différentiel 40 A 30 mA, puis cinq disjoncteurs.
? Quelqu’un touche la carcasse d’un lave-linge en défaut. Qui coupe ?
= L’interrupteur différentiel
- Le disjoncteur du lave-linge
- Les deux ensemble, toujours
- Personne
! La fuite passe par la terre : c’est la différence entre l’aller et le retour qui le fait agir.
? Un tournevis relie phase et neutre dans une prise. Qui coupe ?
= Le disjoncteur de cette prise
- L’interrupteur différentiel
- Le parafoudre
- Le compteur
! Aucun courant ne part à la terre. C’est le magnétique du disjoncteur qui réagit.
§ Fuite : le différentiel. Trop de courant : le disjoncteur. Ils ne se remplacent pas.
# 2 | Le coffret trop court
Un T4 a besoin de : 3 interrupteurs différentiels, 14 disjoncteurs, un contacteur de 1 module, un télérupteur.
* Interrupteur différentiel : 2 modules
* Disjoncteur Ph+N : 1 module
?# Combien de modules en tout ? | 22 | modules | 0
! 3 × 2 + 14 + 1 + 1 = 22.
?# Et avec 20 % de réserve ? (arrondi au-dessus) | 27 | modules | 0
! 22 × 1,2 = 26,4, donc 27.
? Coffret de 2 rangées de 13 ou de 3 rangées de 13 ?
= 3 rangées : 26 places ne suffisent pas
- 2 rangées : 26, c’est presque pareil
- 2 rangées, sans réserve
- 4 rangées, obligatoire
! Il manquerait une place tout de suite, et toutes les autres dans deux ans.
§ Le coffret se choisit avec la réserve comprise, pas avec l’espoir que rien ne change.
# 3 | Le tableau sans étiquettes
Tableau de 1988 : 9 disjoncteurs, aucun repère. Tu veux savoir ce que chacun alimente, client présent, sans tout couper trop longtemps.
? La méthode la plus sûre ?
= Un circuit coupé à la fois, et on teste toute la maison
- On suit les fils à l’œil
- On regarde les calibres et on devine
- On coupe tout et on rallume au hasard
! Un calibre donne une idée, pas une preuve.
+ Le disjoncteur 7 baissé, rien ne s’éteint.
? Que fais-tu du 7 ?
= Tu cherches encore : extérieur, cave, VMC, alarme, et tu ne le supprimes pas avant d’avoir trouvé
- Tu l’enlèves, il ne sert à rien
- Tu le marques « libre »
- Tu le remplaces par un cache
! Le jour où la pompe de relevage de la cave ne partira pas, ce sera le 7.
§ Un circuit inconnu reste un circuit. On écrit « à identifier », pas « inutile ».
# 4 | Le parafoudre au bout du monde
Un collègue a posé un parafoudre. Les fils font 70 cm vers la phase et 60 cm vers la terre.
? Pourquoi la longueur est-elle un défaut ?
= La montée du courant est si brutale que chaque mètre de fil ajoute environ 1 000 V
- Le fil coûte cher
- La résistance devient trop forte
- Le parafoudre ne voit plus la foudre
! À ces vitesses, c’est l’effet de bobine du fil qui compte, pas sa résistance.
? Quelle longueur totale viser ?
= 50 cm au plus
- 2 m
- 5 cm
- Peu importe avec du gros fil
! Phase, parafoudre, terre : la somme des trois bouts.
? Comment faire si le tableau est grand ?
= Placer le parafoudre près du bornier de terre et amener la phase jusqu’à lui et repartir
- Enrouler les fils pour faire propre
- Mettre deux parafoudres
- Passer les fils derrière le coffret
! Le câblage « en V » : on passe par ses bornes au lieu de faire une dérivation.
§ Un parafoudre bien choisi et mal câblé ne protège rien.
# 5 | Triphasé, pour quoi faire ?
Client en 12 kVA triphasé. Il a une plaque de 7 kW monophasée. Tout coupe quand il cuisine.
* 12 kVA triphasé : 20 A par phase
?# Combien d’ampères demande la plaque à fond ? | 30,4 | A | 0.03
! 7 000 ÷ 230 = 30,4 A, sur une seule phase.
? Pourquoi ça coupe alors que 7 kW, c’est moins que 12 kVA ?
= La plaque est sur une seule phase, limitée à 20 A
- Le compteur est mal réglé
- La plaque est en court-circuit
- Le neutre est trop petit
! 12 kVA se partagent en trois fois 4.
? Deux sorties possibles ?
= Raccorder la plaque sur deux phases si la notice le permet, ou repasser en monophasé
- Un disjoncteur 40 A sur la phase 1
- Trois plaques
- Un parafoudre triphasé
! Beaucoup de plaques acceptent « 2 phases + neutre ». En monophasé, 12 kVA donnent 60 A d’un coup.
§ En triphasé, on raisonne phase par phase. Le total ne veut rien dire.
# 6 | Le différentiel qui chauffe
Rangée sous un interrupteur différentiel 40 A. Il est brun autour des bornes. Il ne tombe jamais.
* Pince sur l’arrivée, un soir d’hiver : 51 A
* Dessous : trois radiateurs, un chauffe-eau, la cuisine
? Pourquoi n’a-t-il pas coupé à 51 A ?
= Il ne protège pas contre les surcharges : il ne regarde que les fuites
- Il est en panne
- 51 A, c’est normal pour un 40
- Il coupe seulement en été
! Le 40 A dit ce que ses contacts supportent, pas à quoi il coupe.
? Qui aurait dû limiter ?
= Celui qui a composé la rangée : amont ou aval, l’un des deux devait être respecté
- Le client
- Le disjoncteur du chauffe-eau
- Le parafoudre
! Le branchement est réglé à 60 A : la règle de l’amont demandait un 63 A.
? Que fais-tu ?
= Un 63 A neuf, ou deux rangées, et on recoupe les fils noircis
- Un ventilateur
- Un 30 mA de plus en série
- On serre plus fort
! Un appareil qui a chauffé se remplace : ses ressorts sont détendus.
§ Un interrupteur différentiel trop petit brûle en silence. Personne d’autre ne le surveille.
# 6 | Le repiquage de trop
Pour gagner du temps, un collègue a alimenté quatre disjoncteurs en pontant de l’un à l’autre avec du 2,5 mm².
* Disjoncteurs : 20 A, 20 A, 16 A, 32 A
? Quel est le problème ?
= Le premier pont porte la somme des quatre, dans un fil prévu pour 20 A
- C’est laid
- Il manque un neutre
- Il faut du fil souple
! Jusqu’à 88 A en théorie. Aucun appareil ne protège ce bout de fil.
? Même avec du 10 mm², tu ne ferais pas ça. Pourquoi ?
= Deux fils de sections différentes dans une borne serrent mal, et tout dépend de la première
- Le 10 mm² est interdit en tableau
- Le 10 mm² est trop lourd
- C’est trop rapide à faire
! Une borne accepte ce que sa notice dit. Au-delà, elle chauffe.
? La bonne solution ?
= Un peigne, ou un répartiteur avec un fil par départ
- Un domino dans le coffret
- Un seul disjoncteur 63 A
- De la soudure
! Le peigne porte 63 A ou plus et donne la même alimentation à chacun.
§ Dans un tableau, on distribue. On ne fait pas la chaîne.
# 6 | Presque parfait
Tu contrôles un tableau neuf. Tout semble bon : 3 différentiels, 15 circuits, étiquettes, terre.
* Différentiel 1, type AC : 6 circuits, dont le lave-linge
* Différentiel 2, type A : 9 circuits
* Différentiel 3, type A : la borne de recharge
? Combien de fautes vois-tu ?
= Deux : lave-linge sous un type AC, et 9 circuits sous le deuxième
- Aucune
- Une seule
- Quatre
! 8 circuits au plus par interrupteur différentiel, et le lave-linge demande un type A.
? La correction la plus simple ?
= Mettre le lave-linge à la place d’un éclairage du deuxième, et passer un autre circuit sur le premier
- Supprimer un circuit
- Mettre tout sous le troisième
- Ajouter un parafoudre
! Il faut finir avec 8 circuits au plus sur le deuxième, lave-linge compris. Un échange, puis un transfert.
§ On contrôle un tableau avec une liste, pas avec une impression.
# 7 | La sélectivité perdue
Dans un petit hôtel, un court-circuit dans une chambre éteint tout l’étage.
* Chambre : C16
* Tête d’étage : C25
* Courant de court-circuit à la chambre : 900 A
? Pourquoi les deux tombent-ils ?
= 900 A dépassent le seuil magnétique des deux : ils réagissent en même temps
- Le C25 est trop petit
- Le C16 est en panne
- Il y a deux courts-circuits
! C16 : 80 à 160 A. C25 : 125 à 250 A. À 900, tout le monde voit rouge.
? Comment garder l’étage allumé ?
= Un appareil de tête sélectif ou retardé, choisi dans les tableaux du fabricant
- Un C32 en tête
- Un C10 dans la chambre
- Un fusible dans la lampe
! Changer de calibre ne suffit pas quand le court-circuit est aussi fort. Il faut du temps ou une vraie coordination.
? Pour une surcharge à 24 A dans la chambre, qui coupe ?
= Le C16 seul : le C25 ne la voit même pas
- Le C25 seul
- Les deux
- Aucun
! Sur les surcharges, l’écart de calibre suffit.
§ Sélectifs en surcharge ne veut pas dire sélectifs en court-circuit. Ça se vérifie dans une table.
# 7 | Le pouvoir de coupure oublié
Un atelier est à 15 m du transformateur. Le tableau est équipé de disjoncteurs domestiques.
* Marquage : 4500 dans un rectangle
* Court-circuit calculé à l’arrivée : 9 kA
? Que se passe-t-il lors d’un court-circuit franc ?
= Le disjoncteur peut ne pas réussir à couper : arc entretenu, explosion du boîtier
- Il coupe plus vite
- Il coupe normalement, 4 500 est très grand
- Le transformateur coupe à sa place, sans risque
! Il est construit pour interrompre 4 500 A, pas 9 000.
? Dans une maison au bout d’une ligne, pourquoi 3 000 A suffisent-ils ?
= Les câbles du réseau et du branchement limitent le courant
- Les gens font attention
- La tension est plus basse
- Le différentiel aide
! Chaque mètre de câble ajoute de la résistance : le court-circuit devient plus faible.
? Tu choisis ?
= Des appareils de 10 kA, ou une association prévue par le fabricant avec la tête
- Des 6 kA
- Des calibres plus gros
- Deux appareils en série
! Le pouvoir de coupure doit dépasser le court-circuit possible à cet endroit précis.
§ Près du transformateur, on demande d’abord : combien en cas de court-circuit ?
# 7 | Le tableau qui sent le poisson
Odeur étrange près d’un tableau, plus forte le soir. Rien ne tombe.
* Caméra, tableau chargé : borne du disjoncteur 6 à 96 °C, les autres à 38
* Courant dans ce départ : 11 A
? 11 A sur un C20, est-ce la cause ?
= Non : le courant est faible, c’est le contact qui est mauvais
- Oui, il est surchargé
- Oui, un C20 chauffe toujours
- Non, c’est la caméra
! Un écart de 58 °C avec les voisins, à courant modéré : la borne.
?# Si le contact fait 0,3 Ω, combien de watts à 11 A ? | 36 | W | 0.03
! 0,3 × 11² = 36 W, dans un point minuscule et sans air.
? Pourquoi une odeur de poisson ?
= Certains plastiques des bornes dégagent cette odeur quand ils surchauffent
- Une souris
- L’ozone de la foudre
- L’humidité
! C’est un signe connu : on coupe et on cherche tout de suite.
§ Une odeur dans un tableau est une mesure. On coupe avant de comprendre.
# 8 | Refaire sans arrêter
Cabinet médical, ouvert six jours sur sept. Il faut changer le tableau. Un frigo à vaccins, un serveur, 14 circuits.
* Coupure maximale acceptée : dimanche, 8 heures
? Quelle préparation fait gagner le plus de temps ?
= Câbler et tester le nouveau tableau à l’atelier, avec un repérage complet des anciens départs
- Venir plus nombreux
- Couper dès samedi soir
- Acheter des outils neufs
! Le jour J, il ne reste qu’à transférer des fils déjà numérotés.
? Le frigo à vaccins ?
= Une alimentation provisoire protégée, testée avant la coupure
- 8 heures, ça tient
- Des glaçons
- Le débrancher en dernier
! On ne parie pas sur des vaccins. Et on note la température avant et après.
? À 16 h, il reste deux circuits douteux. Tu…
= Remets en service ce qui est contrôlé, laisses ces deux-là consignés, et l’écris
- Branches tout, on verra lundi
- Prolonges jusqu’à minuit sans prévenir
- Remets l’ancien tableau
! Mieux vaut une salle d’attente sans prise qu’un doute sous tension.
§ Une refonte se gagne la semaine d’avant.
# 8 | Le client qui veut 63 A
Commerce en 9 kVA monophasé, réglé à 45 A. Il veut 12 kVA pour une vitrine froide. Arrivée en 10 mm² sur 22 m, posée en apparent.
* Courant admissible du câble dans ces conditions : 57 A
* Nouveau réglage nécessaire : 60 A
? Le câble convient-il ?
= Non : 57 A admissibles pour une protection à 60
- Oui, 57 est presque 60
- Oui, la vitrine ne prend que 6 A
- Non, il faut du 50 mm²
! Courant d’emploi ≤ protection ≤ courant admissible. La dernière condition casse.
?# Chute de tension actuelle à 45 A (0,0225 Ω·mm²/m), en volts ? | 4,5 | V | 0.04
! 2 × 0,0225 × 22 × 45 ÷ 10 = 4,46 V, soit 1,9 %.
? La suite logique ?
= Remplacer l’arrivée en 16 mm², vérifier les différentiels, puis demander le changement d’abonnement
- Demander l’abonnement et voir si ça tient
- Régler à 60 A tout de suite
- Mettre la vitrine sur une prise du bureau
! Dans cet ordre : sinon, le jour du changement, l’installation n’est plus protégée.
§ Un abonnement plus gros commence par le câble qui l’amène.
# 8 | La panne d’après chantier
Trois jours après ta refonte, le client appelle : le différentiel 2 tombe le soir.
* À la livraison : isolement supérieur à 100 MΩ sur chaque circuit, déclenchement à 23 mA
* Depuis : il a branché un aquarium, une box, un téléviseur et un onduleur informatique sur le même circuit
? Par quoi commences-tu ?
= Relire tes essais, puis mesurer la fuite actuelle à la pince
- T’excuser et changer le différentiel
- Dire que ce n’est pas ta faute
- Refaire le tableau
! Tes essais datés montrent que l’installation était saine : on cherche ce qui a changé.
* Fuite sur ce circuit : 19 mA
? Conclusion ?
= Une somme de petites fuites, à répartir sur deux différentiels
- Un défaut dans l’aquarium, forcément
- Ton tableau est mal câblé
- Le différentiel est trop sensible
! On vérifie quand même l’aquarium : eau et électricité ne font pas bon ménage.
? Qui paie ?
= Ça se discute, mais tes mesures écrites évitent que ce soit une dispute
- Toi, forcément
- Lui, forcément
- L’assurance
! Un geste commercial est possible quand on sait qu’on n’a pas commis de faute.
§ Une fiche d’essais datée vaut un témoin.
`
);
ceCas(
  'mes',
  `
# 1 | Le multimètre muet
Tu mesures une prise que tu sais bonne. L’écran affiche 0,3 V.
* Sélecteur : V continu
* Cordons : COM et VΩ
? Quelle est l’erreur ?
= Le sélecteur est en continu : le secteur est alternatif
- Les cordons sont inversés
- La prise est morte
- La pile est vide
! En moyenne, une vague vaut zéro. En position continu, c’est ce que l’appareil affiche.
? Pourquoi cette erreur est-elle dangereuse ?
= On peut croire le circuit hors tension
- Elle détruit l’appareil
- Elle fait sauter le disjoncteur
- Elle ne l’est pas
! C’est pour ça qu’on ne prouve jamais une absence de tension avec un multimètre.
§ Avant de croire l’écran, on relit le sélecteur, les bornes et l’unité.
# 2 | La pince qui dit zéro
Tu pinces le câble d’un radiateur qui chauffe. La pince affiche 0,0 A.
? Pourquoi ?
= Tu as entouré l’aller et le retour ensemble
- Le radiateur ne consomme rien
- La pince ne mesure que le continu
- Le câble est blindé
! Les deux champs magnétiques s’annulent.
? Où pincer ?
= Un seul fil, par exemple au tableau, sur la phase du disjoncteur
- Sur la gaine, plus près du radiateur
- Sur le fil de terre
- Autour du tableau entier
! Un accessoire séparateur de fils permet aussi de le faire sur une prise.
?# Tu lis 6,5 A sous 230 V. Quelle puissance, en watts ? | 1495 | W | 0.02
! 6,5 × 230 = 1 495 W : c’est bien un radiateur de 1 500 W.
§ Une pince, un seul fil. Et un zéro surprenant se vérifie.
# 3 | Le bip trompeur
Tu testes la terre d’une prise au bipeur : ça bipe. Le client a pourtant pris une décharge sur sa machine à laver.
* Seuil du bip : 40 Ω
* Valeur affichée : 31 Ω
? La liaison est-elle bonne ?
= Non : un fil de terre de 20 m fait moins de 0,2 Ω
- Oui, ça bipe
- Oui, 31 est sous 100
- On ne peut pas savoir
! 100 Ω, c’est la limite de la prise de terre dans le sol, pas celle du fil.
? Où est probablement le défaut ?
= Une connexion oxydée ou desserrée sur le vert-jaune
- Dans le piquet
- Dans la phase
- Dans le multimètre
! 31 Ω sur un fil, c’est un mauvais contact.
§ Le bip dit « peut-être ». Le chiffre dit oui ou non.
# 4 | Isolement : la vie de l’électronique
Tu dois mesurer l’isolement d’un appartement meublé, sous 500 V continus.
? Avant d’appuyer sur le bouton, tu…
= Coupes, débranches les appareils, isoles le parafoudre, et relies phase et neutre
- Coupes seulement le général
- Préviens les voisins
- Règles l’appareil sur 1 000 V pour aller plus vite
! 500 V tueraient une box ou un variateur. Relier phase et neutre évite de les traverser.
* Résultat : 0,31 MΩ
? Tu as oublié quelque chose de courant. Quoi ?
= Un appareil fixe encore raccordé : voyant, minuterie, détecteur
- De tourner le différentiel
- De brancher la terre
- De changer la pile
! Un voyant ou un détecteur a ses propres résistances. On les isole avant de conclure à un défaut.
+ Tu débranches un détecteur : 180 MΩ.
? Tu notes ?
= 180 MΩ, avec la mention du détecteur débranché pour l’essai
- 0,31 MΩ
- La moyenne des deux
- Rien
! On écrit les conditions : c’est ce qui rend la mesure utile dans cinq ans.
§ Une mesure sans ses conditions est un chiffre, pas une preuve.
# 5 | La boucle et la terre
Maison en TT. Tu n’as pas de place pour planter des piquets. Tu mesures l’impédance de boucle phase-terre.
* Boucle : 48 Ω
* Branchement : 500 mA
? Peux-tu en déduire quelque chose sur la prise de terre ?
= Oui : elle vaut un peu moins de 48 Ω, donc elle convient
- Non, ça n’a aucun rapport
- Oui : elle vaut 96 Ω
- Oui : elle vaut 0 Ω
! La boucle comprend la terre de la maison et celle du transformateur. Si le tout fait 48, une partie fait moins.
?# Quel courant de défaut franc, en ampères ? | 4,8 | A | 0.03
! 230 ÷ 48 = 4,8 A : 160 fois le seuil d’un 30 mA, mais bien trop peu pour un disjoncteur.
? Un voisin a une boucle de 0,4 Ω. Il se vante d’une terre exceptionnelle. Ton avis ?
= C’est suspect : le neutre est peut-être relié à la terre dans son installation
- Bravo
- Son appareil est en ohms continus
- Il habite près de la mer
! Une vraie prise de terre descend rarement si bas. Il faut vérifier, pas féliciter.
§ Une mesure trop belle mérite autant de méfiance qu’une mesure trop mauvaise.
# 6 | La température du voisin
Caméra thermique sur un tableau : une barre de cuivre brillante affiche 27 °C, l’isolant juste à côté 74 °C.
? Laquelle crois-tu ?
= L’isolant : le métal poli reflète la température de la pièce
- La barre, c’est du métal
- La moyenne
- Aucune
! Le cuivre brillant émet très peu. La caméra y voit un miroir.
? Comment avoir la vraie valeur ?
= Coller un ruban mat hors tension, ou viser l’isolant au contact
- S’approcher à 5 cm
- Éteindre la lumière
- Souffler dessus
! Une surface mate et sombre donne une bonne mesure.
+ Tableau presque sans charge ce matin-là : 6 A sur 40.
? Que vaut ton contrôle ?
= Peu : l’échauffement dépend du carré du courant, il faut revenir en charge
- Il est définitif
- Il est meilleur, on voit mieux
- Il faut diviser par deux
! À 6 A au lieu de 30, un mauvais contact chauffe 25 fois moins.
§ La thermographie se fait en charge, sur des surfaces mates, et se compare aux voisins.
# 6 | Le différentiel paresseux
Tu testes les quatre différentiels d’une maison au contrôleur.
* 1 : 24 mA, 31 ms
* 2 : 29 mA, 180 ms
* 3 : 41 mA, 90 ms
* 4 : 21 mA, 25 ms
? Lequel remplaces-tu sans discuter ?
= Le 3 : il coupe au-dessus de 30 mA
- Le 2 : il est lent
- Le 4 : il est trop sensible
- Aucun
! Il devrait avoir coupé avant 30. Il laisse passer 41.
? Et le 2 ?
= Il est dans les limites, mais bien plus lent que les autres : à surveiller, ou à changer
- Il est interdit
- Il est meilleur
- Il faut l’huiler
! 300 ms est le maximum à 30 mA. À côté de trois autres à 30 ms, il vieillit.
? Pourquoi le bouton test n’avait-il rien montré ?
= Il injecte beaucoup plus que 30 mA : il prouve que ça bouge, pas à partir de quand
- Il est relié au compteur
- Il teste la terre
- Il était coincé
! Le bouton est un contrôle d’utilisateur. Le seuil se mesure avec un appareil.
§ Conforme ne veut pas dire en forme. On compare, on note, on suit.
# 6 | Le fantôme de 60 volts
Tu veux raccorder une lampe sur un fil inutilisé. Multimètre, fil et neutre : 62 V.
? Que fais-tu ?
= Tu reprends la mesure avec un VAT ou un appareil basse impédance
- Tu notes : circuit en 62 V
- Tu raccordes, 62 V c’est peu
- Tu appelles le distributeur
! Une vraie tension tient sous une petite charge. Un couplage s’effondre.
* Au VAT : rien
? C’est donc un fil mort. Tu peux y aller ?
= Pas encore : on vérifie d’où il vient et on le consigne comme les autres
- Oui, tout de suite
- Oui, avec un gant
- Non, il faut l’arracher
! Il est mort maintenant. S’il est relié à un télérupteur ou à une horloge, il peut s’animer.
§ Un fil sans tension n’est pas encore un fil sans danger.
# 7 | Les 62 %
Tu mesures une prise de terre avec deux piquets. Le second est à 40 m.
* Piquet de mesure à 20 m : 41 Ω
* À 25 m : 47 Ω
* À 30 m : 55 Ω
? Peux-tu annoncer 47 Ω ?
= Non : les valeurs montent sans palier, les zones d’influence se touchent
- Oui, c’est la moyenne
- Oui, c’est à 62 %
- Non, il faut prendre la plus petite
! À la bonne distance, bouger le piquet de quelques mètres ne change presque rien.
? Que faire ?
= Éloigner davantage le second piquet et refaire les trois mesures
- Arroser le sol
- Planter plus profond le piquet de mesure
- Diviser par deux
! On cherche le palier : c’est lui qui prouve la valeur.
?# Second piquet à 60 m. À combien de mètres mettre celui de mesure ? | 37 | m | 0.03
! 62 % de 60 = 37,2 m.
§ Une seule valeur de terre ne prouve rien. Trois valeurs voisines, oui.
# 7 | Le wattheure manquant
Un client trouve sa facture trop haute. Il te montre son compteur, tout éteint.
* Puissance affichée, maison « éteinte » : 310 VA
* Pince sur la phase d’arrivée : 1,35 A
?# Combien de kWh par an si ce niveau est permanent, avec 250 W réels ? | 2190 | kWh | 0.03
! 0,25 × 8 760 = 2 190 kWh : autant qu’un chauffe-eau.
? Pourquoi 310 VA et seulement 250 W ?
= Des alimentations électroniques : le cos φ n’est pas de 1
- Le compteur ment
- La pince est fausse
- Il y a une fuite à la terre
! L’énergie facturée se compte en watts, pas en voltampères.
? Comment trouver le coupable ?
= Baisser les disjoncteurs un par un en regardant la valeur
- Changer le compteur
- Débrancher la terre
- Attendre la prochaine facture
! La marche la plus haute désigne le circuit. Souvent : une VMC, une pompe, un vieux congélateur.
§ On écoute une maison la nuit. Ce qui tourne sans raison coûte toute l’année.
# 7 | Deux appareils, deux vérités
Sur un variateur de vitesse, ton multimètre indique 5,2 A et celui du collègue 7,1 A.
* Le tien : valeur moyenne redressée
* Le sien : TRMS
? Qui croire ?
= Le sien : le courant d’un variateur est déformé
- Le tien : il est plus récent
- La moyenne : 6,15 A
- Aucun des deux
! Ton appareil calcule comme si c’était une belle sinusoïde.
? Quelle est la conséquence si on dimensionne avec 5,2 ?
= Un câble et une protection trop petits, qui chauffent
- Aucune
- Une facture plus basse
- Un moteur plus rapide
! C’est la valeur efficace vraie qui échauffe le cuivre.
?# De combien l’échauffement est-il sous-estimé ? (7,1² ÷ 5,2²) | 1,86 | fois | 0.03
! 50,4 ÷ 27 = 1,86 : presque le double de chaleur.
§ Face à l’électronique, on demande TRMS avant de demander combien.
# 8 | Le rapport qu’on conteste
Tu as contrôlé un gîte et conclu : « Dangereux ». Le propriétaire produit un autre rapport, qui dit « Conforme ».
* Toi : terre 310 Ω en août, barrette ouverte
* L’autre : terre 88 Ω en février, barrette fermée
? Pourquoi deux valeurs si différentes ?
= La barrette fermée mesure aussi tout ce qui est relié à la terre, et un sol d’hiver est plus humide
- L’un des deux a triché
- Les ohms changent avec l’altitude
- L’autre était en triphasé
! Fermée, on ajoute les tuyaux, les fers à béton, parfois le neutre du voisin.
? Quelle valeur compte ?
= La prise de terre seule, dans le cas le plus défavorable
- La plus petite
- La plus récente
- La moyenne : 199 Ω
! Le jour du défaut, on ne choisit pas la saison.
? Que réponds-tu au propriétaire ?
= Tu expliques l’écart, tu proposes de refaire la mesure devant lui, et tu maintiens tant que ce n’est pas fait
- Tu changes ton rapport
- Tu refuses de parler
- Tu dénonces l’autre
! Une conclusion se défend avec la méthode, pas avec le ton.
§ Un bon rapport dit comment on a mesuré. C’est ce qui départage deux chiffres.
# 8 | Trois pour cent
Bureau : les écrans clignotent quand l’ascenseur démarre. Tu as un enregistreur sur le tableau.
* Tension moyenne : 229 V
* Creux au démarrage de l’ascenseur : 204 V pendant 0,4 s
* Au tableau général : 226 V au même instant
? Où se perdent les volts ?
= Entre le tableau général et celui du bureau : 22 V sur 25
- Dans le réseau public
- Dans les écrans
- Dans l’ascenseur
! Au général, la baisse n’est que de 3 V.
? Qu’est-ce que cela dit de la liaison ?
= Elle est commune à l’ascenseur et au bureau, et trop faible pour l’appel de courant
- Elle est coupée
- Elle est trop grosse
- Elle est en aluminium
! Le bureau n’a rien demandé : il subit le courant de l’ascenseur dans le même câble.
? La meilleure correction ?
= Une alimentation séparée pour l’ascenseur depuis le général, ou un démarrage adouci
- Des onduleurs sous chaque écran
- Changer d’abonnement
- Des ampoules plus fortes
! On traite la cause une fois, plutôt que l’effet vingt fois.
§ Deux points de mesure au même instant valent mieux que cent mesures au même endroit.
# 8 | La preuve par l’absence
Un incendie a commencé dans une cuisine. L’assurance te demande si l’électricité est en cause.
* Disjoncteur du circuit : déclenché
* Différentiel : resté fermé
* Prise du frigo : fondue de l’intérieur vers l’extérieur
* Fil de la prise : perles de cuivre au bout
? Le disjoncteur déclenché prouve-t-il que l’électricité a mis le feu ?
= Non : le feu, en brûlant l’isolant, provoque lui aussi un court-circuit
- Oui, c’est la preuve
- Oui, si c’est un C16
- Non, il a été déclenché par les pompiers
! Un déclenchement peut être la conséquence.
? Qu’est-ce qui oriente vers un départ dans la prise ?
= Elle a fondu de l’intérieur vers l’extérieur
- Le différentiel resté fermé
- Le frigo est vieux
- La couleur de la suie
! Une source de chaleur interne : un mauvais contact.
? Que conclus-tu par écrit ?
= Ce que tu as constaté, ce que c’est compatible avec, et ce que tu ne peux pas affirmer
- « L’électricité est coupable »
- « Je ne sais pas »
- « Le frigo est coupable »
! Un expert sépare les faits, l’interprétation, et les limites.
§ Constater n’est pas conclure. On écrit d’abord ce qu’on voit, ensuite ce qu’on en pense.
`
);
