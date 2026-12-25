/** Cas d'école : sécurité, installation, dépannage (format : 70k_cas_ecole.js). */
ceCas(
  'secu',
  `
# 1 | La rallonge dans l’herbe
Samedi, il a plu dans la nuit. Ton oncle tond avec une rallonge dont la gaine est ouverte sur deux centimètres. On voit le cuivre.
* Prise de la terrasse : protégée par un différentiel 30 mA
* Sol : herbe mouillée, il est en sandales
? Qu’est-ce que tu fais en premier ?
= Tu débranches la rallonge à la prise, puis tu lui expliques
- Tu mets du ruban adhésif sur la blessure pendant qu’il tond
- Tu tires sur le câble pour l’éloigner de l’herbe
- Rien, le différentiel le protège
! On supprime la source avant toute discussion. On ne touche pas le câble : le défaut est dessus.
? Le 30 mA aurait-il rendu la situation sans danger ?
= Non : il limite la durée du choc, il ne l’empêche pas
- Oui, il coupe avant que le courant ne passe
- Oui, à condition que la tondeuse soit neuve
- Non, il ne marche pas dehors
! Il coupe après avoir vu la fuite. On sent quand même la secousse, et on peut tomber sur la lame.
§ Le différentiel est un filet. On ne saute pas exprès dans le filet : un cordon blessé se jette.
# 2 | Coupé, mais lequel ?
Tu dois changer une prise dans la chambre. Tu baisses le disjoncteur marqué « chambre 1 ».
* VAT sur une prise vivante : il s’allume
* VAT sur la prise à changer, phase et neutre : rien
? Est-ce que tu peux démonter ?
= Non : il manque phase-terre, neutre-terre, et la vérification finale du VAT
- Oui, il n’y a plus de tension
- Oui, à condition de porter des gants
- Non, il faut couper le général
! Un neutre coupé donne aussi « rien » entre phase et neutre, alors que la phase est là. On teste toutes les paires.
+ Tu continues les mesures.
* Phase et terre : le VAT s’allume, 230 V
? Que s’est-il passé ?
= Le repérage du tableau est faux ou le neutre est coupé : cette prise est encore sous tension
- Le VAT est en panne
- C’est une tension fantôme, sans danger
- La terre est mal raccordée, on peut continuer
! Un VAT charge un peu le circuit : ce n’est pas un fantôme. Quelque chose alimente encore cette phase.
§ On ne croit ni l’étiquette, ni une mesure isolée. Toutes les paires, et le VAT vérifié avant et après.
# 3 | Le peintre et l’armoire
Un peintre doit repeindre le mur derrière une armoire électrique ouverte, en service, dans un atelier.
* Distance entre son rouleau et les jeux de barres : 25 cm
* Son habilitation : aucune
? Que dis-tu au chef de chantier ?
= On arrête : il est dans la zone de voisinage sans habilitation ni protection
- C’est bon s’il promet de faire attention
- C’est bon s’il porte des gants en caoutchouc
- Il peut continuer si l’armoire est propre
! En basse tension, la zone de voisinage va jusqu’à 30 cm des pièces nues.
? Quelle est la meilleure solution ?
= Consigner l’armoire pendant les travaux de peinture
- L’habiliter BR
- Poser un ruban rouge et blanc sur les barres
- Baisser l’éclairage pour qu’il n’approche pas
! Supprimer le danger passe toujours avant s’en protéger. Si la coupure est impossible : écran isolant, et surveillance par une personne habilitée.
§ Les principes de prévention ont un ordre : éviter le risque, puis protéger tout le monde, puis protéger chacun.
# 4 | Le collègue au sol
Dans un local technique, ton collègue est allongé, la main contre un coffret ouvert. Il ne répond pas.
? Ton tout premier geste ?
= Couper l’alimentation
- Le tirer par le bras
- Commencer le massage cardiaque
- Appeler son responsable
! Tant qu’il touche une pièce sous tension, celui qui le touche devient la deuxième victime.
+ Le courant est coupé. Il ne respire pas.
? La suite, dans le bon ordre ?
= Faire alerter le 15 ou le 112, masser, faire apporter le défibrillateur
- Le mettre sur le côté et attendre
- Lui faire boire de l’eau, puis appeler
- Le transporter dehors
! La position sur le côté est pour quelqu’un qui respire. Ici, chaque minute sans massage compte.
? Le défibrillateur arrive. Il faut…
= L’allumer et suivre ce qu’il dit
- Attendre un médecin pour s’en servir
- L’essayer d’abord sur soi
- L’utiliser seulement s’il a encore un pouls
! Tout le monde peut s’en servir. Il analyse le cœur et ne choque que si c’est utile.
§ Couper, alerter, masser, défibriller. Dans cet ordre, et sans attendre d’être sûr de soi.
# 5 | Le groupe électrogène du voisin
Panne de quartier. Un voisin branche son groupe sur une prise de sa cuisine avec un cordon à deux fiches mâles « pour alimenter toute la maison ».
? Quel est le danger le plus grave ?
= Le courant remonte au transformateur, qui le renvoie en 20 000 V sur la ligne où des agents travaillent
- Le groupe va caler
- Les ampoules vont éclairer moins fort
- Sa consommation sera comptée deux fois
! Un transformateur marche dans les deux sens. Celui qui répare la ligne la croit morte.
? Et pour lui, juste devant sa prise ?
= La deuxième fiche mâle a ses broches nues sous 230 V dès que le groupe tourne
- Aucun danger, le groupe est petit
- Il risque seulement d’abîmer la prise
- Le compteur va exploser
! C’est ce qu’on appelle un cordon suicide.
? Quelle est la bonne installation ?
= Un inverseur de source, qui rend impossible d’avoir les deux en même temps
- Baisser le disjoncteur général et faire attention
- Un différentiel de plus
- Un cordon plus gros
! Baisser le général compte sur la mémoire de quelqu’un. L’inverseur, lui, ne peut pas se tromper.
§ Deux sources, un seul chemin à la fois, garanti par la mécanique et pas par la promesse.
# 6 | Le condensateur du vieux moteur
Tu interviens sur une pompe de piscine arrêtée depuis dix minutes, disjoncteur baissé et cadenassé.
* Condensateur : 25 µF
* Tension de service : 230 V alternatif
? Le circuit est consigné. Peux-tu toucher les bornes du condensateur ?
= Non : il a pu garder jusqu’à 325 V
- Oui, il n’y a plus de source
- Oui, un condensateur ne marche qu’en alternatif
- Non, car il produit du courant
! Il se charge à la crête de la tension : 230 × √2 = 325 V. Sans résistance de décharge, il peut la garder longtemps.
?# Quelle énergie contient-il à 325 V, en joules ? (½ × C × U²) | 1,32 | J | 0.05
! ½ × 0,000025 × 325² = 1,32 J. Assez pour une secousse violente et une chute.
? Comment le décharger proprement ?
= Avec une résistance adaptée, puis on vérifie au voltmètre
- Avec un tournevis entre les deux bornes
- En le trempant dans l’eau
- En remettant le courant une seconde
! Le tournevis fait un arc, abîme le condensateur et projette du métal.
§ Une consignation traite aussi les énergies stockées : condensateurs, ressorts, pression, batteries.
# 6 | Deux cadenas sur le même disjoncteur
Vous êtes deux équipes sur la même machine. Chacune a posé son cadenas sur le sectionneur. Ton équipe a fini.
? Que retires-tu ?
= Ton cadenas, et seulement le tien
- Les deux, puisque la machine est prête
- Aucun, tu laisses les deux jusqu’au soir
- Celui de l’autre, pour rendre service
! Chaque cadenas représente quelqu’un qui a les mains dedans.
+ L’autre équipe est partie manger en laissant son cadenas. Le client s’impatiente et propose une pince coupante.
? Tu fais quoi ?
= Tu joins le responsable de cette équipe et tu attends sa confirmation sur place
- Tu coupes le cadenas après avoir crié pour vérifier
- Tu coupes le cadenas si le client signe
- Tu alimentes la machine par un autre départ
! Seul celui qui l’a posé l’enlève. S’il est injoignable, l’employeur suit une procédure écrite.
§ Un cadenas, une personne, une clé. On ne décide jamais à la place de celui qui est dessous.
# 6 | 48 V, c’est de la basse tension ?
Une baie informatique alimentée par des batteries de 48 V continu. Ton apprenti veut resserrer une borne avec une clé non isolée : « C’est de la très basse tension, on ne risque rien. »
* Courant de court-circuit des batteries : environ 3 000 A
? Que réponds-tu ?
= Le choc n’est pas le danger ici : c’est le court-circuit, l’arc et la brûlure
- Il a raison, sous 120 V continu tout est permis
- Il faut une habilitation haute tension
- Il faut d’abord mouiller la clé
! En continu, 48 V ne traverse presque pas le corps sec. Mais 3 000 A font fondre une clé et une alliance.
? Ses précautions, au minimum ?
= Outils isolés, bagues et montre enlevées, écran facial, une seule polarité découverte à la fois
- Des gants de jardin
- Un tapis en mousse sous les pieds
- Travailler plus vite
! On rend le court-circuit impossible en masquant l’autre polarité.
§ Le danger électrique a deux visages : le courant dans le corps, et l’énergie d’un court-circuit. La TBT n’enlève que le premier.
# 7 | Le différentiel qui n’a rien vu
Un électricien reçoit une décharge en touchant la phase d’une main et le neutre de l’autre. Le 30 mA n’a pas bougé.
* Tension : 230 V
* Résistance du corps, mains moites : 1 500 Ω
?# Quel courant l’a traversé, en mA ? | 153 | mA | 0.03
! 230 ÷ 1 500 = 0,153 A. Cinq fois le seuil de paralysie respiratoire.
? Pourquoi le différentiel est-il resté fermé ?
= Tout le courant parti par la phase est revenu par le neutre : aucune différence
- Il est en panne
- 153 mA, c’est trop peu pour lui
- Il ne réagit qu’à 500 mA
! Pour lui, cette personne est un appareil comme un autre.
? Qu’est-ce qui l’aurait protégé ?
= Travailler hors tension, ou des gants isolants et une seule main
- Un différentiel 10 mA
- Un disjoncteur plus petit
- Une meilleure prise de terre
! Aucune protection du tableau ne voit un contact entre deux conducteurs actifs.
§ Le différentiel ne protège que contre le courant qui part à la terre. Entre phase et neutre, tu es seul.
# 7 | L’échelle et la ligne
Pose d’une enseigne. L’échelle en aluminium fait 7 m. Une ligne de 20 000 V, fils nus, passe à 4 m du mur.
? À quelle distance minimale faut-il rester d’une ligne aérienne de moins de 50 000 V ?
= 3 mètres
- 30 centimètres
- 1 mètre
- 10 mètres
! 3 m jusqu’à 50 000 V, 5 m au-delà. Et on compte tout ce qu’on tient, y compris si ça bascule.
? L’échelle fait 7 m et la ligne est à 4 m. Conclusion ?
= Si elle tombe, elle atteint la ligne : on ne travaille pas ainsi
- C’est bon, on reste au-delà de 3 m
- C’est bon si l’échelle est propre
- Il suffit d’être deux à la tenir
! La distance se juge dans le pire des cas. Et à 20 000 V, l’arc peut partir sans contact.
? Que demandes-tu avant de commencer ?
= Au gestionnaire du réseau : mise hors tension ou protection de la ligne
- Au client : une échelle en bois
- À la mairie : un arrêté
- Rien, on travaille par temps sec
! C’est pour cela qu’on déclare les travaux à l’avance.
§ Près d’une ligne, on raisonne avec l’échelle qui tombe, pas avec l’échelle qui tient.
# 7 | L’arrêt d’urgence n’est pas une clé
Un convoyeur s’est coincé. L’opérateur a frappé l’arrêt d’urgence et te demande de passer le bras pour débloquer un carton.
? Tu passes le bras ?
= Non : l’arrêt d’urgence n’empêche personne de redémarrer
- Oui, l’arrêt d’urgence coupe tout
- Oui, si l’opérateur reste à côté du bouton
- Non, il faut attendre que le moteur refroidisse
! Il coupe la commande. Un déverrouillage, un défaut, un collègue, et ça repart.
+ Tu consignes l’électricité. Le carton est retenu par un vérin pneumatique.
? Et maintenant ?
= Tu coupes et tu purges l’air comprimé, puis tu vérifies que le vérin ne bouge plus
- Tu y vas, il n’y a plus de courant
- Tu demandes à l’opérateur de tenir le vérin
- Tu remets l’électricité pour que le vérin recule
! Un vérin garde sa pression sans électricité. On consigne toutes les énergies.
§ Séparer, condamner, purger, vérifier. Pour chaque énergie, pas seulement pour la nôtre.
# 8 | L’analyse d’un accident
Un électricien changeait un contacteur. L’armoire était consignée par son sectionneur général. Il a pris 230 V sur un fil orange.
* Puissance 400 V : consignée
* Commande de cette armoire : hors tension
* Fil orange : verrouillage venant d’une autre armoire
? D’où venait la tension ?
= D’une source extérieure, qui ne passe pas par ce sectionneur
- D’un condensateur
- D’un retour par la terre
- Du VAT mal utilisé
! Dans une armoire, l’orange signale un circuit d’interverrouillage alimenté d’ailleurs : il reste vivant quand on coupe le général.
? Quelle étape de la consignation a été ratée ?
= L’identification et la vérification d’absence de tension sur tous les fils accessibles
- La condamnation
- La pose de la pancarte
- La déconsignation
! Séparer une source ne suffit pas s’il y en a deux. Le VAT sur ce fil l’aurait dit.
? Que proposes-tu pour que ça n’arrive plus ?
= Signaler sur la porte la présence d’une autre source, et l’écrire dans la procédure
- Changer la couleur du fil en noir
- Interdire les interventions l’après-midi
- Acheter des gants plus épais
! On corrige l’organisation avant de demander plus d’attention aux gens.
§ Avant de séparer, on compte les sources : schéma, couleurs, pancartes, et le VAT pour finir.
# 8 | Combien de temps pour mourir ?
On te demande d’expliquer à des apprentis pourquoi un 30 mA doit couper vite.
* Courant dans le corps : 200 mA, main à pied
* Différentiel instantané : coupe en 30 ms
* Un battement de cœur : environ 800 ms
? Pourquoi la durée compte-t-elle autant que le courant ?
= Le cœur a un moment fragile à chaque battement : plus le choc dure, plus il a de chances de tomber dessus
- Le courant augmente de seconde en seconde
- La peau isole mieux au bout d’un moment
- Le muscle se fatigue et lâche
! Un choc plus court qu’un battement a beaucoup moins de risques de provoquer une fibrillation.
?# À 50 Hz, combien de périodes durent 30 ms ? | 1,5 | périodes | 0.02
! Une période dure 20 ms : 30 ÷ 20 = 1,5.
? Peut-on dire que 200 mA pendant 30 ms sont sans danger ?
= Non : c’est douloureux, et la chute ou la brûlure restent possibles
- Oui, le cœur ne risque rien donc la personne non plus
- Oui, si la personne est jeune
- Non, car 200 mA tuent toujours
! Beaucoup d’accidents graves sont des chutes après une petite secousse.
§ Intensité et durée vont ensemble. Le différentiel agit sur la durée, la TBTS sur l’intensité.
# 8 | Le chantier à trois entreprises
Rénovation d’une école pendant les vacances : toi, un plombier et un plaquiste. Le plaquiste a refermé un coffret que tu avais laissé ouvert et consigné, et remis le courant pour sa visseuse.
? Quelle a été la première faute d’organisation ?
= Pas de coordination écrite : personne ne savait ce que l’autre avait besoin de garder coupé
- Le plaquiste n’a pas de tournevis isolé
- Le coffret était trop bas
- Tu travailles trop lentement
! Plan de prévention, réunion de chantier : on y partage les risques que chacun crée aux autres.
? Techniquement, qu’est-ce qui aurait rendu l’erreur impossible ?
= Un cadenas sur le disjoncteur, clé dans ta poche, et une alimentation de chantier séparée
- Un mot scotché sur la porte
- Un coup de téléphone le matin
- Une étiquette plus grande
! La pancarte informe, le cadenas empêche. Et si les autres ont leur propre coffret, ils n’ont pas besoin de toucher au tien.
? Tu découvres la remise sous tension en plein travail. Après t’être éloigné ?
= Tu consignes de nouveau, tu refais toutes les vérifications, et tu le signales par écrit
- Tu rebaisses le disjoncteur et tu reprends
- Tu ne dis rien pour éviter une dispute
- Tu enlèves le coffret
! Une consignation rompue n’existe plus : on repart de zéro. Et un presque-accident se raconte.
§ La sécurité d’un chantier, c’est de l’organisation avant d’être du matériel.
`
);
ceCas(
  'ins',
  `
# 1 | La prise au ras du sol
Un carreleur te demande de poser tes boîtes avant la chape. Il ajoutera 8 cm.
* Hauteur voulue de l’axe : 30 cm du sol fini
?# À quelle hauteur du sol brut traces-tu l’axe, en cm ? | 38 | cm | 0
! 30 + 8 = 38 cm. Sinon, la prise finira à 22 cm.
? Quel est le minimum que la norme accepte pour l’axe d’une prise 16 A ?
= 5 cm du sol fini
- 30 cm du sol fini
- 12 cm du sol fini
- Aucun
! 30 cm est une habitude, pas une règle. 12 cm concerne les prises de 32 A.
§ Toutes les hauteurs se comptent depuis le sol fini. On demande la cote avant de percer.
# 2 | Le va-et-vient de l’escalier
Tu as câblé un va-et-vient. La lampe s’allume depuis le bas dans une seule position de l’interrupteur du haut.
* Interrupteur du bas : la phase est sur la borne commune
* Interrupteur du haut : le retour de lampe est sur une borne de navette
? Quelle est l’erreur ?
= En haut, le commun et une navette sont échangés
- Il manque un neutre dans l’interrupteur
- Les deux navettes sont croisées entre elles
- La lampe est branchée à l’envers
! Croiser les deux navettes ne change rien. Se tromper de commun, si.
? Comment retrouves-tu le commun d’un interrupteur sans repère ?
= Hors tension, à l’ohmmètre : c’est la borne qui touche l’une, puis l’autre, quand tu bascules
- C’est toujours celle du milieu
- C’est la vis la plus sombre
- En mettant sous tension et en regardant
! Souvent marqué L ou d’une autre couleur, mais ça dépend de la marque. La mesure, elle, ne ment pas.
§ Un va-et-vient a deux communs : l’un reçoit la phase, l’autre renvoie à la lampe. Les navettes ne vont qu’entre les deux.
# 3 | Treize prises et un disjoncteur
Un séjour-bureau avec 13 socles sur un seul circuit en 2,5 mm² sous 20 A. Une des prises est double.
? Combien de socles la norme autorise-t-elle ici ?
= 12
- 8
- 10
- 16
! 12 en 2,5 mm² sous 20 A, 8 en 1,5 mm² sous 16 A.
? La prise double compte pour…
= deux
- un
- un et demi
- zéro si elle est dans la même boîte
! On compte les socles, pas les boîtes.
? Ta solution la plus propre ?
= Créer un deuxième circuit et partager les prises
- Passer le disjoncteur à 32 A
- Remplacer trois prises par une multiprise
- Tout refaire en 6 mm²
! Un circuit de plus règle le nombre et évite d’avoir tout sur la même protection.
§ On ne dépasse pas le nombre : on ajoute un circuit. Le calibre, lui, est lié au fil.
# 4 | La douche a changé de forme
Le client remplace sa baignoire par une douche à l’italienne de 1,40 m, sans receveur, au même endroit. Une prise existe à 2 m du bord de l’ancienne baignoire.
* Nouveau bord de la zone de douche : 1,10 m plus près de la prise
?# À quelle distance du volume 1 se trouve maintenant la prise, en mètres ? | 0,9 | m | 0
! 2 − 1,10 = 0,90 m.
? Le volume 2 fait 60 cm. La prise est-elle permise ?
= Oui, elle est hors volume, avec un différentiel 30 mA
- Non, il faut 2 m
- Non, aucune prise dans une salle de bains
- Oui, même sans différentiel
! 0,90 m est au-delà des 0,60 m du volume 2.
+ Le client ajoute : « Je mets la prise du sèche-cheveux juste à côté, 40 cm plus près. »
? Alors ?
= Non : à 0,50 m, elle tomberait dans le volume 2
- Oui, si elle a un couvercle
- Oui, si elle est en classe II
- Oui, s’il ne se douche pas en même temps
! Dans le volume 2, une prise 2P+T est interdite. Seule exception : le socle rasoir à transformateur de séparation.
§ Quand la douche bouge, les volumes bougent. On les retrace avant de promettre quoi que ce soit.
# 5 | Le bout du jardin
Alimenter un atelier au fond du terrain : 45 m, un appareil de 3 200 W en monophasé, cuivre.
* Résistivité à chaud : 0,0225 Ω·mm²/m
?# Quel courant prend l’appareil, en ampères ? | 13,9 | A | 0.03
! 3 200 ÷ 230 = 13,9 A.
?# Avec du 2,5 mm², quelle chute de tension, en volts ? | 11,3 | V | 0.04
! ΔU = 2 × 0,0225 × 45 × 13,9 ÷ 2,5 = 11,3 V.
? 11,3 V sur 230 V, c’est 4,9 %. Que décides-tu ?
= C’est tout juste permis : on prend du 6 mm², car l’atelier grandira et il y a déjà des pertes en amont
- Parfait, 2,5 mm² convient sans discuter
- On passe en 1,5 mm²
- On double le disjoncteur
! 5 % se comptent depuis l’origine de l’installation. Une ligne neuve à 4,9 % n’a plus aucune marge, et creuser coûte plus cher que le câble.
§ Sur une longue ligne, c’est la chute de tension qui choisit la section, pas le courant.
# 6 | Deux moteurs, un interrupteur
Le client veut fermer deux volets roulants avec un seul interrupteur. Un « bricoleur » a relié les deux moteurs en parallèle.
* Moteurs : filaires, à fins de course mécaniques, avec condensateur
? Qu’est-ce qui se passe quand un moteur arrive en fin de course avant l’autre ?
= Le moteur encore alimenté renvoie une tension dans l’autre par son condensateur : il repart à l’envers ou grille
- Rien, chacun a son fin de course
- Le disjoncteur saute aussitôt
- Les deux s’arrêtent ensemble
! Le fil « descente » d’un moteur est relié au fil « montée » à travers le condensateur. En parallèle, les deux moteurs se réalimentent.
? La solution correcte ?
= Un relais ou un module par moteur, commandé par un seul interrupteur
- Un interrupteur plus gros
- Une diode sur chaque fil
- Un différentiel par volet
! Chaque moteur garde ses propres contacts : plus aucun chemin entre eux.
§ Deux moteurs de volet ne se mettent jamais en parallèle sur le même interrupteur.
# 6 | Le différentiel et le chauffe-eau
Tu composes une rangée sous un interrupteur différentiel. Le disjoncteur de branchement est réglé à 60 A.
* Chauffe-eau : 20 A
* Radiateurs : deux circuits de 20 A
* Prises : 20 A. Éclairage : 16 A
?# Règle de l’aval : quel total obtiens-tu, en ampères ? | 78 | A | 0
! Chauffe-eau et chauffage comptent en entier : 20 + 20 + 20 = 60. Le reste pour moitié : (20 + 16) ÷ 2 = 18. Total 78 A.
? Quel calibre choisir ?
= 63 A, par la règle de l’amont : il est au moins égal aux 60 A du branchement
- 40 A, le plus courant
- 80 A, il faut couvrir 78 A
- 25 A, il y a peu de circuits
! Il suffit de respecter une seule des deux règles. Le branchement coupera avant que 63 A ne soient dépassés longtemps.
? Même maison, branchement réglé à 45 A. Un 40 A passe-t-il ?
= Non : ni l’amont (45), ni l’aval (78) ne sont respectés
- Oui, 40 est proche de 45
- Oui, s’il est de type A
- Oui, si le chauffe-eau marche la nuit
! Proche ne suffit pas. On prend 63 A, ou on répartit les circuits.
§ Amont ou aval : une seule règle suffit, mais entièrement.
# 6 | La gaine déjà pleine
Tu veux ajouter une prise commandée. Il faut passer 2 fils de 1,5 mm² de plus dans une gaine de 20 qui contient déjà 5 fils de 1,5 mm².
* Section d’un fil de 1,5 mm² avec isolant : 8,55 mm²
* Place utile dans cette ICTA 20 (un tiers) : 52 mm²
?# Quelle place occuperaient les 7 fils, en mm² ? | 59,9 | mm² | 0.02
! 7 × 8,55 = 59,9 mm², pour 52 de disponibles.
? Que fais-tu ?
= Tu ne forces pas : tu passes une deuxième gaine
- Tu tires avec du savon jusqu’à ce que ça passe
- Tu remplaces deux fils par du 0,75 mm²
- Tu utilises la terre comme neutre
! Un fil forcé perd son isolant dans un coude, et la panne arrive deux ans plus tard.
§ La règle du tiers sert à pouvoir tirer aujourd’hui, et retirer demain.
# 7 | Le studio au-dessus du garage
Le client crée un studio alimenté depuis le tableau de la maison, à 28 m.
* Puissance prévue : 6 kW, monophasé
* Protection en tête : 32 A
? Quelle section au minimum pour 32 A ?
= 6 mm²
- 2,5 mm²
- 4 mm²
- 1,5 mm²
! 32 A demande du 6 mm² en cuivre.
?# Chute de tension en 6 mm² à 26 A, avec 0,0225 Ω·mm²/m, en volts ? | 5,5 | V | 0.04
! 2 × 0,0225 × 28 × 26 ÷ 6 = 5,46 V, soit 2,4 %.
? Le studio aura son propre éclairage au bout. Qu’est-ce qui limite ?
= L’éclairage : 3 % en tout, donc il ne reste presque rien pour ses circuits
- Les prises : 5 % en tout
- Rien, chaque tableau repart à zéro
- La longueur de la gaine
! La chute se cumule depuis l’origine. Avec 2,4 % déjà perdus, on passe en 10 mm² pour retomber à 1,4 %.
§ Un tableau divisionnaire n’efface pas les pertes d’avant. On garde une marge pour ce qui vient après.
# 7 | Le court-circuit trop loin
Une ligne de 95 m en 2,5 mm² alimente un portail. Protection : C20.
* Résistance de l’aller et du retour, à chaud : 1,71 Ω
* En amont : 0,3 Ω
?# Quel courant en cas de court-circuit au portail, en ampères ? | 114 | A | 0.04
! 230 ÷ (1,71 + 0,3) = 114 A.
? Un C20 déclenche d’un coup à partir de 5 à 10 fois son calibre. Alors ?
= 114 A ne suffisent pas à coup sûr : le magnétique réagit entre 100 et 200 A
- C’est bon, 114 est plus grand que 20
- C’est bon, le différentiel coupera
- Il coupera en une milliseconde
! Entre phase et neutre, le différentiel ne voit rien. Il ne resterait que le thermique, trop lent.
? Deux corrections possibles ?
= Une courbe B, ou un câble plus gros
- Une courbe D, ou un câble plus fin
- Un calibre de 32 A
- Un parafoudre
! Une B20 déclenche dès 60 à 100 A. Un câble plus gros laisse passer plus de courant de court-circuit.
§ Au bout d’une longue ligne, un court-circuit peut être trop faible pour être vu. On vérifie, on ne suppose pas.
# 7 | La cuisine à 11 kW
Plaque 7,2 kW, four 3 kW, lave-vaisselle 2 kW, hotte, frigo. Abonnement : 6 kVA.
* Relevé un dimanche soir, plaque sur 2 feux et four : 5 100 W
?# Combien d’ampères permet l’abonnement, en monophasé 230 V ? (arrondi à l’entier) | 26 | A | 0.03
! 6 000 ÷ 230 = 26 A. Le contrat le note souvent 30 A, car il se calcule en 200 V.
? Le total des plaques d’appareils fait 12 kW. Faut-il un abonnement de 12 kVA ?
= Non : tout ne marche jamais en même temps, 9 kVA ou un délesteur conviennent
- Oui, il faut couvrir le total
- Oui, la norme l’impose
- Non, 3 kVA suffisent
! On regarde ce qui tourne vraiment ensemble. Ici 5 à 7 kW aux heures de repas.
? Où placer le lave-vaisselle et le four ?
= Chacun sur son circuit 20 A
- Ensemble sur un circuit 32 A
- Sur les prises du plan de travail
- Sur le circuit de la plaque
! Four, lave-linge, lave-vaisselle : trois circuits spécialisés, 2,5 mm² et 20 A.
§ L’abonnement se choisit sur le simultané, les circuits se choisissent sur chaque appareil.
# 8 | Le plan qui se contredit
Appartement de 72 m². Le plan montre 2 interrupteurs différentiels : l’un pour toutes les prises, l’autre pour tout l’éclairage. Le client trouve ça logique.
? Quel est le défaut de cette répartition ?
= Si l’un tombe, soit toute la maison est dans le noir, soit plus rien ne marche
- Un seul différentiel suffisait
- Il en faut un par pièce
- L’éclairage n’a pas besoin de différentiel
! On mélange prises et éclairage sur chaque différentiel, pour garder une partie de chaque pièce.
? La plaque et le lave-linge sont prévus sous un type AC. Et ?
= Il faut un type A pour eux
- C’est bon, AC veut dire courant alternatif
- Il faut un type B pour tous
- Il faut les mettre sans différentiel
! Leur électronique peut faire fuir un courant que le type AC ne voit pas.
?# Le tableau compte 23 modules. Avec 20 % de réserve, combien de places faut-il au moins ? | 28 | places | 0
! 23 × 1,2 = 27,6, donc 28. Un coffret de 3 rangées de 13 convient.
§ Un bon tableau se juge le jour où quelque chose saute.
# 8 | La véranda, en deux erreurs
Un client a ajouté une véranda. Il a repris l’alimentation sur la prise du salon, avec une rallonge passée sous la porte, puis 4 prises et 3 lampes.
* Circuit du salon : 11 prises en 2,5 mm² sous 20 A
? Combien de points porte maintenant le circuit ?
= 18, avec de l’éclairage sur un circuit de prises
- 11, la véranda ne compte pas
- 15
- 12
! 11 + 4 + 3. La limite est de 12 socles, et l’éclairage doit avoir son propre circuit.
? Le plus dangereux, à traiter aujourd’hui ?
= Le cordon écrasé sous la porte : il va se blesser et chauffer
- Le nombre de prises
- La couleur des prises
- L’absence de prise réseau
! Un cordon souple n’est pas une canalisation fixe. Écrasé à chaque passage, il finit par faire un arc.
? La bonne reprise ?
= Une ligne neuve depuis le tableau, un circuit de prises et un circuit d’éclairage, sous 30 mA
- Remplacer le cordon par un plus gros
- Mettre un disjoncteur 32 A sur le salon
- Alimenter la véranda par le voisin
! Une extension suit les règles du neuf, même dans une vieille maison.
§ On corrige ce qui peut brûler, puis on refait ce qui n’aurait jamais dû être fait.
# 8 | Le bilan qui ne tombe pas juste
Petit immeuble : 4 logements de 6 kVA, une cage d’escalier, un portail. Arrivée triphasée.
* Logement 1 : phase 1. Logements 2 et 3 : phase 2. Logement 4 : phase 3
* Communs : phase 2
? Où est le problème ?
= La phase 2 porte la moitié de l’immeuble
- Il manque une phase
- Les communs doivent être en triphasé
- Il faut un neutre par phase
! Trois charges sur la phase 2, une sur les autres.
? Quelle répartition est la meilleure ?
= Phase 1 : logement 1 et communs. Phase 2 : logement 2. Phase 3 : logement 4. Logement 3 en triphasé, ou sur la moins chargée après mesure
- Tout sur la phase 1
- Les quatre logements sur la phase 3
- Changer de phase chaque mois
! On ne trouve pas toujours un équilibre parfait : on calcule, puis on contrôle à la pince.
? Que devient le neutre dans le cas de départ ?
= Il porte la différence entre les phases : il chauffe plus que prévu
- Il ne porte rien
- Il porte la somme des trois phases
- Il passe à 400 V
! Équilibrées, les phases s’annulent dans le neutre. Déséquilibrées, le reste y passe.
§ Un plan triphasé se lit par colonne : combien sur chaque phase, et à quelle heure.
`
);
ceCas(
  'dep',
  `
# 1 | Le petit déjeuner
Tous les matins, le disjoncteur des prises de la cuisine tombe après cinq minutes.
* Bouilloire : 2 200 W
* Grille-pain : 1 000 W
* Cafetière : 1 450 W
* Disjoncteur : 16 A
?# Quel courant quand tout marche, en ampères ? | 20,2 | A | 0.03
! 4 650 ÷ 230 = 20,2 A.
? Pourquoi seulement après cinq minutes ?
= C’est une surcharge : la partie thermique met du temps à chauffer
- C’est un court-circuit lent
- Le différentiel se fatigue
- La bouilloire fuit
! 1,26 fois le calibre : trop, mais pas énorme. Un court-circuit aurait coupé tout de suite.
? La bonne réponse au client ?
= Ne pas tout allumer ensemble, ou créer un circuit de plus
- Mettre un disjoncteur 25 A
- Changer la bouilloire
- Retirer le différentiel
! Le fil est resté en 1,5 mm². Un 25 A le laisserait cuire.
§ Le temps avant la coupure est déjà un diagnostic : tout de suite, un défaut ; après un moment, trop d’appareils.
# 2 | Morte, mais pas vide
Une prise ne marche plus. Le disjoncteur est levé.
* Phase et neutre : 0 V
* Phase et terre : 230 V
* Neutre et terre : 230 V avec une lampe branchée, 0 V sans rien
? Quel fil est coupé ?
= Le neutre, avant cette prise
- La phase
- La terre
- Aucun, la prise est grillée
! La phase est là. Elle passe par la lampe et remonte sur le bleu, qui n’a plus de retour.
? Pourquoi est-ce dangereux ?
= Le fil bleu est à 230 V dès qu’un appareil est branché
- Le disjoncteur va exploser
- La terre est sous tension
- Ce n’est pas dangereux
! Celui qui touche « seulement le neutre » se fait surprendre.
§ 0 V entre phase et neutre ne veut pas dire « pas de tension ». On mesure toujours par rapport à la terre.
# 3 | La lampe qui baisse
Quand le client allume son radiateur soufflant, la lampe du même circuit faiblit nettement.
* Tension à vide : 231 V
* Avec le radiateur (10 A) : 198 V
* Distance au tableau : 20 m en 2,5 mm², soit 0,36 Ω aller et retour
?# Quelle résistance totale vois-tu entre le tableau et la prise, en ohms ? | 3,3 | Ω | 0.03
! (231 − 198) ÷ 10 = 3,3 Ω.
? Le câble seul fait 0,36 Ω. Où est le reste ?
= Dans une mauvaise connexion sur le trajet
- Dans le radiateur
- Dans le disjoncteur général
- Le câble est trop long
! Presque 3 Ω en trop, en un seul endroit : une borne desserrée ou un fil abîmé.
?# Quelle puissance s’y transforme en chaleur, en watts ? | 294 | W | 0.05
! Il reste 3,3 − 0,36 = 2,94 Ω. P = R × I² = 2,94 × 10² = 294 W.
§ Une tension qui s’écroule en charge désigne un contact. 300 W dans un domino, c’est un départ de feu.
# 4 | Rien de branché, et il tombe
Un différentiel saute de temps en temps. Tu débranches tout sur un circuit de prises : il saute encore quand ce disjoncteur est levé.
* Isolement phase-terre : plus de 200 MΩ
* Isolement neutre-terre : 0,02 MΩ
? Quel est le défaut ?
= Le neutre touche la terre quelque part sur ce circuit
- La phase touche la terre
- Phase et neutre se touchent
- Il n’y a pas de défaut
! La phase est saine, c’est le bleu qui fuit.
? Rien n’est branché sur ce circuit. D’où vient alors le courant ?
= Des autres circuits : une partie de leur retour passe par ce neutre, puis par la terre
- De la prise de terre
- Du compteur
- D’un condensateur
! Le neutre n’est jamais exactement à 0 V. Dès qu’il a un second chemin, le courant s’y partage, et le différentiel voit la différence.
? Pour le trouver ?
= Hors tension, ouvrir le circuit au milieu et mesurer chaque moitié à l’isolement
- Remplacer le différentiel
- Remonter le disjoncteur plusieurs fois
- Mettre un 300 mA
! Deux ou trois ouvertures suffisent pour arriver à la bonne boîte.
§ Un différentiel qui tombe sans rien de branché : on pense neutre-terre avant de penser appareil défectueux.
# 5 | Vingt-deux heures trente
Chaque soir à 22 h 30, plus rien dans la maison. Aucun levier du tableau n’est tombé.
* Abonnement : 9 kVA
* Chauffe-eau : 3 000 W
* Borne de recharge : 7 400 W, programmée à 22 h 30
? Qui a coupé ?
= Le compteur, parce que la puissance souscrite est dépassée
- Le différentiel du chauffe-eau
- Le réseau, une coupure générale
- Le parafoudre
! 3 000 + 7 400 = 10 400 W, plus le reste de la maison, pour 9 000 autorisés.
? La solution la moins chère ?
= Décaler la recharge après le chauffe-eau
- Passer à 15 kVA
- Changer le chauffe-eau
- Remplacer le compteur
! Le ballon a fini en quelques heures. Une borne pilotée ferait encore mieux : elle prend ce qui reste.
?# Le ballon de 200 L demande 9 kWh. Combien d’heures avec 3 000 W ? | 3 | h | 0
! 9 ÷ 3 = 3 h : on lance la voiture à 1 h 30.
§ Une panne à heure fixe a un programmateur derrière elle.
# 6 | L’escalier qui fait tout tomber
Depuis la pose d’un va-et-vient, les deux différentiels de la maison tombent ensemble dès qu’on allume l’escalier.
* Phase du va-et-vient : circuit du rez-de-chaussée, différentiel 1
* Neutre de la lampe : pris dans la boîte de l’étage, différentiel 2
? Que voit chaque différentiel ?
= Le premier voit un aller sans retour, le second un retour sans aller
- Tous les deux voient un court-circuit
- Le premier voit une surcharge
- Rien, ils sont en panne
! Le courant de la lampe manque dans l’un et s’ajoute dans l’autre.
?# La lampe fait 60 W. Quel courant de différence, en mA ? | 261 | mA | 0.03
! 60 ÷ 230 = 0,261 A. Presque neuf fois 30 mA : ils tombent aussitôt.
? La réparation ?
= Prendre phase et neutre sur le même circuit
- Relier les deux neutres ensemble
- Mettre une ampoule plus faible
- Remplacer les deux différentiels
! Relier les neutres aggraverait tout : les deux appareils se mélangeraient en permanence.
§ La phase et le neutre d’un point lumineux partent du même disjoncteur. Toujours.
# 6 | La LED qui veille
Interrupteur ouvert, les spots LED luisent. Le client a déjà changé les ampoules deux fois.
* Interrupteur : à voyant lumineux
* Entre le retour et le neutre, spots enlevés : 95 V au multimètre
? D’où vient ce petit courant ?
= Du voyant, qui se referme à travers les ampoules
- D’un neutre coupé
- Du disjoncteur
- D’un court-circuit lent
! Le voyant est en parallèle du contact. Il lui faut un chemin : il passe par les lampes, qui s’éclairent avec presque rien.
? 95 V au multimètre, ça prouve quoi ?
= Pas grand-chose : l’appareil prend si peu de courant que la moindre fuite s’affiche
- Que le circuit est sous tension normale
- Que l’interrupteur est à l’envers
- Que le neutre est à 95 V
! Avec une petite charge ou un appareil basse impédance, la valeur s’effondre.
? Deux solutions propres ?
= Un interrupteur sans voyant, ou un petit module en parallèle de la lampe
- Mettre une ampoule plus puissante, ou couper la terre
- Changer le disjoncteur
- Inverser phase et neutre
! Le module donne un chemin au petit courant, la LED ne reçoit plus rien.
§ Avec les LED, un milliampère suffit à créer une « panne ». On cherche le chemin, pas le coupable.
# 6 | Le disjoncteur trop honnête
Un C16 tombe après vingt minutes. Le client jure qu’il n’a « presque rien » branché.
* Pince sur la phase : 13 A, stable
* Température du disjoncteur : 71 °C
* Ses deux voisins : 34 et 36 °C
? 13 A, c’est sous 16. Pourquoi tombe-t-il ?
= Sa borne est mal serrée : la chaleur du contact trompe le bilame
- Il y a un court-circuit
- La pince est fausse
- Le client ment
! Le bilame réagit à la chaleur, d’où qu’elle vienne.
? Avant de le remplacer, que fais-tu ?
= Hors tension, tu contrôles la borne, l’état du fil et le serrage au couple
- Tu montes un C20
- Tu échanges les fils avec le voisin
- Tu attends l’hiver
! Un fil noirci se recoupe. Si la borne a chauffé, on remplace aussi l’appareil.
§ Un disjoncteur qui tombe sous son calibre est fatigué ou mal serré. On regarde la température avant l’étiquette.
# 7 | Vingt-deux milliampères
Un différentiel 30 mA tombe quand la pompe du jardin démarre. Tu le testes au contrôleur.
* Déclenche à : 22 mA, en 28 ms
* Fuite permanente, pompe à l’arrêt : 14 mA
* Pompe seule, mesurée à la pince : 9 mA
? L’appareil est-il défectueux ?
= Non : il doit couper entre 15 et 30 mA
- Oui, il devrait couper à 30 pile
- Oui, 28 ms c’est trop rapide
- On ne peut pas savoir
! 22 mA en 28 ms : il est parfait.
?# Quelle fuite totale quand la pompe tourne, en mA ? | 23 | mA | 0
! 14 + 9 = 23 mA, juste au-dessus de ses 22.
? La bonne correction ?
= Répartir les circuits : la fuite permanente ne devrait pas dépasser 10 mA environ
- Un différentiel 300 mA
- Supprimer la terre de la pompe
- Une pompe plus puissante
! On ne rend pas la protection sourde. On met moins de monde derrière elle, ou la pompe sous son propre appareil.
§ Avant d’accuser le dernier branché, on mesure ce qui fuyait déjà.
# 7 | Trois tensions bizarres
Maison en triphasé. Ce matin, le frigo a grillé et les lampes du salon éclairent à peine.
* Phase 1 et neutre : 298 V
* Phase 2 et neutre : 121 V
* Phase 3 et neutre : 305 V
* Entre phases : 400 V partout
? Que s’est-il passé ?
= Le neutre d’arrivée est coupé ou desserré
- Une phase est coupée
- Le compteur est mal réglé
- Il y a deux phases inversées
! Entre phases, tout est normal. Le point neutre n’est plus tenu : il se déplace selon ce qui est allumé.
? Où la tension monte-t-elle le plus ?
= Sur la phase la moins chargée
- Sur la phase la plus chargée
- Sur les trois pareil
- Sur le fil de terre
! Entre deux phases, les appareils sont en série : la plus grande résistance, donc le moins chargé, prend le plus de volts.
? Ton premier geste ?
= Couper le général
- Débrancher seulement le frigo
- Resserrer le neutre sous tension
- Ajouter une lampe sur la phase 1
! Chaque seconde détruit des appareils. Ensuite, on cherche : bornes du tableau, du branchement, et le distributeur si c’est avant.
§ Des lampes trop fortes ici, trop faibles là : on coupe d’abord, on réfléchit après.
# 7 | Le portail d’hiver
Le portail électrique fait tomber le différentiel, seulement entre novembre et mars.
* Isolement un après-midi sec : 3,2 MΩ
* Isolement un matin de brouillard : 0,06 MΩ
? Une seule de ces mesures est bonne. Que conclus-tu ?
= L’humidité entre quelque part : boîte, câble ou moteur
- La première mesure est fausse
- Le différentiel n’aime pas le froid
- Le moteur tire trop de courant
! Un isolement qui dépend du temps qu’il fait désigne l’eau.
?# À 0,06 MΩ, quelle fuite sous 230 V, en mA ? | 3,8 | mA | 0.04
! 230 ÷ 60 000 = 0,0038 A. Pas assez à elle seule, mais elle s’ajoute au reste, et elle empire la nuit.
? Où ouvres-tu d’abord ?
= La boîte la plus basse et ses presse-étoupes
- Le tableau de la maison
- La télécommande
- Le compteur
! L’eau descend. On cherche au point bas, et on coupe le circuit en deux pour confirmer.
§ Une panne de saison se mesure par mauvais temps. Par beau temps, on repart sans rien avoir vu.
# 8 | Deux défauts qui se cachent
Un atelier. Le différentiel tombe. Tu trouves un projecteur en défaut, tu l’enlèves : il tombe encore, moins souvent.
* Isolement du circuit, projecteur enlevé : 0,9 MΩ
* Même circuit, autre moitié : plus de 100 MΩ
? 0,9 MΩ, c’est au-dessus de 0,5. Es-tu satisfait ?
= Non : l’autre moitié est à plus de 100, ces 0,9 ne sont pas normaux
- Oui, la norme est respectée
- Oui, il suffit de réarmer
- Non, il faut 1 000 MΩ partout
! Le seuil dit si on a le droit de mettre sous tension. La comparaison dit si quelque chose cloche.
+ En continuant de couper en deux, tu arrives sur un câble pincé sous une plaque.
? Pourquoi ne l’avais-tu pas vu au début ?
= Le projecteur, bien pire, masquait la mesure de l’ensemble
- Le câble s’est abîmé pendant ta recherche
- L’appareil de mesure était déchargé
- Le défaut est intermittent
! En parallèle, c’est la plus petite résistance qui commande la valeur totale.
? Quand peux-tu dire que c’est fini ?
= Après une mesure globale propre, une remise en service et un essai en charge
- Dès que le différentiel tient cinq minutes
- Quand le client est d’accord
- Après avoir changé le différentiel
! Trouver un défaut ne prouve pas qu’il était seul.
§ Une panne trouvée n’est pas une panne finie. On remesure tout, comme si on n’avait rien fait.
# 8 | Le neutre qui brûle
Boulangerie rénovée en LED, avec trois fours à variateur. Le neutre du tableau a noirci. Les phases sont sages.
* Phase 1 : 18 A. Phase 2 : 19 A. Phase 3 : 17 A
* Neutre : 26 A
? Des phases équilibrées devraient donner un neutre presque nul. Pourquoi 26 A ?
= Les courants déformés de l’électronique : ceux de rang 3 s’additionnent dans le neutre
- La pince est mal placée
- Une phase est inversée
- La terre est reliée au neutre
! À 150 Hz, les trois phases tombent en même temps : au lieu de s’annuler, elles s’ajoutent.
? Ton multimètre simple affichait 15 A sur le neutre. Pourquoi ?
= Il n’est pas TRMS : il se trompe sur un courant déformé
- Il était sur le mauvais calibre de tension
- Le neutre était débranché
- Il mesure en continu
! Il suppose une belle vague. Seule une valeur efficace vraie dit ce qui chauffe.
? Que proposes-tu ?
= Un neutre au moins aussi gros que les phases, protégé et surveillé, et un filtre si besoin
- Un neutre plus petit, puisqu’il ne sert à rien
- Débrancher une phase
- Remettre des ampoules à filament
! On dimensionne le neutre pour ce qu’il porte vraiment.
§ Dans un bâtiment plein d’électronique, le neutre n’est plus un simple retour : c’est un conducteur chargé.
# 8 | Personne ne ment
Trois électriciens sont passés avant toi. Le différentiel d’un cabinet dentaire tombe « au hasard », une à deux fois par semaine.
* Isolement de chaque circuit : plus de 50 MΩ
* Fuite permanente : 6 mA
* Essai du différentiel : 24 mA, 31 ms
? Tout est bon. Que fais-tu maintenant ?
= Tu poses un enregistreur de courant de fuite et tu demandes au client de noter l’heure
- Tu changes le différentiel, au cas où
- Tu déclares qu’il n’y a pas de panne
- Tu refais toute l’installation
! Une panne rare ne se mesure pas pendant une visite. On installe un témoin.
+ L’enregistreur montre des pointes brèves à 40 mA, toujours au moment où le compresseur s’arrête.
? Qu’est-ce que cela désigne ?
= Une surtension de coupure qui passe par les filtres des appareils électroniques
- Un défaut d’isolement du compresseur
- Un court-circuit
- Une surcharge
! À l’arrêt, une bobine renvoie une pointe de tension. Les condensateurs des filtres la laissent filer vers la terre.
? Une solution sans rendre la protection moins sûre ?
= Un différentiel de type F ou à immunité renforcée, et le compresseur sur son propre appareil
- Un différentiel 300 mA
- Enlever la terre des fauteuils
- Un disjoncteur courbe D
! Il reste à 30 mA pour les personnes, mais ignore les pointes très brèves.
§ « Au hasard » veut dire qu’on n’a pas encore trouvé avec quoi ça coïncide.
`
);
