/** Dictionnaire : les appareils de mesure, puis le réseau et l'arrivée du courant. */
dico(
  'mes',
  `
@Multimètre
= L'appareil à tout faire : tension, courant, résistance, continuité, parfois température et condensateurs.
? On choisit la grandeur, puis le calibre, puis les bornes : COM pour le noir, VΩ pour le rouge. La borne 10 A ne sert qu'aux courants.
* Sur le secteur : position V~, calibre 600 V ou automatique
* Appareil et cordons : catégorie CAT III 600 V au moins dans un tableau
! Le cordon resté sur la borne 10 A, puis posé entre phase et neutre : c'est un court-circuit dans ta main.
! Il ne remplace jamais le VAT pour dire qu'un circuit est hors tension : sa pile, son fusible ou son réglage peuvent mentir.
~ VAT : un appareil fait pour une seule chose, prouver l'absence de tension.
> VAT, Continuité, Calibre de mesure, Catégorie de mesure
: ap:multi an:mesurer to:t-mm
@Voltmètre
= Ce qui mesure une tension. Il se branche en parallèle, une pointe sur chaque point.
+ Sa résistance interne est énorme, il ne prend presque aucun courant. C'est pour cela qu'il voit aussi les tensions fantômes.
> Tension, Multimètre, Tension fantôme
: an:mesurer
@Ampèremètre
= Ce qui mesure un courant. Il se branche en série : tout le courant le traverse.
? Il faut donc ouvrir le circuit, hors tension, et l'insérer dedans. La pince évite tout cela.
! Branché en parallèle, il fait un court-circuit franc.
> Pince ampèremétrique, Intensité
: an:ampere
@Ohmmètre
= Ce qui mesure une résistance. Il envoie lui-même un petit courant : le circuit doit être hors tension.
+ Il contrôle une résistance de chauffe-eau, une bobine, un fil. Sur un isolant, il faut un mégohmmètre.
> Résistance, Continuité, Mégohmmètre
@Pince ampèremétrique|pince ampèremètre,°pince
= Un ampèremètre qui se referme autour du fil, sans rien couper ni débrancher.
? Le courant crée un champ magnétique autour du fil. La mâchoire le capte et l'appareil en déduit les ampères.
* Autour d'une seule phase : le courant du circuit
* Autour de phase et neutre ensemble : 0, ou la fuite à la terre
! Pincer un câble entier donne presque zéro : les courants aller et retour s'annulent. Ce n'est pas une panne.
~ Pince de fuite : même geste, mais capable de lire des milliampères.
> Pince de fuite, Intensité
: ap:pince an:ampere tp:mes2
@Pince de fuite|pince à courant de fuite
= Une pince très sensible, qui mesure les milliampères partis à la terre.
? On entoure phase et neutre ensemble. Si tout revient, elle lit zéro. Ce qu'elle affiche a pris un autre chemin.
+ Le meilleur outil contre un différentiel qui saute « sans raison » : on mesure circuit par circuit, sans rien couper.
* Un ordinateur ou une box : souvent 0,5 à 1,5 mA chacun, c'est normal
* Total conseillé sous un 30 mA : moins de 10 mA
! Une pince ordinaire n'est pas assez fine : elle affichera 0,00 A.
> Fuites cumulées, Différentiel, Courant de fuite
: ap:fuite fi:f_cumul
@VAT|vérificateur d'absence de tension
= Le vérificateur d'absence de tension : le seul appareil admis pour prouver qu'un circuit est mort.
? Trois temps : on le teste sur une source connue, on vérifie entre tous les conducteurs et la terre, on le reteste.
* En monophasé : phase-neutre, phase-terre, neutre-terre
* En triphasé : phases entre elles, puis chaque phase au neutre et à la terre
! Un VAT muet ne prouve rien si on ne l'a pas vu répondre juste avant et juste après.
! Tester phase-neutre seulement : avec un neutre coupé, il reste muet alors que la phase est là.
~ Tournevis testeur : interdit pour cet usage, il se trompe dans les deux sens.
> Consignation, Tournevis testeur, Tension fantôme
: ap:vat an:vat fi:f_bleucoupe
@Tournevis testeur|testeur de tension sans contact,°stylo détecteur
= Le petit tournevis à voyant, ou le stylo qui bipe près d'un fil.
? Il réagit au champ électrique, ou à un courant infime qui passe par ton corps. Il peut s'allumer sur un fil mort, ou rester éteint sur un fil vivant.
! Il ne prouve jamais l'absence de tension. Beaucoup d'accidents commencent là.
~ VAT : lui seul suit une norme de sécurité et se vérifie avant et après.
> VAT
@Mégohmmètre|contrôleur d'isolement
= L'appareil qui mesure l'isolement. Il envoie 500 V continus et lit la résistance de l'isolant, en mégohms.
? Un multimètre travaille avec quelques volts : il ne voit pas un isolant qui claque seulement sous haute tension.
* Circuit 230/400 V : essai sous 500 V continus, au moins 0,5 MΩ
* Installation neuve et sèche : souvent plus de 100 MΩ
! Hors tension, tout ce qui est électronique débranché, parafoudre isolé : 500 V les détruisent ou faussent la mesure.
> Résistance d'isolement, Isolement, Défaut d'isolement
: ap:isol an:isolement
@Telluromètre|mesureur de terre
= L'appareil qui mesure la résistance de la prise de terre, avec deux piquets plantés dans le jardin.
? On ouvre d'abord la barrette de terre, pour ne mesurer que la prise de terre et pas tout ce qui y est relié.
* Logement : 100 Ω au plus avec un disjoncteur de branchement de 500 mA
! Barrette ouverte, l'installation n'est plus reliée à la terre : on coupe le général avant, et on referme aussitôt après.
> Prise de terre, Barrette de terre, Impédance de boucle
: ap:terre an:terre tp:mes5
@Impédance de boucle|boucle de défaut,mesure de boucle
= Tout ce que le courant de défaut rencontre : la phase, le défaut, le fil de terre, la terre, puis le retour jusqu'au transformateur.
? L'appareil se branche sur une prise et la mesure en une seconde, sous tension, sans piquet.
+ En TT, elle donne une valeur un peu plus haute que la seule prise de terre : si elle est bonne, la terre l'est aussi.
> Prise de terre, Régime TT, Telluromètre
: ap:boucle an:defauttt
@Continuité|test de continuité,essai de continuité
= La preuve qu'un fil n'est pas coupé et que ses connexions tiennent. L'appareil bipe.
? Hors tension, une pointe à chaque bout. Presque zéro ohm : le fil est entier.
+ Le premier essai avant la mise sous tension : chaque fil de terre, jusqu'à la dernière prise.
* Conducteur de protection : 2 Ω au plus entre la barrette et chaque prise, en pratique souvent moins de 1 Ω
! Le bip se déclenche en dessous de quelques dizaines d'ohms : il ne dit pas si le contact est bon. On lit aussi la valeur.
~ Isolement : on cherche l'inverse, que deux fils ne se touchent pas.
> Isolement, Conducteur de protection, OL
: an:continuite ap:conti
@Isolement|mesure d'isolement,essai d'isolement
= L'état de l'isolant entre les fils et la terre. Plus la valeur est haute, mieux c'est.
? Avant la première mise sous tension, on relie phase et neutre ensemble et on mesure par rapport à la terre, sous 500 V continus.
* Minimum : 0,5 MΩ
* Une valeur de 2 MΩ dans une maison neuve doit intriguer : on cherche l'humidité ou un fil pincé
> Mégohmmètre, Résistance d'isolement, Défaut d'isolement
: an:isolement ap:isol tp:mes3
@Résistance d'isolement
= Les ohms que l'isolant oppose à la fuite. Elle se compte en millions (MΩ).
? Toutes les fuites s'ajoutent : dix circuits à 10 MΩ mesurés ensemble donnent 1 MΩ. Si la valeur globale est mauvaise, on mesure circuit par circuit.
* Au moins 0,5 MΩ sous 500 V
* À 230 V, une fuite de 30 mA correspond à 7,7 kΩ
> Isolement, Mégohmmètre, Courant de fuite
: tp:mes3
@OL|°Over Limit,°1.
= « Over Limit » : la valeur dépasse ce que l'appareil sait lire.
+ En ohmmètre, elle veut dire circuit ouvert : fil coupé, interrupteur ouvert, résistance grillée. En voltmètre, il faut un calibre plus grand.
! OL n'est pas zéro. Zéro, c'est le contact ; OL, c'est la coupure.
> Continuité, Ohmmètre
@Calibre de mesure
= La plus grande valeur que l'appareil peut lire dans la position choisie.
? On commence par le plus grand, puis on descend pour gagner en précision.
~ Calibre : sur un disjoncteur, c'est le courant qu'il laisse passer sans limite de temps.
> Multimètre
: tp:mes1
@Catégorie de mesure|CAT III,CAT IV,CAT II,catégorie CAT
= L'endroit où l'appareil peut servir sans danger, face aux surtensions.
* CAT II : appareils branchés sur une prise
* CAT III : tableau, circuits fixes du bâtiment
* CAT IV : arrivée, compteur, disjoncteur de branchement
! Les cordons ont aussi une catégorie. Un bon multimètre avec de mauvais cordons ne protège plus.
> Multimètre, Surtension
@Ordre des phases|sens des phases,indicateur d'ordre des phases,rotation des phases
= L'ordre dans lequel les trois phases passent par leur sommet. Il décide du sens de rotation des moteurs.
? Un petit appareil à disque ou à voyants le donne avant de brancher.
+ À contrôler après chaque intervention sur l'arrivée triphasée : une pompe ou un compresseur à l'envers s'abîme vite.
> Inversion de sens, Triphasé
: ap:phases fi:f_envers
@Caméra thermique|thermographie,caméra infrarouge
= Une caméra qui montre la température des surfaces.
? Une borne desserrée se voit avant de brûler, tableau en service et chargé.
! Un métal brillant ment : il reflète la chaleur d'autre chose. On vise l'isolant juste à côté.
> Serrage, Effet Joule, Maintenance préventive
: ap:therm tp:mes4
@Oscilloscope
= L'appareil qui dessine la forme d'un signal dans le temps.
+ Il montre ce qu'un multimètre cache : une vague déformée, une impulsion, le signal d'une borne de recharge ou d'un bus.
> Valeur crête, Harmoniques
@Contrôleur d'installation|contrôleur multifonction
= Un seul appareil pour tous les essais d'une installation : continuité, isolement, terre, boucle, différentiels.
? On suit toujours le même ordre : d'abord hors tension (continuité, isolement), puis sous tension (terre, différentiels, tensions).
> Isolement, Continuité, Impédance de boucle, PV d'essais
: ap:conti ap:isol ap:diff an:essais
@Tension fantôme
= Une tension affichée par le multimètre sur un fil qui n'est relié à rien.
? Deux fils côte à côte forment un petit condensateur. Le voltmètre prend si peu de courant qu'il voit ce couplage : 30, 60, parfois 110 V.
+ On la démasque avec un appareil basse impédance (LoZ) ou une petite charge : elle s'effondre.
! On ne décide jamais « c'est un fantôme » sans l'avoir prouvé. On consigne comme si le fil était vivant.
> VAT, Voltmètre, Induction
: tp:secu2 fi:f_faux230
`
);
dico(
  'res',
  `
@Alternateur
= La machine qui transforme un mouvement en électricité alternative.
? Un aimant tourne devant des bobines. Chaque passage pousse le courant dans un sens, puis dans l'autre. Trois bobines décalées donnent le triphasé.
+ Il est entraîné par la vapeur (nucléaire, gaz), l'eau ou le vent.
> Induction, Courant alternatif, Triphasé
: an:centrale
@Transformateur|°transfo
= Un appareil sans pièce mobile qui change la valeur d'une tension alternative.
? Deux bobines sur le même noyau de fer. La première crée un champ qui varie, la seconde le capte. La tension suit le nombre de tours : U2 ÷ U1 = N2 ÷ N1.
? Si la tension baisse, le courant monte dans la même proportion : la puissance, elle, ne change presque pas.
* Poste de quartier : 20 000 V vers 400 V
* Sonnette : 230 V vers 8 ou 12 V
* Commande d'armoire : 400 V vers 24 V
! Il ne marche pas en courant continu : sans variation, rien ne passe d'une bobine à l'autre.
> Induction, Poste HTA/BT, TBTS
: an:transfo
@HTA|haute tension A
= La haute tension « moyenne » : de 1 000 à 50 000 V. En ville et à la campagne, surtout 20 000 V.
! Une habilitation basse tension ne permet pas d'y toucher. On peut être tué sans contact, par amorçage dans l'air.
> HTB, Basse tension, Poste HTA/BT
: an:domaines
@HTB|haute tension B
= Au-dessus de 50 000 V : les grandes lignes de transport, 63 000 à 400 000 V.
? Plus la tension est haute, plus le courant est faible pour la même puissance, et moins on perd en chaleur.
> HTA, RTE, Transformateur
: an:chemin an:domaines
@Basse tension|BT
= De 50 à 1 000 V en alternatif (120 à 1 500 V en continu). C'est le domaine des bâtiments.
* Logement : 230 V
* Triphasé : 400 V
> TBT, HTA
: an:domaines
@TBT|très basse tension
= Jusqu'à 50 V en alternatif et 120 V en continu.
? À ces valeurs, dans un endroit sec, le courant dans le corps reste faible.
* Dans un volume de salle de bains : 12 V alternatif au plus
! « Basse » ne veut pas dire sans danger : une batterie de 12 V en court-circuit brûle gravement.
~ TBTS : la même tension, mais avec une vraie séparation de sécurité.
> TBTS, Basse tension
: tp:secu1
@TBTS|très basse tension de sécurité
= Une très basse tension fournie par un transformateur de sécurité, séparée de tout le reste et sans liaison à la terre.
? Deux isolations séparent le 12 V du 230 V. Même en panne, le 230 ne peut pas passer du bon côté.
+ Seule solution au plus près de l'eau : spot de douche, projecteur de piscine.
* Volume 0 de la salle de bains et bassin de piscine : 12 V alternatif au plus
! Le transformateur se place hors des volumes, jamais dans la douche.
> TBT, Volumes, Transformateur
: fi:c_piscine tp:secu1
@Poste HTA/BT|poste de transformation,transformateur de quartier
= Le local ou la cabine où 20 000 V deviennent 230/400 V.
? Le neutre y est relié à la terre. C'est par là que revient le courant de défaut d'une maison.
> Transformateur, Régime TT, Neutre
: an:chemin
@Enedis|gestionnaire de réseau,GRD
= Le gestionnaire du réseau de distribution sur la plus grande partie du territoire : lignes, compteurs, dépannage, raccordements.
? Il ne vend pas l'électricité : ça, c'est le fournisseur choisi par le client.
+ Tout ce qui est avant les bornes de sortie du disjoncteur de branchement est à lui.
! Déplomber le compteur ou le disjoncteur de branchement est interdit à l'électricien.
~ RTE : il gère les très hautes tensions, pas les branchements.
> Linky, AGCP, Point de livraison
: fi:f_enedis
@RTE
= Le gestionnaire du réseau de transport, en haute et très haute tension.
+ Il garde l'équilibre, à chaque seconde, entre ce qui est produit et ce qui est consommé. La fréquence de 50 Hz en est le témoin.
> HTB, Enedis, Fréquence
@Linky|compteur communicant
= Le compteur d'électricité communicant. Il compte l'énergie, connaît l'abonnement et coupe si on le dépasse.
? Il remplace l'ancien réglage du disjoncteur : c'est lui qui limite la puissance. Un appui sur + après avoir débranché quelque chose remet le courant.
* Son contact pilote le chauffe-eau en heures creuses
* Sa prise d'information client donne la puissance en direct à un délesteur ou à une borne
! « Tout est noir, aucun levier n'est tombé » : on lit d'abord son écran.
> Puissance souscrite, Dépassement de puissance, Heures creuses, TIC
: fi:f_linky an:abonnement
@TIC|télé-information client,téléinformation
= La sortie de données du compteur : deux petites bornes qui disent, en direct, la consommation et le tarif en cours.
+ On y raccorde un délesteur, une borne de recharge ou un gestionnaire d'énergie, avec un simple câble à deux fils.
~ Contact heures creuses : lui n'envoie pas de données, il s'ouvre et se ferme.
> Linky, Délesteur, Pilotage de la recharge
@AGCP|disjoncteur de branchement,appareil général de commande et de protection
= L'appareil de tête de l'installation : le gros disjoncteur entre le compteur et le tableau.
? Trois rôles : couper tout d'un geste, protéger la ligne d'arrivée, et couper si une grosse fuite part à la terre.
* Sensibilité : 500 mA, donc une protection contre l'incendie, pas pour les personnes
* Réglages courants : 15, 30, 45, 60 A en monophasé
! Ses bornes d'arrivée restent sous tension même levier baissé.
! Son 500 mA ne remplace pas les 30 mA du tableau : 100 mA tuent, et il ne les voit pas.
~ Interrupteur différentiel : 30 mA, dans le tableau, pour les personnes.
> Linky, Interrupteur différentiel, Point de livraison
: an:agcp
@Point de livraison|bornes de sortie de l'AGCP
= La frontière entre le réseau public et l'installation privée : les bornes de sortie du disjoncteur de branchement.
+ Après elle, la norme NF C 15-100 s'applique, et c'est le travail de l'électricien.
> AGCP, Enedis, NF C 15-100
@Puissance souscrite|abonnement électrique,°abonnement
= La puissance maximale prévue au contrat, en kVA.
? On additionne ce qui peut vraiment marcher en même temps, pas tout ce qui existe dans la maison.
* 3 kVA : 15 A
* 6 kVA : 30 A
* 9 kVA : 45 A
* 12 kVA : 60 A en monophasé
! Changer l'abonnement ne change pas l'installation : il faut vérifier que l'arrivée et les différentiels suivent.
> Linky, Délesteur, Coefficient de simultanéité
: an:abonnement tp:ins5
@Dépassement de puissance|disjonction du compteur
= Le compteur coupe parce que la maison demande plus que l'abonnement.
? Aucun levier n'est tombé dans le tableau. L'écran l'écrit en toutes lettres.
+ Trois solutions : décaler un appareil, poser un délesteur, augmenter l'abonnement.
> Linky, Délesteur, Puissance souscrite
: fi:f_linky fi:f_plaqueneuve
@Coefficient de simultanéité|°foisonnement
= La part des appareils qui marchent vraiment en même temps.
? Une cuisine peut avoir 12 kW d'appareils sans jamais en utiliser plus de 6. On multiplie le total par ce coefficient pour choisir l'abonnement ou le câble d'arrivée.
! Il ne s'applique pas à un circuit isolé : le fil d'un four doit porter tout le four.
> Puissance souscrite
@Heures creuses|heures pleines
= Huit heures par jour où le kilowattheure coûte moins cher, si le contrat le prévoit.
? Le compteur ferme un petit contact au début de la plage. Il colle le contacteur du chauffe-eau.
> Contacteur jour-nuit, Linky, Chauffe-eau
: an:journuit
@Schéma de liaison à la terre|régime de neutre,régimes de neutre,SLT
= La façon dont le neutre du transformateur et les masses des appareils sont reliés à la terre.
? La première lettre parle du neutre : T relié à la terre, I isolé. La seconde parle des masses : T à la terre, N au neutre.
* TT : les logements
* TN : beaucoup d'usines et de bureaux
* IT : hôpitaux, industries qui ne peuvent pas s'arrêter
> Régime TT, Régime TN, Régime IT
: an:regimes
@Régime TT|schéma TT,°TT
= Neutre du transformateur à la terre, masses de la maison à une autre terre. C'est le régime des logements.
? En cas de défaut, le courant traverse deux prises de terre : il reste trop faible pour un disjoncteur. Le différentiel est donc obligatoire.
* Avec 80 Ω au total : 230 ÷ 80 = 2,9 A seulement
> Différentiel, Prise de terre, Schéma de liaison à la terre
: an:regimes an:defauttt
@Régime TN|schéma TN,TN-C,TN-S
= Les masses sont reliées au neutre par un fil. Un défaut d'isolement devient un court-circuit, et le disjoncteur coupe.
? En TN-C, neutre et protection ne font qu'un (le PEN). En TN-S, ils sont séparés.
* TN-C interdit sous 10 mm² en cuivre
! Un PEN coupé met toutes les carcasses à 230 V. On ne le coupe jamais, et on n'y met aucun différentiel.
> PEN, Schéma de liaison à la terre
: an:regimes
@Régime IT|schéma IT
= Neutre isolé de la terre. Le premier défaut est signalé, mais rien ne coupe.
? Le courant n'a pas de chemin de retour. Un contrôleur permanent sonne. On répare avant qu'un second défaut n'arrive, qui serait un court-circuit.
+ Salle d'opération, processus industriel qu'on ne peut pas arrêter.
> CPI, Schéma de liaison à la terre
: an:regimes
@PEN
= Le fil unique qui sert à la fois de neutre et de protection, en régime TN-C.
* Repérage : vert-jaune, avec du bleu aux extrémités
* Au moins 10 mm² en cuivre
! Ne jamais le couper, ni le faire passer dans un différentiel.
> Régime TN, Neutre, Conducteur de protection
@CPI|contrôleur permanent d'isolement
= L'appareil qui surveille en continu l'isolement d'une installation en régime IT, et qui alerte au premier défaut.
> Régime IT, Isolement
@Consuel|attestation de conformité
= L'organisme qui vise l'attestation de conformité. Sans elle, une installation neuve ou refaite n'est pas mise sous tension.
? L'électricien remplit l'attestation et s'engage. Le Consuel peut venir contrôler : liaisons à la terre, différentiels, circuits, volumes.
+ Neuf, rénovation totale avec coupure par le distributeur, production solaire.
* Attestation jaune : logement
! C'est l'installateur qui est responsable de la conformité, pas le Consuel.
> NF C 15-100, Mise en service, Enedis
: fi:c_final
`
);
