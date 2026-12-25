/** Dictionnaire : les fils, les câbles, les conduits, puis l'éclairage et ses commandes. */
dico(
  'cab',
  `
@Phase|°L,conducteur de phase
= Le fil qui amène la tension : 230 V par rapport au neutre et à la terre.
? C'est celui qui est dangereux au toucher. C'est donc lui que l'interrupteur doit couper, et lui que le disjoncteur protège.
* Couleurs : rouge, noir, marron, orange, violet… tout sauf bleu, vert, jaune et vert-jaune
! Dans une vieille maison, la couleur ne prouve rien : on mesure.
> Neutre, Retour de lampe, Code des couleurs
: an:couleurs an:simple
@Neutre|conducteur de neutre,fil neutre
= Le fil de retour du courant : bleu clair. Il est relié à la terre au transformateur du quartier.
? Il porte autant de courant que la phase. Il est proche de 0 V tant qu'il n'est pas coupé en amont.
* Couleur : bleu clair, réservée à lui seul
* Même section que la phase dans le logement
! Un neutre coupé en amont remonte à 230 V à travers les appareils branchés. « C'est le bleu, c'est bon » a tué des gens.
! En triphasé, le neutre qui lâche envoie jusqu'à 400 V dans les appareils.
> Phase, Rupture de neutre, Neutre croisé
: an:neutrecoupe an:couleurs fi:f_bleucoupe
@Rupture de neutre|neutre coupé,coupure de neutre
= Le neutre ne relie plus l'appareil au réseau.
? Sur un circuit simple, rien ne marche, mais la phase est là, et elle passe jusque sur le bleu à travers les appareils.
? À l'arrivée d'une installation triphasée, les appareils se retrouvent en série entre deux phases : certains reçoivent bien plus de 230 V.
* Mesures : phase-neutre 0 V, phase-terre 230 V, neutre-terre jusqu'à 230 V
> Neutre, Tension fantôme, Triphasé
: an:neutrecoupe fi:f_neutretri fi:f_faux230 tp:dep5
@Code des couleurs|couleurs des fils,couleur des conducteurs
= La règle qui donne un rôle à chaque couleur de fil.
* Vert-jaune : protection, toujours
* Bleu clair : neutre, toujours
* Autres couleurs : phase, retours, navettes
! Un bleu utilisé comme phase est interdit, même « juste ici, exceptionnellement ».
> Phase, Neutre, Conducteur de protection
: an:couleurs
@Section|section des conducteurs,section du conducteur,°mm²
= La surface de cuivre d'un fil, en mm². Plus elle est grande, plus il peut porter de courant.
? Deux raisons d'augmenter : l'échauffement (le courant) et la chute de tension (la longueur). On prend la plus exigeante.
* 1,5 mm² : 16 A. Éclairage, volets, prises (8 au plus)
* 2,5 mm² : 20 A. Prises (12 au plus), lave-linge, four, chauffe-eau
* 4 mm² : 25 A
* 6 mm² : 32 A. Plaque de cuisson
* 10 mm² : 50 A. Arrivées, bornes
! La section n'est pas le diamètre : un fil de 2,5 mm² a une âme de 1,78 mm de diamètre.
> Calibre, Chute de tension, Effet Joule
: an:section an:sectionfil tp:ins3
@Chute de tension
= Les volts perdus dans le câble entre le tableau et l'appareil.
? Le fil a une résistance, le courant y laisse des volts : ΔU = 2 × ρ × L × I ÷ S en monophasé.
* Éclairage : 3 % au plus, soit 6,9 V
* Autres usages : 5 % au plus, soit 11,5 V
! 30 m de rallonge fine pour un gros appareil : il chauffe mal, son moteur peine, et la rallonge tiédit.
! Le facteur 2, c'est l'aller et le retour. L'oublier divise le résultat par deux.
> Section, Résistivité, Loi des mailles
: an:chute tp:pla3
@Courant admissible|°Iz
= Le plus fort courant qu'un câble supporte sans que son isolant ne souffre, selon la façon dont il est posé.
? Le même câble porte plus de courant à l'air libre que noyé dans un isolant thermique, où il ne peut pas refroidir.
> Section, Mode de pose, Calibre
: tp:ren5
@Mode de pose|modes de pose,méthode de pose
= Comment le câble est installé : apparent, encastré, en goulotte, enterré, dans l'isolant.
? Il change le refroidissement, donc le courant admissible. Des câbles serrés ensemble se chauffent entre eux.
> Courant admissible, Conduit
: tp:ren5
@Câble|câbles électriques
= Plusieurs conducteurs isolés, réunis sous une gaine commune.
~ Conducteur : un seul fil, avec un seul isolant. Il doit toujours être protégé par un conduit ou une goulotte.
~ Cordon : un câble souple pour un appareil qu'on déplace.
> U1000 R2V, H07V-U, Cordon
@Cordon|cordon souple,câble souple
= Un câble souple, avec souvent une fiche au bout, pour un appareil mobile.
! On ne l'encastre pas dans un mur, et on ne câble pas une maison avec.
> H05VV-F, H07RN-F
@Âme|âme massive,âme souple,âme câblée,°brin
= La partie en cuivre (ou en aluminium) du conducteur.
? Massive : un seul brin, rigide, pour le fixe. Souple : des dizaines de brins fins, pour les tableaux et les cordons.
! Une âme souple serrée sous une vis sans embout s'écrase, se coupe, et chauffe.
> Embout de câblage, H07V-U, H07V-K
@H07V-U|H07VU,fil rigide,H07V-R
= Le fil rigide du bâtiment : un brin, isolant PVC, 450/750 V.
? H : norme harmonisée. 07 : 450/750 V. V : isolant en PVC. U : un seul brin rigide. Avec un R, l'âme rigide a plusieurs brins (au-delà de 4 ou 6 mm²).
! Jamais à nu dans le mur : toujours dans une gaine, une moulure ou une goulotte.
~ H07V-K : le même, en souple, pour câbler les tableaux.
> H07V-K, Gaine ICTA, Section
: an:h07v
@H07V-K|H07VK,fil souple
= Le fil souple des tableaux et des armoires : beaucoup de brins fins, 450/750 V.
+ On sertit un embout à chaque bout avant de le visser.
> Embout de câblage, H07V-U
: an:h07v
@U1000 R2V|R2V,U-1000 R2V,R02V
= Le câble rigide noir du bâtiment, 1 000 V. Il peut rester apparent, aller dehors, ou être enterré sous fourreau.
? Sa gaine résiste au soleil et à l'humidité.
* 3G2,5 : trois conducteurs dont un vert-jaune, de 2,5 mm²
! Enterré, il se met dans une gaine TPC rouge, à la bonne profondeur, avec son grillage.
> TPC, Presse-étoupe, 3G2,5
: an:enterre
@H05VV-F
= Le cordon souple des appareils domestiques, 300/500 V : lampes, petit électroménager.
> Cordon, H07RN-F
@H07RN-F
= Le câble souple gainé de caoutchouc, pour le chantier, les machines et l'extérieur.
? Il supporte l'huile, les frottements et le froid. C'est celui des bonnes rallonges de chantier.
> Cordon, H05VV-F
@3G2,5|3G1,5;3G6;5G1,5;5G2,5;°3X2,5
= La façon d'écrire un câble : nombre de conducteurs, G s'il y a un vert-jaune, puis la section.
? 3G2,5 : phase, neutre, terre en 2,5 mm². 5G6 : trois phases, neutre, terre en 6 mm². Avec un X à la place du G, il n'y a pas de vert-jaune.
> Câble, Section, Conducteur de protection
@Conduit|conduits,fourreau,fourreaux
= Le tube qui protège les fils et permet de les remplacer un jour.
? Les fils n'y occupent pas plus d'un tiers de la place : on peut tirer, et la chaleur s'évacue.
* Ø 16 : 3 fils de 1,5 mm²
* Ø 20 : 3 fils de 2,5 mm² ou 5 de 1,5 mm²
* Ø 25 : 3 fils de 6 mm²
! Pas de connexion dans un conduit, jamais. Une boîte, accessible.
> Gaine ICTA, Tube IRL, TPC, Taux de remplissage
: an:remplissage tp:ren3
@Taux de remplissage|règle du tiers
= La part de la gaine occupée par les fils : un tiers au maximum.
? On additionne la section des fils avec leur isolant, pas seulement le cuivre.
> Conduit, Gaine ICTA
: an:remplissage tp:ren3
@Gaine ICTA|ICTA,°gaine
= La gaine souple annelée, grise ou de couleur, qu'on encastre dans les murs, les cloisons et les dalles.
? I : isolant. C : cintrable. T : transversalement élastique, elle reprend sa forme après un écrasement. A : annelé.
+ Souvent vendue avec un tire-fil, ou déjà avec ses fils (préfilée).
! Un coude trop serré, et plus rien ne passe. On garde un rayon large.
~ Tube IRL : rigide et lisse, pour rester visible.
> Conduit, Tire-fil, Tube IRL
: fi:c_gaine an:remplissage
@Tube IRL|IRL,tube IRO,°IRO
= Le tube rigide gris, lisse, pour la pose apparente : garage, cave, local technique.
? Il se coupe à la scie et se fixe avec des colliers. On ajoute des coudes et des manchons.
> Conduit, Gaine ICTA, Goulotte
@TPC
= La gaine à double paroi pour les câbles enterrés. Rouge pour l'électricité, vert pour les télécoms, bleu pour l'eau.
* Profondeur : 0,50 m au moins, 0,85 m sous un passage de voitures
> Grillage avertisseur, U1000 R2V, Tranchée
: an:enterre fi:c_tranchee
@Grillage avertisseur
= Le filet de plastique coloré posé au-dessus d'un câble enterré, pour prévenir celui qui creusera un jour.
* Rouge : électricité. Jaune : gaz. Bleu : eau. Vert : télécoms. Marron : assainissement
* Au moins 20 cm au-dessus du câble
> TPC, Tranchée
: an:enterre fi:c_tranchee
@Tranchée|liaison enterrée
= Le fossé où passe une alimentation enterrée : lit de sable, gaine, sable, grillage, terre.
! Avant de creuser, on demande les plans des réseaux. Un grillage qu'on n'attendait pas : on s'arrête.
> TPC, Grillage avertisseur
: an:enterre fi:c_tranchee
@Goulotte|moulure,plinthe technique,goulottes
= Une canalisation apparente avec un couvercle, pour la rénovation quand on ne peut pas ouvrir les murs.
? Certaines ont des compartiments : un pour l'électricité, un autre pour internet.
! La moulure en bois d'autrefois n'est plus admise pour du neuf.
> Tube IRL, Saignée, Courants faibles
: fi:c_beton
@Chemin de câbles
= Le support métallique ouvert (dalle, échelle, fil soudé) qui porte les câbles dans un bâtiment ou une usine.
! Il est relié à la terre. Courants forts et courants faibles sont séparés.
> Câble, Liaison équipotentielle
@Tire-fil|aiguille,°furet
= Le long ressort qu'on pousse dans une gaine pour y tirer les fils.
? On attache les fils en les décalant un peu, on scotche en fuseau, un tire et l'autre guide.
! Si ça bloque, on ne force pas : on blesserait l'isolant là où personne ne le verra.
> Gaine ICTA, Conduit
: fi:c_gaine
@Saignée|saignées
= La rainure creusée dans un mur pour y cacher une gaine, puis rebouchée.
? Verticale ou horizontale, jamais en biais : le prochain qui percera doit pouvoir deviner où passe le fil.
! Mur porteur en béton armé : interdit d'entailler sans accord. On passe en apparent.
! Avant 1997, on pense à l'amiante. Avant 1949, au plomb des peintures.
> Goulotte, Amiante, Boîte d'encastrement
: fi:c_beton fi:c_amiante
@Boîte de dérivation|boîte de connexion,boîtes de dérivation
= La boîte où les fils se rejoignent et se séparent.
? Elle doit rester accessible, avec un couvercle qui s'enlève à l'outil. Dedans, des bornes, de la place, et des fils repérés.
! Cachée sous le plâtre ou derrière un meuble scellé, elle est introuvable le jour de la panne.
> Borne automatique, Domino, Repérage
: fi:f_domino fi:c_dominos an:connexion
@Boîte d'encastrement|boîte d'appareillage,pot d'encastrement,°boîte
= Le logement encastré qui reçoit une prise ou un interrupteur.
? Elle existe pour les murs pleins et pour les cloisons creuses. On prend la profonde quand il y a un module derrière l'interrupteur.
* Profondeurs courantes : 40 et 50 mm
* Entraxe entre deux postes : 71 mm
> Appareillage, Saignée
@Appareillage
= Tout ce qui se pose au mur : prises, interrupteurs, boutons, thermostats.
> Boîte d'encastrement, Prise de courant
@Borne automatique|borne à levier,connecteur automatique,bornes automatiques
= Une petite borne à ressort : on enfonce le fil, ou on lève un levier, et le contact reste serré.
? Le ressort compense les dilatations : pas de vis qui se desserre.
* Dénuder à la longueur gravée dessus, en général 10 à 12 mm
! Les modèles à enfoncer sont pour le fil rigide. Pour du souple, on prend le modèle à levier.
> Domino, Serrage, Boîte de dérivation
: an:connexion
@Domino|barrette de connexion,°sucre
= La barrette de connexion à vis.
! On le trouve souvent sans boîte, noirci, derrière une vieille lampe. Une connexion se met toujours dans une boîte ou un appareil.
> Borne automatique, Serrage
: fi:c_dominos
@Épissure
= Deux fils torsadés ensemble et entourés de ruban adhésif. Interdite : elle chauffe et se défait.
> Borne automatique, Boîte de dérivation
@Serrage|couple de serrage,serrer au couple,mauvais serrage
= La force avec laquelle on visse une borne. Trop peu, elle chauffe. Trop, elle casse le fil.
? Le fabricant donne la valeur en newtons-mètres (N·m). Un tournevis dynamométrique la respecte.
* Disjoncteur modulaire : environ 2 N·m, à lire sur l'appareil
! On tire sur chaque fil après serrage. C'est le contrôle le plus simple et le plus oublié.
> Effet Joule, Embout de câblage, Caméra thermique
: an:contactmauvais ap:dyna fi:f_trente2 tp:dep3
@Embout de câblage|embout,embouts,°cosse
= Le petit manchon serti au bout d'un fil souple, pour que tous les brins restent sous la vis.
? Sa couleur donne sa section. On le sertit avec la pince prévue, pas avec une pince coupante.
> Âme, H07V-K, Sertissage
@Sertissage|sertir
= Écraser un manchon ou un connecteur sur un fil, avec une pince calibrée, pour faire un contact définitif.
> Embout de câblage, RJ45
@Dénudage|dénuder,°dénudé
= Retirer l'isolant au bout d'un fil sans toucher au cuivre.
! Une entaille dans l'âme massive, et le fil casse au premier pliage. Trop dénudé, du cuivre dépasse de la borne.
> Serrage, Âme
: an:connexion
@Bornier|borniers,barrette à bornes
= Une rangée de bornes numérotées, où les câbles de l'extérieur rejoignent ceux de l'armoire ou du tableau.
> Repérage, Bornier de terre
@Presse-étoupe|°PE filetée
= L'écrou qui serre le câble à l'entrée d'un boîtier : il tient l'eau dehors et empêche d'arracher le câble.
! Un trou pour un câble. Un trou sans presse-étoupe annule l'indice IP du boîtier.
> IP, U1000 R2V
@Tenue au feu|CR1,résistant au feu,°coupe-feu
= Un câble CR1 continue de fonctionner pendant un incendie : alarme, désenfumage, éclairage de secours.
? Le mur coupe-feu, lui, doit retrouver sa résistance après le passage du câble : on rebouche avec un produit prévu pour, et une étiquette.
~ Câble courant : au mieux, il ne propage pas la flamme.
> ERP, BAES
: fi:c_feu
@Fil en tissu|fils en tissu,isolant en tissu
= Le vieux fil isolé au coton et au caoutchouc, d'avant les années 60.
? Le caoutchouc sèche et tombe en poussière dès qu'on le plie. Souvent sans terre.
! On ne reprend pas un tel circuit : on le remplace.
> Mise en sécurité, Isolant
: fi:c_tissu
`
);
dico(
  'ecl',
  `
@Interrupteur|°inter
= La commande qui ouvre ou ferme le circuit d'une lampe et reste dans sa position.
? Il coupe toujours la phase. Le neutre et la terre vont directement à la lampe.
* Hauteur : entre 0,90 et 1,30 m du sol
* À l'entrée de la pièce, côté poignée
! S'il coupe le neutre, la lampe s'éteint mais la douille reste à 230 V.
! Lampe éteinte ne veut pas dire circuit coupé : pour changer un luminaire, on coupe au tableau.
~ Bouton-poussoir : il ne reste pas enfoncé.
> Simple allumage, Phase, Retour de lampe, Bouton-poussoir
: an:simple
@Simple allumage
= Un interrupteur, une lampe (ou plusieurs ensemble). Le montage de base.
? La phase va à l'interrupteur, en repart par le retour jusqu'à la lampe. Le neutre et la terre vont droit à la lampe.
* Entre l'interrupteur et la boîte : 2 fils
> Interrupteur, Retour de lampe, Double allumage
: an:simple fi:c_lampe
@Retour de lampe|°retour,fil de retour
= Le fil qui va de l'interrupteur à la lampe. Il n'est sous tension que quand c'est allumé.
? On lui donne une autre couleur que la phase, jamais bleu, pour s'y retrouver.
> Phase, Interrupteur
: an:simple
@Double allumage
= Deux interrupteurs côte à côte qui commandent chacun leurs lampes.
? Une seule phase arrive et se partage, deux retours repartent.
> Simple allumage
: an:double
@Va-et-vient
= Deux interrupteurs qui commandent la même lampe, de deux endroits.
? Entre eux, deux fils : les navettes. La phase arrive sur l'un, le retour part de l'autre. Quand les deux sont sur la même navette, la lampe s'allume.
! Un circuit d'un étage, un autre au rez-de-chaussée, et on croise les neutres : le différentiel tombe.
! Le commun mélangé avec une navette : la lampe ne s'allume que dans une position sur deux.
> Navette, Permutateur, Télérupteur
: an:vv fi:f_vv fi:c_vv tp:ins2
@Navette|navettes
= Les deux fils qui relient les deux interrupteurs d'un va-et-vient.
? L'un des deux est toujours sous tension, même lampe éteinte.
> Va-et-vient, Permutateur
: an:vv
@Permutateur
= L'interrupteur du milieu : il croise les deux navettes et ajoute un troisième point de commande.
? On peut en mettre plusieurs à la suite. À partir de trois ou quatre points, le télérupteur devient plus simple.
> Va-et-vient, Télérupteur
: an:permut
@Télérupteur
= Un relais qui change d'état à chaque impulsion : un appui allume, l'appui suivant éteint.
? Tous les boutons-poussoirs sont en parallèle sur sa bobine. On en met autant qu'on veut, avec du fil fin en commande.
* Bobine : bornes A1 et A2. Contact : bornes 1 et 2
! Un poussoir coincé laisse la bobine alimentée : elle chauffe et grille.
~ Minuterie : elle s'éteint toute seule.
> Bouton-poussoir, Minuterie, Bobine
: an:telerupteur fi:f_teleru fi:f_poussoir tp:con3
@Bouton-poussoir|bouton poussoir,poussoir,BP
= Un bouton qui ne ferme le contact que pendant l'appui.
? Il commande un télérupteur, une minuterie, une sonnette, un contacteur.
~ Interrupteur : il garde sa position.
> Télérupteur, Contact NO
: an:telerupteur
@Minuterie
= Le relais qui allume pour une durée réglée, puis éteint : cages d'escalier, caves, parkings.
> Télérupteur, Détecteur de mouvement
: an:minuterie
@Détecteur de mouvement|détecteur de présence,détecteur infrarouge
= La commande qui allume quand quelqu'un passe.
? Il voit bouger une source de chaleur, à travers une petite lentille à facettes. Il a trois réglages : distance, durée, luminosité.
! Il voit mieux quand on passe devant lui que quand on marche droit dessus.
! Une vitre l'aveugle, un radiateur ou un arbre au vent le déclenche.
~ Détecteur de présence : plus sensible, il garde la lumière pour quelqu'un assis qui bouge à peine.
> Minuterie, Interrupteur crépusculaire
: an:detecteur fi:f_detecteur
@Interrupteur crépusculaire|crépusculaire
= Il allume quand la nuit tombe, éteint quand le jour revient.
! La cellule ne doit pas voir la lampe qu'elle commande : elle clignoterait sans fin.
> Détecteur de mouvement, Horloge
@°Horloge|interrupteur horaire,horloge programmable,programmateur
= Le module du tableau qui ferme un contact à l'heure voulue.
> Contacteur, Interrupteur crépusculaire
@Variateur|variateur de lumière,gradateur
= La commande qui règle l'intensité d'une lampe.
? Il découpe un morceau de chaque vague de courant. La lampe reçoit moins, elle éclaire moins.
! Il faut une ampoule marquée « dimmable » et un variateur prévu pour LED. Sinon : papillotement, ronflement, panne.
~ Variateur de fréquence : pour les moteurs.
> LED, Charge minimale
: fi:f_variateur
@Charge minimale
= La puissance la plus basse avec laquelle un variateur ou un détecteur marche bien.
? Conçus pour des ampoules de 60 W, beaucoup se perdent avec 5 W de LED : ils clignotent ou n'éteignent pas tout à fait.
> Variateur, LED
: an:ledfantome
@LED|lampe LED,ampoule LED,ampoules LED
= Une diode qui éclaire. Dix fois moins gourmande qu'une ampoule à filament.
? Elle marche en continu, très basse tension. L'électronique qui adapte le 230 V est dans le culot, ou à part : c'est le driver.
* Environ 80 à 120 lumens par watt
! Son courant normal est minuscule, mais son appel au démarrage est fort.
! Une LED qui luit éteinte reçoit un petit courant de couplage : souvent un neutre et une phase inversés, ou de longs fils côte à côte.
> Driver, Lumen, Température de couleur, Variateur
: an:ledfantome fi:f_luit
@Driver|alimentation LED,°transformateur LED
= Le boîtier qui transforme le 230 V en courant continu réglé pour des LED.
? Certains donnent une tension fixe (12 ou 24 V) pour des rubans, d'autres un courant fixe (350, 700 mA) pour des spots.
! Six spots éteints d'un coup : ce sont rarement six LED mortes. C'est le driver.
> LED, TBTS
: fi:f_spots
@Lumen|flux lumineux,lumens,lm
= La quantité de lumière qui sort d'une lampe.
* Ampoule LED de 8 W : environ 800 lumens, comme l'ancienne 60 W
~ Watt : ce qu'elle consomme. ~ Lux : ce qui arrive sur la table.
> Lux, Efficacité lumineuse
: an:lumens
@Lux|éclairement,lx
= La lumière qui arrive sur une surface : 1 lux, c'est 1 lumen par mètre carré.
* Bureau : 500 lux
* Couloir : 100 lux
* Plein soleil : 100 000 lux
> Lumen, Luxmètre
: an:lumens an:combienlux ap:lux tp:pla4
@Luxmètre
= L'appareil qui mesure l'éclairement. On le pose sur le plan de travail, sans se mettre dans la lumière.
> Lux
: ap:lux
@Efficacité lumineuse
= Les lumens obtenus pour chaque watt : lm ÷ W.
* Ampoule à filament : 12
* LED : 80 à 150
> LED, Lumen
@Température de couleur|°kelvin,blanc chaud,blanc froid
= La teinte du blanc, en kelvins (K). Plus le nombre est haut, plus la lumière est froide.
* 2 700 K : chaud, salon et chambre
* 4 000 K : neutre, cuisine et bureau
* 6 500 K : lumière du jour
! Mélanger 2 700 et 4 000 K dans la même pièce se voit tout de suite.
> IRC, LED
@IRC|indice de rendu des couleurs
= La fidélité des couleurs sous une lampe, sur 100.
* Logement : 80 au moins
* Cuisine, salle de bains, atelier de peinture : 90 et plus
> Température de couleur
@Douille|culot,E27,GU10,E14,B22
= La pièce qui reçoit l'ampoule. Le culot est la partie de l'ampoule qui s'y met.
* E27 : grosse vis. E14 : petite vis. B22 : baïonnette. GU10 : spot 230 V à deux ergots
! Sur une douille à vis, la phase va au plot du fond, le neutre à la partie filetée, celle qu'on peut toucher.
> DCL, Luminaire
@Luminaire
= L'appareil d'éclairage complet : le support, la douille ou les LED, et le raccordement.
! Un triangle avec un F barré ou un symbole d'isolant barré : pas de laine de verre dessus.
> DCL, Spot encastré
@DCL|dispositif de connexion pour luminaire
= La prise de courant du plafond : on y clipse un luminaire sans toucher aux fils.
? Une boîte avec un socle, une fiche, et un piton pour suspendre.
* Le piton d'une boîte de plafond supporte 25 kg
! Au-delà de 25 kg, le lustre se fixe à la structure, pas à la boîte.
> Luminaire, Douille
: fi:c_lustre
@Spot encastré|spots encastrés
= Un petit luminaire logé dans le faux plafond.
! Couvert de laine isolante, il surchauffe. On prend un modèle prévu pour, ou une cloche de protection.
> Luminaire, Driver, Volume de dégagement
: fi:c_spots tp:ren4
@Volume de dégagement|cloche de protection
= L'espace libre autour d'un spot, gardé par une cloche, pour que l'isolant ne le touche pas.
> Spot encastré
: fi:c_spots
@Prise commandée|prises commandées
= Une prise allumée par un interrupteur, pour une lampe posée.
* Deux prises commandées au plus par interrupteur, sinon télérupteur, contacteur ou équivalent
> Interrupteur, Prise de courant
@BAES|bloc autonome d'éclairage de sécurité,éclairage de sécurité,bloc de secours
= Le petit boîtier vert à batterie qui montre la sortie quand le courant tombe.
* Il doit tenir une heure
? Dès que l'éclairage normal disparaît, il s'allume seul. On le teste régulièrement.
> ERP, Batterie
`
);
