/** Cas d'école : plans et calculs, chauffage et confort, courants faibles (format : 70k_cas_ecole.js). */
ceCas(
  'pla',
  `
# 1 | La guirlande de l’atelier
Un collègue met deux projecteurs de 230 V, 100 W chacun, l’un derrière l’autre sur le même fil. Ils éclairent à peine.
? Quelle tension reçoit chacun ?
= 115 V
- 230 V
- 460 V
- 0 V
! En série, la tension se partage entre deux appareils identiques.
?# Si leur résistance ne changeait pas (529 Ω chacun), quel courant, en ampères ? | 0,217 | A | 0.03
! 230 ÷ (529 + 529) = 0,217 A, la moitié du courant normal.
? Il veut 100 W chacun. Il doit…
= Les brancher côte à côte, entre les deux fils
- Doubler le disjoncteur
- Ajouter un troisième projecteur
- Inverser les fils
! En parallèle, chacun retrouve ses 230 V.
§ Deux récepteurs en série se partagent la tension : jamais pour des prises ou des lampes de 230 V.
# 2 | Le bouton qui ne dit pas tout
Sur un schéma développé, tu vois : S1 (NC), puis S2 (NO), puis la bobine KM1. En parallèle de S2 : un contact KM1 13-14.
? À quoi sert S1 ?
= À arrêter : il est fermé au repos et s’ouvre quand on appuie
- À démarrer
- À signaler un défaut
- À inverser le sens
! NC, bornes 1-2 : il coupe la branche.
? Un fil se casse sur S1. Que fait la machine ?
= Elle s’arrête, et ne peut pas repartir
- Elle démarre toute seule
- Elle continue sans pouvoir s’arrêter
- Rien ne change
! C’est tout l’intérêt d’un arrêt NC : une panne met la machine en sécurité.
? Le contact 13-14 est déconnecté. Symptôme ?
= Le moteur tourne tant qu’on tient S2, et s’arrête dès qu’on lâche
- Le moteur ne démarre jamais
- Le moteur ne s’arrête plus
- Le disjoncteur saute
! C’est lui qui maintient la bobine.
§ Un schéma développé se lit comme une phrase : « si l’arrêt n’est pas appuyé et que la marche l’est, ou que je suis déjà collé ».
# 3 | Combien de fils dans la descente ?
Un double interrupteur commande deux lampes. Dans la même boîte, une prise permanente, sur un autre circuit.
? Pour les deux lampes, quels fils descendent à l’interrupteur ?
= Une phase et deux retours
- Deux phases et deux neutres
- Une phase, un neutre et un retour
- Deux phases et un retour
! Une seule phase se partage entre les deux touches.
?# Et avec la prise dans la même gaine, combien de fils au total ? | 6 | fils | 0
! 3 pour l’éclairage, plus phase, neutre et terre de la prise.
? Est-ce une bonne idée de tout mettre dans la même gaine ?
= C’est possible si les isolants sont prévus pour, mais deux gaines sont plus claires et plus sûres
- C’est toujours interdit
- C’est obligatoire
- Oui, et avec un seul neutre pour tout
! Deux circuits dans une gaine : celui qui coupe l’éclairage croit la boîte morte, et la prise ne l’est pas.
§ Compter les fils, c’est raconter le trajet de chaque courant, un par un.
# 4 | Le bilan du food-truck
Un food-truck : plancha 3 500 W, frigo 200 W, éclairage 60 W, hotte 150 W, caisse 40 W. Il se branche sur une borne de camping.
* Borne : 16 A, 230 V
?# Puissance maximale disponible, en watts ? | 3680 | W | 0.01
! 16 × 230 = 3 680 W.
?# Total des appareils, en watts ? | 3950 | W | 0
! 3 500 + 200 + 60 + 150 + 40.
? La plancha a un thermostat : elle chauffe environ 60 % du temps. Est-ce que ça passe ?
= Pas sûr : quand elle chauffe, on dépasse, et le thermique finira par couper
- Oui, en moyenne on est à 2 550 W
- Oui, toujours
- Non, jamais
! La moyenne plaît à la facture, pas au disjoncteur : au début, elle chauffe sans arrêt.
§ Un bilan se fait dans le pire moment réaliste, pas en moyenne.
# 5 | L’échelle du plan
Sur un plan à 1/50, tu mesures 14,6 cm entre le tableau et la salle de bains. Le câble monte de 2,3 m puis redescend de 1,4 m.
?# Distance à plat, en mètres ? | 7,3 | m | 0.01
! 14,6 × 50 = 730 cm.
?# Longueur de câble avec 10 % de marge, en mètres ? | 12,1 | m | 0.02
! (7,3 + 2,3 + 1,4) × 1,1 = 12,1 m.
? Ton apprenti a oublié les montées et les descentes. Sur 20 circuits, l’erreur est d’environ…
= 75 m de câble
- 4 m
- 20 m
- 200 m
! 3,7 m × 20 = 74 m. Presque une couronne entière.
§ Un plan est plat, une maison ne l’est pas.
# 6 | Le disjoncteur de l’architecte
Le dossier demande : « éclairage du hall, 24 luminaires de 40 W, C10, 1,5 mm² ». Au démarrage, le C10 tombe.
* Courant normal : 4,2 A
* Appel de courant de chaque driver : 18 A pendant 0,2 ms
? Pourquoi tombe-t-il ?
= Les 24 appels s’ajoutent et dépassent le seuil magnétique, un instant
- 24 luminaires, c’est trop pour du 1,5 mm²
- Le hall est trop humide
- La tension est trop haute
! 24 × 18 = 432 A en théorie. Le câble en limite une partie, mais un C10 réagit entre 50 et 100 A.
? Que propose la notice d’un driver ?
= Le nombre maximal de luminaires par type de disjoncteur
- La couleur du câble
- Le nombre d’heures de garantie
- Rien d’utile
! C’est cette limite qui compte, pas le courant normal.
? Une bonne solution ?
= Deux circuits, ou un relais qui ferme au passage à zéro de la tension
- Un C32
- Des luminaires plus puissants
- Un différentiel de plus
! Fermer au bon moment supprime presque l’appel. Et deux circuits évitent le noir complet.
§ Avec l’électronique, on dimensionne aussi pour la première milliseconde.
# 6 | Le schéma qui ment
Le schéma du tableau dit : « Q7, chaudière ». En baissant Q7, la chaudière s’arrête. En baissant Q9 aussi.
? Que peux-tu en déduire ?
= La chaudière dépend des deux : l’un l’alimente, l’autre sa régulation ou son thermostat
- Le schéma est faux pour Q7
- Q9 est en panne
- Il y a deux chaudières
! Deux circuits qui se croisent dans un même appareil.
? Quel est le danger pour le dépanneur ?
= Couper Q7 et croire la chaudière hors tension, alors que Q9 y amène du 230 V
- Aucun
- Se tromper de facture
- Couper l’eau chaude
! C’est l’accident classique des appareils à deux alimentations.
? Que fais-tu du schéma ?
= Tu le corriges, et tu colles un avertissement sur l’appareil : deux sources
- Tu le jettes
- Tu l’apprends par cœur
- Tu mets Q9 à la place de Q7
! L’idéal est de tout ramener sur un seul circuit.
§ Un schéma se vérifie, se corrige et se date. Un schéma faux est pire que pas de schéma.
# 6 | La section qui change tout
Pompe d’irrigation, 230 V monophasé, 2,2 kW utiles, rendement 0,78, cos φ 0,85, à 120 m.
?# Courant absorbé, en ampères ? | 14,4 | A | 0.03
! 2 200 ÷ (0,78 × 0,85 × 230) = 14,4 A.
?# Section minimale pour 5 % de chute (11,5 V), en mm² ? (0,0225 ; cos φ compté dans ΔU) | 5,7 | mm² | 0.06
! S = 2 × 0,0225 × 120 × 14,4 × 0,85 ÷ 11,5 = 5,75 mm².
? Tu choisis ?
= 10 mm² : au démarrage, la pompe tire 5 fois plus et la tension s’effondrerait
- 6 mm² : 5,75 c’est pile
- 4 mm²
- 2,5 mm²
! En 6 mm², on perdrait 11 V en marche et plus de 50 V au démarrage : elle risque de ne pas partir.
§ Un moteur se dimensionne deux fois : en marche, et au démarrage.
# 7 | Le tri des courbes
Départ moteur 4 kW, 400 V, démarrage direct.
* Courant nominal : 8,5 A
* Courant de démarrage : 7 fois le nominal
?# Courant de démarrage, en ampères ? | 59,5 | A | 0.02
! 8,5 × 7 = 59,5 A.
? Un C10 (seuil entre 50 et 100 A) convient-il ?
= Non : il peut couper dès 50 A
- Oui, 59,5 est sous 100
- Oui, 8,5 est sous 10
- Non, il faut un C4
! La norme garantit qu’il ne coupe pas sous 50, et qu’il coupe au-dessus de 100. Entre les deux, c’est la loterie.
? Mieux ?
= Un disjoncteur-moteur réglé à 8,5 A, dont le magnétique est vers 13 fois
- Un B10
- Un fusible gG de 6 A
- Un différentiel 30 mA
! Il laisse passer le démarrage et protège vraiment le moteur en surcharge.
§ Entre « ne coupe pas » et « coupe », il y a une zone où on ne choisit pas. On s’en éloigne.
# 7 | Éclairer une classe
Salle de 56 m², il faut 500 lux. Luminaires de 4 000 lm, 32 W.
* Facteur d’utilisation : 0,6
* Facteur de maintenance : 0,8
?# Combien de luminaires au minimum ? | 15 | luminaires | 0
! 500 × 56 ÷ (4 000 × 0,6 × 0,8) = 14,6, donc 15.
? Pourquoi un facteur de maintenance ?
= Les lampes faiblissent et se salissent : on prévoit pour la fin, pas pour le premier jour
- Pour payer le nettoyage
- Pour la garantie
- Pour les remplacer plus vite
! Le jour de la livraison, on aura donc plus de 500 lux. C’est voulu.
? Le client préfère 16 luminaires. Pourquoi est-ce une bonne idée ?
= Quatre rangées de quatre : un éclairage régulier et deux allumages, côté fenêtre et côté mur
- 16 est un chiffre rond
- Ça consomme moins
- C’est la norme
! On coupe la rangée près des fenêtres quand le soleil suffit.
§ Un calcul d’éclairage donne un minimum. L’implantation, elle, donne le confort.
# 7 | Le contacteur qui claque
Une bobine de contacteur bat comme une mitraillette quand on appuie sur marche.
* Tension de commande : 24 V alternatif, transformateur de 40 VA
* Bobine : 7 VA maintenue, 70 VA à l’appel
? Pourquoi ça claque ?
= Le transformateur est trop petit : la tension s’écroule à l’appel, la bobine lâche, et ça recommence
- La bobine est grillée
- Le bouton est à l’envers
- Le 24 V est trop dangereux
! Quand elle lâche, la tension remonte, elle recolle…
? Tu choisis un transformateur d’après…
= L’appel de la plus grosse bobine, plus le maintien des autres
- Le maintien seulement
- La taille de l’armoire
- La tension du réseau
! 40 VA suffisaient pour cinq bobines collées, pas pour une qui colle.
?# Quel courant à l’appel sous 24 V, en ampères ? | 2,9 | A | 0.03
! 70 ÷ 24 = 2,9 A.
§ Un relais a deux appétits : celui de coller et celui de rester collé.
# 8 | Le devis caché dans le câble
Atelier à 90 m. Machine triphasée 15 kW, cos φ 0,85, 400 V, 2 000 heures par an.
* Option A : 6 mm², admissible, chute 3,2 %
* Option B : 16 mm², 700 € plus cher
* Prix du kWh : 0,20 €
?# Courant de la machine, en ampères ? | 25,5 | A | 0.03
! 15 000 ÷ (1,732 × 400 × 0,85) = 25,5 A.
?# Pertes dans le câble A, en watts ? (3 × R × I², R = 0,0225 × 90 ÷ 6) | 658 | W | 0.04
! R = 0,3375 Ω. 3 × 0,3375 × 25,5² = 658 W, tout le temps que la machine tourne.
? Avec B, les pertes tombent à 247 W. En combien de temps les 700 € sont-ils remboursés ?
= Environ 4 ans
- 6 mois
- 20 ans
- Jamais
! 411 W × 2 000 h = 822 kWh, soit 164 € par an.
§ Le câble le moins cher à l’achat peut être le plus cher à l’usage. On montre le calcul au client.
# 8 | Le défaut au bout de la ligne
Régime TT. Prise de terre de l’atelier : 180 Ω. Différentiel de tête : 300 mA.
?# Tension de contact en cas de défaut juste au seuil du 300 mA, en volts ? | 54 | V | 0.02
! 180 × 0,3 = 54 V.
? Est-ce acceptable ?
= Non : on dépasse 50 V
- Oui, 54 est presque 50
- Oui, en atelier
- On ne peut pas savoir
! La règle : Ra × IΔn ≤ 50 V.
?# Quelle terre au maximum pour garder ce 300 mA, en ohms ? | 167 | Ω | 0.02
! 50 ÷ 0,3 = 167 Ω.
? Deux façons de corriger ?
= Améliorer la terre, ou mettre un différentiel plus sensible
- Mettre un 500 mA, ou couper la terre
- Changer le disjoncteur, ou la couleur du fil
- Baisser la tension du réseau
! Un 100 mA accepterait jusqu’à 500 Ω. Mais une terre à 180 mérite d’être reprise de toute façon.
§ Terre et différentiel forment une équipe : le produit des deux doit rester sous 50 V.
# 8 | L’erreur dans la note de calcul
Un stagiaire te donne sa note : « Bureau 60 m, 2,5 mm², 16 A, monophasé : ΔU = 0,0225 × 60 × 16 ÷ 2,5 = 8,6 V, soit 3,8 %. OK pour les prises. »
? Quelle est l’erreur ?
= Il a oublié de compter le retour : il faut multiplier par 2
- Il fallait prendre 400 V
- Il fallait diviser par √3
- La résistivité est fausse
! Le courant fait l’aller et le retour : 120 m de cuivre.
?# La vraie valeur, en volts ? | 17,3 | V | 0.02
! 2 × 0,0225 × 60 × 16 ÷ 2,5 = 17,3 V, soit 7,5 %.
? Quelle section faut-il ?
= 4 mm² donne 4,7 % : c’est la limite, 6 mm² est plus raisonnable
- 2,5 mm² suffit
- 1,5 mm²
- 25 mm²
! 10,8 V en 4 mm² ; 7,2 V en 6 mm², soit 3,1 %.
§ On relit un calcul en cherchant d’abord l’ordre de grandeur : 60 m en 2,5, ça ne peut pas être « OK » à 16 A.
`
);
ceCas(
  'con',
  `
# 1 | L’eau tiède de sept heures
Un couple avec trois enfants. Le dernier à se laver a de l’eau tiède. Le ballon marche.
* Ballon : 100 L à 60 °C
* Eau froide : 12 °C
* Douche : 40 L à 38 °C
?# Combien de litres d’eau à 60 °C pour une douche ? (40 × (38 − 12) ÷ (60 − 12)) | 21,7 | L | 0.03
! Le reste est de l’eau froide mélangée.
? Combien de douches donne ce ballon ?
= Quatre, un peu plus
- Deux
- Huit
- Dix
! 100 ÷ 21,7 = 4,6. À cinq, le dernier a tiède.
? Une solution sans changer le ballon ?
= Une relance dans la matinée ou des douches moins longues
- Un disjoncteur plus gros
- Le régler à 90 °C
- Couper la nuit
! 90 °C brûle, entartre, et la sécurité coupera. Pour cinq personnes, il faut plutôt 200 à 300 L.
§ Un ballon qui « ne chauffe plus » est parfois juste trop petit.
# 2 | Le radiateur têtu
Trois radiateurs neufs. Deux obéissent au programmateur, le troisième reste en confort.
* Fil pilote du troisième, au bornier du radiateur : 0 V en permanence
* Au programmateur : 230 V quand il demande éco
? Où est le défaut ?
= Entre les deux : le fil pilote est coupé ou mal raccordé
- Dans le programmateur
- Dans la résistance du radiateur
- Dans le disjoncteur
! L’ordre part, il n’arrive pas. Sans ordre, un radiateur reste en confort.
? Pourquoi couper aussi le circuit du programmateur avant de toucher ce fil ?
= Le fil pilote peut être à 230 V même si le disjoncteur du radiateur est baissé
- Pour économiser
- Pour remettre l’heure
- Ce n’est pas utile
! Il vient d’un autre circuit : c’est le piège du chauffage électrique.
§ Un ordre se suit comme un courant : présent au départ, absent à l’arrivée, la coupure est entre les deux.
# 3 | La VMC au bouton
Une cliente a fait poser un interrupteur sur sa VMC « pour couper le bruit la nuit ». Un an après : moisissures.
? Quel est le lien ?
= L’humidité de la nuit ne sort plus : elle se dépose sur les murs froids
- Aucun
- L’interrupteur chauffe
- La peinture est mauvaise
! Une famille produit plusieurs litres d’eau par jour rien qu’en respirant, cuisinant et se douchant.
? Ta solution pour le bruit ?
= Vérifier la fixation, les gaines et les bouches, ou un caisson plus silencieux
- La laisser coupée
- Boucher une bouche sur deux
- Mettre un disjoncteur plus petit
! Un caisson posé sur des plots, des gaines tendues : souvent, ça suffit.
§ On répare la cause du bruit, pas le droit de respirer.
# 4 | Le relais qui sert deux maîtres
Un volet monte bien, mais redescend tout seul de 20 cm, une fois sur trois.
* Moteur : neuf
* Commande : une touche dans la pièce, plus une commande générale
? Que soupçonnes-tu ?
= Deux ordres qui se croisent : la commande générale envoie « descente » pendant ou juste après
- Le moteur est trop faible
- Le volet est trop lourd
- Le différentiel
! Deux commandes câblées sans module se renvoient leurs ordres.
? Le test le plus simple ?
= Débrancher la commande générale et essayer dix fois
- Changer le moteur
- Changer le volet
- Attendre
! Une panne une fois sur trois demande plusieurs essais : un seul ne prouve rien.
? Si la panne disparaît ?
= On remplace le pontage par un vrai module de centralisation
- On supprime la touche de la pièce
- On laisse débranché sans le dire
- On met un condensateur
! Le module gère les priorités et un temps mort entre les deux sens.
§ Deux commandes sur un moteur ont besoin d’un arbitre.
# 5 | La pompe à chaleur et le grand froid
Maison de 110 m², pertes de 8 kW par −7 °C. Une pompe à chaleur est donnée pour 8 kW… à +7 °C.
* À −7 °C, elle fournit : 5,4 kW, avec un COP de 2,1
?# Combien de kW manque-t-il ce jour-là ? | 2,6 | kW | 0.02
! 8 − 5,4 = 2,6 kW : il faut un appoint.
?# Quelle puissance électrique prend-elle alors, en kW ? | 2,57 | kW | 0.03
! 5,4 ÷ 2,1 = 2,57 kW.
? Avec un appoint électrique de 3 kW, que vérifies-tu ?
= L’abonnement, et une ligne pour l’appoint
- Rien, c’est la même pompe
- La couleur du thermostat
- Le nombre de radiateurs
! 2,6 + 2,6 à 3 kW, le soir le plus froid, avec la cuisine : c’est là que ça coupe.
§ Une pompe à chaleur se choisit pour le jour le plus froid, pas pour la plaquette.
# 6 | Deux thermostats, une bagarre
Bureau : un convecteur sous la fenêtre et une climatisation réversible au plafond. La facture a doublé.
* Consigne du convecteur : 21 °C
* Consigne de la climatisation, en mode auto : 20 °C
? Que se passe-t-il ?
= L’un chauffe pendant que l’autre refroidit
- Les deux chauffent
- Aucun ne marche
- La fenêtre est ouverte
! À 21 °C, le convecteur est content, mais la climatisation veut 20 : elle souffle du froid.
? La correction immédiate ?
= Un écart entre les deux consignes, et une seule machine à la fois
- Deux thermostats de plus
- Un convecteur plus gros
- Régler tout à 25 °C
! Par exemple : chauffage jusqu’à 20, froid à partir de 25.
? Et pour de bon ?
= Une seule régulation qui commande les deux
- Un post-it
- Une minuterie sur la lumière
- Supprimer la fenêtre
! C’est exactement ce que fait une gestion technique : éviter que deux appareils se battent.
§ Deux régulations qui s’ignorent finissent par se combattre. Et c’est le client qui paie l’arbitre.
# 6 | La sécurité qui recoupe
Un chauffe-eau se met en sécurité. Tu réarmes. Une semaine après, pareil.
* Eau au robinet, juste avant : 82 °C
* Thermostat réglé : 60 °C
? Que montre cette mesure ?
= Le thermostat ne coupe plus : ses contacts sont collés, et la sécurité le sauve
- La résistance est coupée
- L’eau est calcaire, rien de plus
- La sécurité est trop sensible
! La sécurité fait son travail. Ce n’est pas elle, la panne.
? Le client propose de la court-circuiter « pour avoir la paix ». Ta réponse ?
= Jamais : sans elle, l’eau bout, la pression monte, et la cuve peut exploser
- D’accord pour une semaine
- D’accord avec un bon disjoncteur
- Oui, si le groupe de sécurité est neuf
! C’est la dernière barrière avant un accident très grave.
? Tu changes le thermostat. Que contrôles-tu en plus ?
= La résistance et l’état du doigt de gant, puis la température à la fin d’une chauffe
- La couleur de la cuve
- Le compteur
- Rien
! Une résistance entartrée chauffe mal et fait travailler le thermostat sans arrêt.
§ Quand une sécurité déclenche, on remercie d’abord, on cherche ensuite.
# 6 | Le détecteur du voisin
L’éclairage extérieur s’allume toute la nuit. Il est commandé par un détecteur à infrarouge.
* Il s’allume : surtout les nuits de vent
* Devant lui : un sapin, et la sortie d’air tiède d’une pompe à chaleur
? Qu’est-ce qui le déclenche ?
= Un mouvement de chaleur : l’air tiède que le vent déplace devant lui
- Les chats du quartier, uniquement
- Le bruit
- La lune
! Il ne voit ni le vent ni le sapin : il voit la chaleur bouger.
? Que fais-tu ?
= Le tourner, masquer une partie de la lentille, ou le déplacer
- Le mettre au maximum
- Le remplacer par un interrupteur crépusculaire
- Couper la pompe à chaleur
! Un simple cache livré avec le détecteur règle souvent l’affaire.
§ On regarde ce que voit le capteur, pas ce que voit l’œil.
# 7 | Le plancher qui n’en finit pas
Plancher chauffant électrique. Le client règle 22 °C à 18 h, trouve qu’il fait froid à 19 h, monte à 26. À minuit, il a trop chaud.
? Pourquoi ?
= La dalle met des heures à chauffer, puis des heures à refroidir
- Le thermostat est cassé
- La résistance est trop faible
- La fenêtre est mal isolée
! Des tonnes de béton : c’est une grosse batterie de chaleur.
? Monter la consigne à 26 chauffe-t-il plus vite ?
= Non : il chauffe à pleine puissance dans les deux cas, seulement plus longtemps
- Oui, deux fois plus vite
- Oui, un peu
- Non, il s’arrête
! Un thermostat est un interrupteur, pas un accélérateur.
? Le bon réglage ?
= Une consigne stable, avec une baisse légère programmée très à l’avance
- Couper le jour, tout rallumer le soir
- 26 °C en permanence
- Ouvrir la fenêtre la nuit
! Avec de l’inertie, on anticipe au lieu de réagir.
§ Chaque chauffage a son temps de réponse. On programme avec lui, pas contre lui.
# 7 | Seize boutons pour une lampe
Hôtel : un couloir avec 16 poussoirs lumineux sur un télérupteur. Il reste collé ou ronfle.
* Chaque voyant : 0,5 mA
* Bobine du télérupteur : bascule dès 4 mA, d’après sa notice
?# Quel courant passent les 16 voyants, en mA ? | 8 | mA | 0
! 16 × 0,5 = 8 mA.
? Qu’en conclus-tu ?
= Les voyants suffisent à exciter la bobine en permanence
- Il manque des poussoirs
- Le fil est trop fin
- Le télérupteur est trop puissant
! Les voyants sont en parallèle des contacts : leur courant traverse la bobine.
? La correction ?
= Un module de compensation, ou des poussoirs alimentés par un neutre
- Un télérupteur en 400 V
- Enlever la moitié des lampes
- Un disjoncteur 2 A
! La notice du télérupteur donne le courant maximal des voyants.
§ Un petit courant multiplié par seize devient un ordre.
# 7 | Le chauffage qui triche
Tu mesures dix radiateurs identiques de 1 500 W. Neuf donnent 35 Ω. Le dernier 71 Ω. Le client dit qu’il « chauffe un peu ».
?# Quelle puissance donne-t-il à 71 Ω, en watts ? | 745 | W | 0.03
! 230² ÷ 71 = 745 W : la moitié.
? Qu’y a-t-il à l’intérieur ?
= Deux résistances en parallèle, dont une est coupée
- Une résistance neuve
- Un court-circuit
- Un thermostat plus précis
! Deux fois 70 Ω en parallèle font 35. Une seule fait 70.
? Pourquoi le disjoncteur ne dit rien ?
= Il y a moins de courant que prévu, pas plus
- Il est en panne
- Il attend l’hiver
- Il est en courbe D
! Aucune protection ne signale un appareil qui travaille moins.
§ Une panne qui consomme moins passe inaperçue. On la trouve en comparant.
# 8 | Le confort qui coûte 900 €
Petit hôtel de 20 chambres, tout électrique. Le gérant veut « des thermostats connectés » pour baisser sa facture.
* Chauffage : 60 000 kWh par an
* Chambres occupées : 55 % du temps
* Fenêtres : parfois ouvertes, chauffage allumé
? La mesure la plus rentable en premier ?
= Baisser automatiquement la consigne des chambres vides et couper quand la fenêtre est ouverte
- Changer tous les radiateurs
- Poser des panneaux solaires
- Augmenter l’abonnement
! Un contact de fenêtre et l’information « chambre vendue » : peu de matériel, gros effet.
?# Si on économise 18 %, combien d’euros par an à 0,20 € le kWh ? | 2160 | € | 0.02
! 60 000 × 0,18 × 0,20 = 2 160 €.
? Le gérant veut couper complètement les chambres vides en hiver. Ton avis ?
= Non : un réduit à 15 ou 16 °C, sinon l’humidité et la remise en température coûtent le gain
- Oui, zéro chauffage, zéro dépense
- Oui, sauf le dimanche
- Non, il faut les laisser à 21
! On protège le bâtiment, et le client suivant arrive dans une chambre tiède.
§ L’économie la plus sûre : ne pas chauffer ce qui est vide, sans abandonner le bâtiment.
# 8 | La panne qui voyage
École équipée d’un bus de chauffage. Chaque matin, une salle différente est froide.
* Vannes : bonnes
* Chaudière : bonne
* Journal du système : « adresse 12 : pas de réponse », puis « adresse 7 », puis « adresse 15 »
? Une panne qui change de place désigne plutôt…
= Ce qui est commun : la ligne de bus ou son alimentation
- Trois vannes à la fois
- La météo
- Le programme de la salle 12
! Un élément en panne reste en panne au même endroit.
+ La résistance de fin de ligne a été enlevée lors de travaux.
? Quel effet ?
= Les signaux rebondissent au bout du câble et brouillent les messages, au hasard
- La tension monte à 230 V
- Les vannes se ferment
- Aucun
! Sur une ligne RS-485, on met 120 Ω à chaque bout.
? Pourquoi seulement le matin ?
= C’est l’heure où tous les appareils parlent en même temps
- La résistance est froide
- La chaudière est en vacances
- Il fait noir
! Un défaut de communication se montre quand le bus est chargé.
§ Si la panne se déplace, on cherche le chemin commun, pas les arrivées.
# 8 | Le vieux ballon et le neuf
Le client hésite entre remplacer son ballon électrique et passer au thermodynamique.
* Besoin : 2 400 kWh de chaleur par an
* Ballon classique : 450 €, pose comprise 800 €
* Thermodynamique, COP 2,8 : 3 200 € posé, dont 500 € d’aide déduits
* kWh : 0,20 €
?# Coût annuel de l’eau chaude avec le classique, en euros ? | 480 | € | 0.02
! 2 400 × 0,20.
?# Et avec le thermodynamique, en euros ? | 171 | € | 0.03
! 2 400 ÷ 2,8 × 0,20 = 171 €.
? Retour sur la différence de prix (3 200 − 800) ?
= Environ 8 ans
- 2 ans
- 15 ans
- 30 ans
! 2 400 ÷ 309 = 7,8 ans. Et il faut un local assez grand, non chauffé, où le bruit et l’air froid ne gênent pas.
§ On donne le calcul et les contraintes. La décision, c’est la sienne.
`
);
ceCas(
  'vdi',
  `
# 1 | La sonnette muette
Une sonnette filaire ne sonne plus.
* Au tableau, sortie du transformateur : 8 V alternatif
* Sur le carillon, bouton appuyé : 0 V
* Sur les deux fils du bouton, au repos : 8 V
? Que nous dit la dernière mesure ?
= Le circuit est complet jusqu’au bouton : le carillon et les fils laissent passer
- Le bouton est bon
- Le transformateur est en panne
- Le carillon est mort
! Bouton ouvert, toute la tension se retrouve à ses bornes. Si un fil ou le carillon était coupé, on lirait 0.
? Le coupable ?
= Le bouton : appuyé, il ne ferme pas
- Le carillon
- Le transformateur
- Le disjoncteur
! On le confirme en touchant ses deux fils ensemble : ça sonne. Et à 8 V, c’est sans danger.
§ Une tension aux bornes d’un contact ouvert prouve que tout le reste est bon.
# 2 | Cent mégas au lieu de mille
Une prise réseau marche, mais l’ordinateur affiche 100 Mbit/s au lieu de 1 000.
* Testeur : fils 1, 2, 3, 6 bons ; 4 absent ; 5, 7, 8 bons
? Pourquoi ça marche quand même ?
= À 100 Mbit/s, deux paires suffisent : 1-2 et 3-6
- Le fil 4 ne sert à rien
- Le wifi prend le relais
- L’ordinateur est lent
! Le gigabit a besoin des quatre paires.
? Quel est le défaut le plus probable ?
= Un fil mal enfoncé dans le connecteur ou la prise
- Une box trop vieille
- Un câble trop court
- Un virus
! On reprend le raccordement, sans détorsader plus de 13 mm.
§ « Ça marche » ne suffit pas. On teste les huit fils et on lit la vitesse.
# 3 | La télé et le micro-ondes
L’image de la télé se brouille quand le micro-ondes tourne.
* Télé : reliée en wifi à la box, dans la cuisine ouverte
? L’explication ?
= Les deux travaillent autour de 2,4 GHz : le four déborde sur le wifi
- Le four prend tout le courant
- L’antenne est mal orientée
- Le micro-ondes est en panne
! Même en bon état, il laisse échapper assez pour gêner un signal faible.
? La meilleure solution ?
= Un câble réseau jusqu’à la télé
- Une box plus chère
- Déplacer la cuisine
- Un disjoncteur dédié pour la télé
! Sinon, la bande de 5 GHz. Mais ce qui ne bouge pas se câble.
§ Le wifi se partage avec tout le monde. Un câble n’appartient qu’à son appareil.
# 4 | La fibre en équerre
La fibre d’un appartement tombe toutes les deux heures. Le technicien mesure l’arrivée.
* Puissance au palier : −17 dBm
* À la prise de l’appartement : −29 dBm
* Limite de réception de la box : −27 dBm
?# Combien de décibels perdus entre les deux ? | 12 | dB | 0
! Une bonne liaison de quelques mètres en perd moins de 1.
? 12 dB, cela veut dire qu’il reste…
= Environ un seizième de la lumière
- La moitié
- 88 %
- Rien
! 3 dB, c’est la moitié. 12 dB, c’est quatre fois la moitié : un seizième.
? Où regardes-tu ?
= Partout où la fibre plie : derrière un meuble, dans un angle, dans la prise
- Dans le tableau électrique
- Dans les réglages de la box
- Chez le voisin
! Un coude serré laisse fuir la lumière. Un connecteur sale aussi.
§ En optique, on compte les pertes. Un pli coûte plus cher que des kilomètres.
# 5 | Le bus et l’éclair
Après un orage, la moitié des boutons KNX d’une maison sont morts. L’autre moitié va bien.
* Tension du bus, moitié morte : 0 V
* Moitié vivante : 29 V
* Entre les deux : un câble passant sous le jardin
? Première action ?
= Isoler la partie morte et mesurer si elle est en court-circuit
- Remplacer tous les boutons
- Reprogrammer toute la maison
- Augmenter la tension du bus
! Un seul appareil en court-circuit peut écraser toute une branche.
? Pourquoi ce câble de jardin est-il un point faible ?
= Il relie deux endroits dont les terres ne sont pas au même potentiel pendant l’orage
- Il est trop long pour KNX
- Il est vert
- Il est enterré trop profond
! La différence passe par le bus. Il faut une protection contre les surtensions à chaque bout.
§ Les courants faibles meurent les premiers dans un orage. On protège aussi ces câbles-là.
# 6 | Le câble de trop
Bureau rénové : la prise 14 marche à 1 Gbit/s le matin, et décroche l’après-midi.
* Longueur mesurée : 104 m
* Température du plafond l’après-midi : 45 °C
? Quel est le premier problème ?
= La longueur : 90 m de câble fixe et 10 m de cordons, pas plus
- La prise est mal peinte
- Le numéro 14
- La couleur du câble
! À 104 m, on vit sur la marge.
? Pourquoi l’après-midi seulement ?
= La chaleur augmente l’affaiblissement du câble : la marge disparaît
- Les gens tapent plus vite
- Le soleil dérange le wifi
- Le switch se fatigue
! Un câble cuivre chaud perd plus de signal qu’un câble froid.
? La solution ?
= Un switch intermédiaire, un trajet plus court, ou une liaison en fibre
- Un cordon plus long
- Un connecteur doré
- Baisser l’éclairage
! On respecte la longueur : aucun connecteur ne la rattrape.
§ Une limite respectée « à peu près » casse le jour où il fait chaud.
# 6 | Cinq caméras, un switch
Cinq caméras alimentées par le câble réseau. La nuit, elles redémarrent l’une après l’autre.
* Switch PoE : budget total 60 W
* Caméra, le jour : 7 W
* Caméra, la nuit, projecteurs infrarouges : 13 W
?# Puissance totale la nuit, en watts ? | 65 | W | 0
! 5 × 13 = 65 W.
? Que fait le switch ?
= Il dépasse son budget et coupe des ports pour se protéger
- Il ralentit les images
- Il chauffe sans rien dire
- Il appelle la police
! Une caméra coupée redémarre, demande du courant, et ça recommence.
? Tu proposes ?
= Un switch de 90 W ou plus, ou une alimentation séparée pour deux caméras
- Des caméras sans vision de nuit
- Un câble plus fin
- Un onduleur solaire
! On garde une marge de 20 à 30 %.
§ Un réseau qui alimente se calcule comme un tableau : au pire moment, avec de la marge.
# 6 | Le T568 mélangé
Tu relies deux prises. Testeur : 1-3, 2-6, 3-1, 6-2, les autres droits.
? Qu’a-t-on fait ?
= Un bout en T568A, l’autre en T568B
- Un court-circuit
- Un câble coupé
- Une paire séparée
! Les paires orange et verte sont échangées : c’est un câble croisé.
? L’ordinateur se connecte pourtant. Tu laisses ?
= Non : les appareils modernes s’adaptent, mais le suivant se perdra en cherchant une panne
- Oui, tant pis
- Oui, c’est mieux
- Non, c’est dangereux pour les personnes
! Un câblage de bâtiment se fait partout pareil.
+ Sur une autre prise, tout est droit au testeur, mais le débit est très mauvais.
? Quel défaut ne se voit pas à un testeur simple ?
= Une paire séparée : les bons numéros, mais deux fils de paires différentes torsadés ensemble
- Un fil coupé
- Une inversion
- Un court-circuit
! Le testeur vérifie la continuité, pas les torsades. Il faut un certificateur, ou des yeux.
§ Bon numéro et bonne paire : il faut les deux.
# 7 | L’alarme du dimanche
Une alarme sonne chaque dimanche vers 15 h, maison vide.
* Zone : salon, détecteur infrarouge
* Exposition : baie vitrée au sud-ouest
? L’hypothèse la plus solide ?
= Le soleil chauffe vite une zone que voit le détecteur, à cette heure et en cette saison
- Un voleur ponctuel
- La batterie est vide
- La sirène est usée
! Mais pourquoi seulement le dimanche ? Il manque un morceau.
+ Tu apprends que la semaine, les volets sont fermés en partant. Le dimanche, ils restent ouverts.
? Que fais-tu ?
= Tu déplaces le détecteur hors de la vue directe de la baie
- Tu supprimes la zone
- Tu changes la centrale
- Tu conseilles de rester le dimanche
! Un détecteur ne regarde jamais une source de chaleur qui varie.
§ Quand l’explication ne colle qu’à moitié, il manque un fait. On pose encore une question.
# 7 | Le voisin dans l’interphone
Dans un immeuble, l’interphone de l’appartement 8 ouvre la porte… et celui du 9 aussi. Le 9 n’ouvre rien.
* Câblage : un bus à deux fils pour tout l’immeuble
? Pourquoi ce mélange ?
= Les postes 8 et 9 ont la même adresse, ou le 9 a perdu la sienne
- Les fils se touchent
- La gâche est trop faible
- L’appartement 9 est trop loin
! Sur un bus, tous les postes reçoivent tout. Seule l’adresse les distingue.
? Comment vérifier sans tout démonter ?
= Débrancher le poste 8 et appeler le 9
- Couper tout l’immeuble
- Changer la platine
- Demander au facteur
! Si le 9 se met à répondre au numéro 8, l’adresse est en cause.
§ Sur un bus, une panne de câblage touche tout le monde ; une panne d’adresse en touche un ou deux.
# 7 | Trop de lumière
Tu testes une liaison fibre courte entre deux bâtiments, 80 m. Beaucoup d’erreurs.
* Émetteur : prévu pour 40 km
* Puissance reçue : −2 dBm
* Récepteur : de −24 à −8 dBm
? Que se passe-t-il ?
= Le récepteur est ébloui : trop de lumière
- La fibre est trop longue
- Pas assez de lumière
- Le connecteur est vert
! −2 est au-dessus du maximum de −8.
?# De combien de décibels faut-il affaiblir au minimum ? | 6 | dB | 0
! De −2 à −8 : 6 dB. On vise plutôt 10 à 15 pour être au milieu.
? La solution ?
= Un atténuateur, ou des modules prévus pour une courte distance
- Plier la fibre exprès
- Un câble plus long d’un kilomètre
- Un laser plus puissant
! Plier la fibre marche un jour, puis plus.
§ Un récepteur a deux limites. On oublie souvent celle du haut.
# 8 | Le bureau fantôme
Vingt postes. À 9 h 10, tout le réseau s’écroule. En débranchant une prise de la salle de réunion, il revient.
* Dans cette salle : un petit switch, avec un cordon relié à deux prises murales
? Que s’est-il passé ?
= Une boucle : les messages tournent sans fin entre les deux chemins
- Un court-circuit
- Un virus
- Trop d’ordinateurs
! Un message de diffusion est recopié, revient, est recopié… en quelques secondes, tout est saturé.
? Pourquoi une boucle est-elle utile en électricité et catastrophique ici ?
= Le courant se partage entre deux chemins ; un message, lui, se copie
- Le réseau est plus fragile
- Le cuivre est différent
- Elle ne l’est jamais
! Deux chemins ne se justifient en réseau qu’avec un protocole qui en bloque un.
? Comment l’éviter ?
= Un switch géré avec protection contre les boucles, et des prises inutilisées non raccordées dans le coffret
- Interdire les réunions
- Un câble plus court
- Un parafoudre
! On brasse seulement ce qui sert.
§ Une panne qui touche tout le monde d’un coup vient souvent d’un seul cordon.
# 8 | Le chantier des trois lots
Clinique : électricité, informatique et sécurité incendie partagent les mêmes chemins de câbles.
* Câbles 230/400 V : 40 cm de large
* Câbles informatiques : posés dessus, sur 60 m
* Câbles de sécurité incendie : dans le même faisceau
? Que dois-tu refuser en premier ?
= Les câbles de sécurité mêlés aux autres : ils doivent rester disponibles pendant un feu
- La longueur
- La couleur des câbles
- Le nombre de lots
! Câbles CR1, cheminement et supports adaptés, séparés du reste.
? Et pour l’informatique, sur 60 m collée à la puissance ?
= Des parasites : il faut une séparation, une cloison ou un autre chemin
- Rien, la torsade suffit toujours
- Une surtension permanente
- Un incendie certain
! La torsade aide, mais 60 m côte à côte, avec des variateurs, c’est trop.
? Qui doit trancher avant que ce soit posé ?
= La réunion de synthèse, avec un plan commun des chemins de câbles
- Le dernier arrivé
- Le plus gros câble
- Le client, le jour de la livraison
! Un quart d’heure de plan évite une semaine de dépose.
§ Les conflits de câbles se règlent sur le papier, avant la première cheville.
# 8 | La mesure impossible
Une caméra au bout d’un parking, à 260 m du coffret. Le client refuse le wifi. « Mettez un câble plus gros. »
? Un câble réseau plus gros règle-t-il le problème ?
= Non : au-delà de 100 m, le signal cuivre n’est plus garanti, quelle que soit la section
- Oui, en 2,5 mm²
- Oui, s’il est blindé
- Oui, en doublant les câbles
! La limite vient du signal, pas du courant.
? La bonne architecture ?
= Une fibre pour les données, et une alimentation séparée calculée pour la distance
- Trois rallonges de 90 m avec des raccords
- Un répéteur dans la voiture
- Un câble de télévision
! La fibre ne craint ni la distance, ni la foudre, ni la différence de terre entre les deux bouts.
?# Caméra de 12 W en 48 V à 260 m, câble de 1,5 mm² : quelle chute, en volts ? (0,0225) | 1,95 | V | 0.04
! I = 0,25 A. ΔU = 2 × 0,0225 × 260 × 0,25 ÷ 1,5 = 1,95 V, soit 4 % : ça passe.
§ On sépare les questions : la distance pour le signal, la chute de tension pour l’énergie.
`
);
