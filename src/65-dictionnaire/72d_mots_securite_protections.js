/** Dictionnaire : la sécurité des personnes, puis les protections et le tableau. */
dico(
  'secu',
  `
@Électrisation
= Le passage du courant dans le corps. On peut s'en sortir avec un picotement, une brûlure, ou un cœur abîmé.
? Le corps vaut 1 000 à 2 000 Ω, moins s'il est mouillé. Sous 230 V, cela fait plus de 100 mA.
* 0,5 mA : on le sent
* 10 mA : la main se crispe, on ne peut plus lâcher
* 30 mA : la respiration se bloque
* 75 mA : le cœur peut se dérégler
! Même sans douleur après coup, on consulte : un trouble du cœur peut apparaître plus tard.
~ Électrocution : l'électrisation qui tue.
> Électrocution, Fibrillation, Contact direct, Différentiel
: an:seuils an:secours tp:secu4
@Électrocution
= Une électrisation mortelle.
+ Dire « je me suis électrocuté » et pouvoir le raconter est donc une erreur de mot : on a été électrisé.
> Électrisation, Fibrillation
: an:seuils
@Fibrillation|fibrillation ventriculaire
= Le cœur tremble au lieu de battre. Le sang ne circule plus.
? Un courant de 75 mA pendant une seconde peut la déclencher. Seul un défibrillateur remet le cœur en ordre.
+ En attendant : alerter le 15 ou le 112, masser, faire chercher le défibrillateur.
> DAE, Électrisation
: an:secours tp:secu4
@Contact direct
= Toucher une pièce normalement sous tension : fil dénudé, borne, douille.
? La protection, c'est d'empêcher d'y accéder : isolant, capot, prise à éclips. Le 30 mA vient en secours.
! Entre phase et neutre, le différentiel ne voit rien : le courant revient normalement, à travers toi.
~ Contact indirect : toucher une carcasse devenue vivante par accident.
> Contact indirect, IP, Différentiel
: an:contacts
@Contact indirect
= Toucher une masse métallique mise sous tension par un défaut.
? La carcasse du lave-linge touche la phase. Avec la terre, le courant y file et le différentiel coupe avant qu'on la touche. Sans terre, elle attend quelqu'un.
+ Protection : fil de terre + différentiel, ou appareil de classe II.
> Contact direct, Masse, Défaut d'isolement, Classe II
: an:contacts an:terre fi:f_picote
@°Masse|masse métallique,masses métalliques,à la masse,les masses,des masses,mise à la masse
= La partie métallique d'un appareil qu'on peut toucher, normalement hors tension : carcasse, porte, châssis.
? Elle doit être reliée à la terre, sauf en classe II.
~ Neutre : lui, c'est un conducteur actif. La masse ne doit jamais porter de courant.
~ Élément conducteur : tuyau, charpente, baignoire. Ils ne font pas partie de l'électricité mais peuvent amener une tension.
> Contact indirect, Conducteur de protection, Classe I
@Défaut d'isolement|défaut à la terre,défaut à la masse
= Une phase qui touche une masse, ou un isolant qui fuit : le courant part vers la terre au lieu de revenir par le neutre.
? Humidité, isolant pincé, résistance de chauffe-eau percée, câble mordu.
+ C'est le différentiel qui coupe. Le disjoncteur, lui, ne remarque rien.
~ Court-circuit : entre deux conducteurs actifs, courant énorme.
> Différentiel, Résistance d'isolement, Courant de fuite
: an:fuite fi:f_lavelinge fi:f_pluie
@Courant de fuite|fuite à la terre,fuite de courant,fuites à la terre
= Le petit courant qui part vers la terre au lieu de revenir par le neutre.
? Une partie est normale : les filtres des appareils électroniques en envoient toujours un peu.
* Un 30 mA coupe entre 15 et 30 mA
> Fuites cumulées, Pince de fuite, Défaut d'isolement
: an:fuite
@Habilitation|habilitation électrique,habilitations électriques
= Le titre par lequel l'employeur reconnaît qu'une personne sait travailler sans danger près de l'électricité, après une formation.
? Le premier caractère donne le domaine (B : basse tension, H : haute tension), le second le rôle (0, 1, 2, C, R, S), puis les lettres en plus (V : voisinage, T : sous tension, N : nettoyage, X : spécial).
* Recyclage conseillé : tous les 3 ans
! Changer d'employeur annule le titre : c'est au nouvel employeur de le délivrer.
! Un diplôme n'habilite pas. Une habilitation ne prouve pas le métier non plus.
> B1V, BR, BC, B0, NF C 18-510
: an:habil
@NF C 18-510
= La norme de la sécurité : comment travailler sur ou près d'une installation électrique.
~ NF C 15-100 : elle dit comment construire l'installation.
> Habilitation, Consignation, Zone de voisinage
@B0|H0,H0V,B0V
= Non électricien qui travaille dans un local électrique ou tout près : peintre, maçon.
! Il ne touche à aucun équipement électrique. Il reste où on lui a dit de rester.
> Habilitation, Zone de voisinage
: an:habil
@B1V|B1,exécutant électricien
= Exécutant : il fait des travaux électriques hors tension, au voisinage de pièces nues grâce au V, sous les ordres d'un chargé de travaux.
> B2V, Habilitation, Zone de voisinage
: an:habil
@B2V|B2,chargé de travaux
= Chargé de travaux : il organise le chantier et veille sur les exécutants.
> B1V, BC
: an:habil
@BR|chargé d'intervention
= Chargé d'intervention générale : dépannage, mesures, réglages, mise en service, raccordements. L'habilitation du dépanneur.
? Il peut couper et consigner pour lui-même, sur un petit circuit.
* Limites habituelles : 400 V, circuit protégé à 63 A au plus en alternatif
~ BS : il remplace à l'identique, hors tension, sans dépanner.
> BS, BC, Habilitation
: an:habil
@BS
= Chargé d'intervention élémentaire : changer une lampe, un fusible, une prise ou un interrupteur, hors tension.
* Circuit de 32 A au plus, 400 V au plus
! Il ne cherche pas les pannes et ne réarme pas un différentiel sans savoir pourquoi il a sauté.
> BR, Habilitation
@BC|chargé de consignation
= Chargé de consignation : il met l'installation en sécurité pour les autres, et délivre l'attestation.
> Consignation, BR
: an:consigne
@BE|BE Essai,BE Mesure,BE Vérification
= Opérations particulières : essais, mesures, vérifications, manœuvres, selon le mot qui suit les lettres.
> Habilitation, BR
@Consignation|consigner,°consigné
= Rendre une installation sûre avant d'y travailler, et empêcher que quelqu'un la remette sous tension.
? Dans l'ordre : séparer, condamner avec un cadenas, identifier, vérifier l'absence de tension, et mettre à la terre et en court-circuit quand c'est demandé.
? L'étiquette dit qui travaille, depuis quand, et où le joindre. La clé reste dans la poche de celui qui travaille.
! Couper un interrupteur n'est pas consigner. Prévenir les gens de la maison non plus.
! Si on s'est trompé de disjoncteur, seul le VAT le dira.
~ Mise hors tension : simple coupure, sans cadenas ni preuve.
> VAT, Condamnation, MALT-CC, Séparation
: an:consigne cs:0 to:t-cons
@Séparation|°séparer
= Première étape de la consignation : couper tous les conducteurs actifs avec un appareil fait pour isoler, neutre compris.
? Un disjoncteur Ph+N ouvre les deux. Un interrupteur de lumière ne coupe que la phase : il ne sépare pas.
> Consignation, Sectionnement
@Condamnation|condamner,cadenas de consignation
= Bloquer l'appareil en position ouverte, avec un cadenas et une pancarte.
? Sur un disjoncteur modulaire, on ajoute un petit accessoire de verrouillage.
! Un ruban adhésif sur le levier n'est pas une condamnation.
> Consignation, Séparation
: an:consigne
@MALT-CC|mise à la terre et en court-circuit
= Relier ensemble et à la terre les conducteurs coupés, avec un dispositif prévu pour.
? Si le courant revient par erreur, il fait un court-circuit et la protection coupe, au lieu de passer par l'électricien.
+ Obligatoire en haute tension. En basse tension : quand un retour de courant ou une tension induite est possible.
> Consignation, VAT
@Zone de voisinage|voisinage,distance de voisinage,zone d'environnement
= L'espace autour d'une pièce nue sous tension où un geste de trop fait toucher.
* En basse tension : jusqu'à 30 cm
! On y entre avec une habilitation V, des gants, un écran, et après avoir posé une nappe isolante si on peut.
> Habilitation, Nappe isolante, NF C 18-510
@EPI|équipement de protection individuelle,équipements de protection individuelle
= Ce que tu portes sur toi : gants isolants, écran facial, chaussures de sécurité, casque, lunettes.
? Les gants isolants portent une classe selon la tension. On les contrôle avant chaque usage : on les gonfle, et on cherche un trou.
* Gants de classe 00 : 500 V. Classe 0 : 1 000 V
! Des gants de manutention n'isolent pas.
~ EPC : la protection qui sert à tout le monde. Elle passe avant.
> EPC, Arc électrique, Gants isolants
: an:epi an:prevention
@Gants isolants
= Des gants en latex épais, testés pour une tension, avec un double triangle et une classe imprimés dessus.
? On porte souvent des sur-gants en cuir pour qu'ils ne se percent pas.
* Classe 00 : jusqu'à 500 V. Classe 0 : jusqu'à 1 000 V
! Date dépassée, fissure ou trou : poubelle.
> EPI, VAT
: an:epi
@EPC|équipement de protection collective,équipements de protection collective
= Ce qui protège tout le monde à la fois : balisage, garde-corps, nappe isolante, capot, aspiration des poussières.
> EPI, Nappe isolante, Balisage
: an:prevention
@Nappe isolante
= Une feuille souple isolante, posée et pincée sur les pièces restées sous tension à côté de la zone de travail.
> EPC, Zone de voisinage
@Balisage
= Rubans, cônes, panneaux qui délimitent la zone dangereuse et empêchent d'entrer.
> EPC, Consignation
@Arc électrique|arc flash,°amorçage
= Le courant qui saute dans l'air entre deux pièces : une flamme de plusieurs milliers de degrés.
? L'air chaud devient conducteur, et l'arc s'entretient. Il brûle, aveugle, projette du métal fondu.
+ On le provoque avec un outil qui glisse entre deux barres, ou en débranchant sous charge.
! Écran facial et vêtements couvrants, même pour « juste regarder » dans un tableau ouvert sous tension.
> EPI, Pouvoir de coupure, Court-circuit
: an:arcflash
@Triangle du feu
= Les trois conditions d'un incendie : un combustible, de l'oxygène, une source de chaleur. On en retire une, le feu s'arrête.
> Extincteur CO₂
@Extincteur CO₂|extincteur
= L'extincteur des feux d'origine électrique : le gaz étouffe la flamme et ne conduit pas.
! On coupe le courant d'abord, si c'est possible sans danger. Jamais d'eau sur une installation sous tension.
> Triangle du feu
@DAE|défibrillateur
= Le défibrillateur automatisé : il analyse le cœur et dit lui-même s'il faut envoyer un choc. Tout le monde a le droit de s'en servir.
> Fibrillation, PLS
: an:secours
@PLS|position latérale de sécurité
= Coucher sur le côté une personne inconsciente qui respire, pour qu'elle ne s'étouffe pas.
! Avec un accident électrique, on coupe le courant avant de toucher la victime.
> DAE, SST
: an:secours
@SST|sauveteur secouriste du travail
= Un salarié formé aux premiers secours dans l'entreprise.
> PLS, DAE
@UL|tension limite de contact
= La tension de contact qu'on accepte sans danger de mort : 50 V en alternatif.
? Dans les endroits très humides, on descend à 25 V, et à 12 V dans l'eau.
* Avec un appareil de tête de 500 mA : 50 ÷ 0,5 = 100 Ω, d'où la limite de la prise de terre
> Prise de terre, TBTS, Régime TT
: an:defauttt
@Plan de prévention
= Le document écrit entre une entreprise qui vient travailler et celle qui l'accueille : les risques de chacun et les mesures prises.
> DUERP, Permis de feu
@Permis de feu
= L'autorisation écrite avant de souder, meuler ou découper là où un incendie peut partir.
> Plan de prévention, Triangle du feu
@DUERP|document unique
= Le document où l'employeur liste tous les risques de l'entreprise et ce qu'il fait pour les réduire.
> Plan de prévention, Droit de retrait
@Droit de retrait
= Le droit d'arrêter le travail et de s'éloigner face à un danger grave et immédiat, en prévenant l'employeur.
> DUERP
@Amiante
= Un isolant très utilisé avant son interdiction, le 1er janvier 1997 en France. Ses fibres provoquent des cancers.
? Dalles de sol, colles, plaques ondulées, conduits, joints, cartons derrière les vieux tableaux.
! Un bâtiment d'avant juillet 1997 : on demande le repérage avant de percer. Sans formation, on ne touche pas.
> Saignée, EPI
: fi:c_amiante
`
);
dico(
  'prot',
  `
@Disjoncteur|disjoncteur magnétothermique,disjoncteurs divisionnaires,disjoncteur divisionnaire
= L'appareil qui protège les fils d'un circuit : il coupe quand le courant est trop fort, et se réarme à la main.
? Deux détecteurs dedans. Le bilame chauffe et se courbe : c'est la protection lente, contre la surcharge. La bobine tire d'un coup : c'est la protection rapide, contre le court-circuit.
? Une chambre avec des ailettes étouffe l'arc au moment où les contacts s'ouvrent.
+ Il se choisit d'après le fil, pas d'après l'appareil branché.
* 1,5 mm² : 16 A au plus
* 2,5 mm² : 20 A au plus
* 4 mm² : 25 A. 6 mm² : 32 A
! Il ne protège pas les personnes : 30 mA à travers le corps, il ne les voit pas.
~ Différentiel : il compare l'aller et le retour, et protège les personnes.
> Calibre, Thermique, Magnétique, Courbe de déclenchement, Pouvoir de coupure
: an:disjoncteur an:troiscauses tp:tab1
@Différentiel|DDR,°30 mA,°IΔn,dispositif différentiel,différentiels 30 mA,différentiel 30 mA,dispositif différentiel à courant résiduel
= L'appareil qui coupe quand du courant s'échappe vers la terre. C'est lui qui sauve les gens.
? Phase et neutre passent dans un anneau de fer. Si l'aller et le retour sont égaux, leurs champs s'annulent. S'il manque quelques milliampères, l'anneau le sent et ouvre les contacts.
* Pour les personnes : 30 mA
* Il coupe entre 15 et 30 mA, en moins de 300 ms à 30 mA
* Au moins deux par logement
! Il ne voit ni une surcharge, ni un court-circuit, ni quelqu'un qui touche la phase et le neutre à la fois.
! Le bouton test se presse régulièrement : tous les mois chez beaucoup de fabricants.
~ Disjoncteur : il protège les fils contre un courant trop fort.
> Interrupteur différentiel, Type A, Courant de fuite, Neutre croisé, Bouton test
: an:differentiel an:fuite ap:diff
@Interrupteur différentiel|ID,°inter diff
= Le différentiel de tête de rangée : il coupe sur fuite, et s'ouvre à la main. Il ne protège pas contre les surcharges.
? Il protège les personnes sur tous les circuits de sa rangée.
* 8 circuits au plus par appareil
* Calibres : 25, 40 ou 63 A
* Type A pour la plaque, le lave-linge et la recharge du véhicule ; AC ou A pour le reste
! Son calibre dit ce que ses contacts supportent. S'il est trop faible pour la rangée, il chauffe sans jamais couper.
~ Disjoncteur différentiel : les deux fonctions dans un seul appareil, pour un seul circuit.
> Différentiel, Disjoncteur différentiel, Règle de l'aval, Type A
: an:calibreid an:deuxdiff
@Disjoncteur différentiel|DD
= Un disjoncteur et un différentiel dans le même boîtier : fuite, surcharge et court-circuit.
+ Pratique pour un circuit seul : congélateur, borne de recharge, alimentation d'un abri de jardin. Une panne ailleurs ne le coupe pas.
> Interrupteur différentiel, Disjoncteur, Sélectivité
: fi:f_congelo
@Type A|différentiel de type A,différentiel type A
= Un différentiel qui voit aussi les fuites hachées par l'électronique (courant continu pulsé).
+ Obligatoire pour la plaque de cuisson, le lave-linge et la recharge du véhicule.
~ Type AC : il ne voit que les fuites alternatives.
~ Type F ou HI : comme le A, mais plus résistant aux déclenchements pour rien. Conseillé pour un congélateur ou l'informatique.
~ Type B : il voit aussi le continu lisse. Certaines bornes et certains onduleurs l'exigent.
> Différentiel, Type AC, Type B
: an:typesdiff tp:tab2
@Type AC|différentiel de type AC,différentiel type AC
= Le différentiel de base : il réagit aux fuites alternatives.
! Une fuite avec du continu peut aimanter son anneau et le rendre sourd à toutes les autres.
> Type A, Différentiel
: an:typesdiff tp:tab2
@Type B|différentiel de type B,différentiel type B
= Le différentiel qui voit toutes les fuites, même le courant continu lisse. Cher, réservé aux cas qui le demandent.
? Beaucoup de bornes surveillent elles-mêmes le continu (6 mA) : un type A suffit alors.
> Type A, Borne de recharge
: an:typesdiff tp:tab2
@Type F|type HI,type Hpi,type SI,°haute immunité
= Un type A renforcé, qui supporte mieux les petites perturbations et les fuites brèves.
+ On le choisit là où une coupure pour rien coûte cher : congélateur, alarme, informatique.
> Type A, Fuites cumulées
: fi:f_congelo
@Bouton test
= Le bouton T du différentiel. Il crée une vraie petite fuite dans l'appareil, qui doit le faire tomber.
? S'il ne tombe pas alors qu'il y a du courant, l'appareil est mort : on le remplace.
! Il prouve que le mécanisme marche. Il ne prouve pas que la terre est bonne.
> Différentiel
: fi:f_idhs
@°Magnétique|partie magnétique,bobine magnétique,déclencheur magnétique,protection magnétique,déclenchement magnétique
= La partie rapide du disjoncteur : une bobine qui tire le mécanisme en quelques millièmes de seconde lors d'un court-circuit.
* Courbe B : entre 3 et 5 fois le calibre
* Courbe C : entre 5 et 10 fois
* Courbe D : entre 10 et 20 fois
> Thermique, Courbe de déclenchement, Court-circuit
: an:disjoncteur an:courbes
@°Thermique|partie thermique,le thermique,déclencheur thermique,protection thermique,déclenchement thermique,bilame
= La partie lente du disjoncteur : une lame de deux métaux qui se courbe en chauffant, et finit par décrocher.
? Plus la surcharge est forte, plus elle agit vite. Juste après, il faut attendre qu'elle refroidisse pour réarmer.
! Un disjoncteur serré entre deux autres très chargés chauffe et peut couper un peu trop tôt.
> Magnétique, Surcharge, Relais thermique
: an:disjoncteur
@Courbe de déclenchement|courbe C,courbe B,courbe D,courbes B
= Ce qui dit à partir de quel courant le disjoncteur coupe tout de suite.
? On la choisit selon l'appel de courant de ce qu'on branche.
* B : longues lignes, prises sans moteur
* C : usage courant dans le logement
* D : moteurs, transformateurs
! Sur une ligne très longue, le court-circuit peut être trop faible pour le magnétique d'une courbe C. On passe en B, ou on grossit le fil.
> Magnétique, Appel de courant, Calibre
: an:courbes tp:pla5
@Calibre|courant assigné,courant nominal
= Le courant que l'appareil laisse passer sans limite de temps. Il est écrit dessus : 16 A, 20 A, 32 A.
? Règle d'or : courant de l'appareil ≤ calibre ≤ courant admissible du fil.
! Changer un 16 pour un 20 sans changer le fil de 1,5 mm² : c'est l'isolant qui sert de fusible.
> Disjoncteur, Section, Surcharge
: an:courbes tp:ins3
@Pouvoir de coupure
= Le plus gros court-circuit qu'un disjoncteur sait couper sans exploser. Il est écrit dans un rectangle : 3000, 4500, 6000.
? Il doit être au moins égal au court-circuit possible à cet endroit. Plus on est près du transformateur, plus il est fort.
* Logement : 3 000 A au minimum pour les disjoncteurs du tableau
* Industrie, près du transformateur : 25 kA et plus
> Court-circuit, Arc électrique
: an:troiscauses
@Fusible|cartouche fusible,cartouches fusibles
= Un fil calibré qui fond avant les autres, dans une petite cartouche.
? Simple, très rapide, et capable de couper d'énormes courants. Mais il ne sert qu'une fois.
* gG : usage général, surcharge et court-circuit
* aM : accompagnement moteur, court-circuit seulement
! Jamais de papier d'aluminium ni de fil de cuivre à la place. Jamais un calibre plus gros « pour que ça tienne ».
> Fusible aM, Fusible gG, Disjoncteur
: an:fusible tp:ren1
@Fusible aM
= Le fusible des moteurs : il laisse passer le démarrage et ne fond que sur un court-circuit.
! Seul, il ne protège pas d'une surcharge. Il va toujours avec un relais thermique.
> Relais thermique, Fusible gG
: an:fusible
@Fusible gG
= Le fusible pour tout le reste : il fond sur une surcharge comme sur un court-circuit.
> Fusible, Fusible aM
: an:fusible
@Sélectivité
= Faire en sorte que seule la protection la plus proche du défaut coupe.
? Un court-circuit dans la chambre ne doit éteindre que la chambre. On joue sur les calibres, les courbes et le temps de réaction.
+ Entre différentiels : celui de tête doit être plus lent (type S) et trois fois moins sensible au moins.
! Un disjoncteur de branchement qui tombe pour une panne de lampe : la sélectivité n'est pas assurée.
> AGCP, Disjoncteur, Différentiel
: an:selectivite
@Parafoudre
= L'appareil qui envoie vers la terre les surtensions venues de la foudre, avant qu'elles n'atteignent les appareils.
? En temps normal, il isole. À partir d'une certaine tension, il devient conducteur pendant quelques microsecondes, puis se referme.
* Liaisons au plus court : 50 cm en tout entre phase, parafoudre et terre
* Obligatoire avec un paratonnerre, ou avec une ligne aérienne en zone très orageuse
! Son voyant rouge veut dire qu'il a servi et qu'il est mort : on change la cartouche.
! On le déconnecte avant de mesurer l'isolement.
~ Paratonnerre : il protège le bâtiment, dehors, contre la foudre directe.
> Surtension, Prise de terre
: an:parafoudre fi:f_orage tp:tab4
@Surtension
= Une tension très au-dessus de la normale, pendant un temps très court (foudre) ou plus long (neutre coupé).
* Foudre : plusieurs milliers de volts, quelques microsecondes
* Neutre coupé en triphasé : jusqu'à presque 400 V sur du 230, tant que ça dure
> Parafoudre, Rupture de neutre
: fi:f_orage fi:f_neutretri
@Prise de terre|mise à la terre
= La liaison entre l'installation et le sol. Elle donne au courant de défaut un chemin plus facile que le corps.
? La meilleure est une boucle de cuivre nu enterrée sous les fondations. Sinon, on enfonce des piquets.
* 100 Ω au plus avec un disjoncteur de branchement de 500 mA (50 V ÷ 0,5 A)
* Cuivre nu enterré : 25 mm²
! Le tuyau d'eau n'est pas une prise de terre.
! Sa valeur change : un sol sec ou gelé la fait monter.
> Barrette de terre, Piquet de terre, Conducteur de protection, Liaison équipotentielle
: an:terre fi:f_terre ap:terre fi:c_piquet tp:ren2 tp:mes5
@Piquet de terre|piquet
= Une tige de métal enfoncée à la verticale pour faire la prise de terre quand la boucle n'est pas possible.
? Plus il va profond, plus le sol est humide et meilleur il est. Certains s'emboîtent bout à bout.
+ Si un seul ne suffit pas, on en ajoute un autre, écarté d'au moins sa longueur, relié par du cuivre nu.
> Prise de terre, Telluromètre
: fi:c_piquet
@Barrette de terre|barrette de coupure,barrette de mesure
= La petite barre démontable entre le fil venu du sol et l'installation. Elle s'ouvre pour mesurer.
! Général coupé avant de l'ouvrir. On la referme et on resserre aussitôt après la mesure.
> Prise de terre, Telluromètre
@Conducteur de protection|fil de terre,PE,conducteur de terre,fils de terre
= Le fil vert-jaune : il relie les carcasses métalliques à la terre. En temps normal, rien n'y passe.
? Le jour du défaut, il offre au courant un chemin de moins d'un ohm, et le différentiel coupe.
* Même section que la phase jusqu'à 16 mm²
* Couleur : vert-jaune, et rien d'autre
! Il va à chaque point, même pour une lampe en plastique : la suivante sera peut-être en métal.
! On ne le coupe jamais avec un interrupteur, un fusible ou un disjoncteur.
~ Neutre : le bleu porte le courant en permanence. Le vert-jaune ne sert qu'en cas de défaut.
> Prise de terre, Masse, Code des couleurs, Bornier de terre
: an:terre an:couleurs
@Liaison équipotentielle|équipotentielle,LEP,liaison équipotentielle principale
= Relier entre eux tous les métaux d'un bâtiment, pour qu'il ne puisse pas y avoir de tension entre deux.
? Tuyaux d'eau, de gaz, de chauffage, charpente : tous à la même borne que la terre.
+ La principale se fait à l'entrée du bâtiment. La supplémentaire se fait dans la salle de bains.
> Liaison équipotentielle supplémentaire, Prise de terre
: an:equipot
@Liaison équipotentielle supplémentaire|LES,liaison équipotentielle locale
= Dans la salle de bains, le fil qui relie à la terre tout le métal qu'on peut toucher : tuyaux, radiateur, huisserie, baignoire métallique.
? Mouillé, le corps ne résiste presque plus : quelques volts entre deux robinets suffisent.
* 2,5 mm² si le fil est protégé par un conduit, 4 mm² sinon
> Liaison équipotentielle, Volumes
: an:equipot fi:c_les tp:ins4
@Classe II|double isolation,°classe 2
= Un appareil à double isolation, sans fil de terre. Symbole : un carré dans un carré.
? Même si le premier isolant lâche, le second empêche d'atteindre le métal.
! On ne relie jamais sa carcasse à la terre : on annulerait son principe.
> Classe I, Classe III, Masse
: an:classes
@Classe I|°classe 1
= Un appareil dont la carcasse est métallique et reliée à la terre : lave-linge, four, chauffe-eau.
! Sans terre, il est dangereux dès le premier défaut.
> Classe II, Conducteur de protection
: an:classes
@Classe III|°classe 3
= Un appareil alimenté en très basse tension de sécurité. Symbole : III dans un losange.
> TBTS, Classe II
: an:classes
@IP|indice de protection,IPX4,IP44,IP55,IP65,IP2X,IP20
= Deux chiffres qui disent ce qui peut entrer dans un appareil : le premier pour les solides, le second pour l'eau.
? Un X veut dire « non précisé ».
* 2X : un doigt ne passe pas
* X4 : résiste aux projections d'eau
* X5 : résiste au jet
* X7 : supporte d'être plongé
! Un appareil IP55 percé par le haut, sans presse-étoupe, n'a plus d'indice du tout.
~ IK : la résistance aux chocs, pas à l'eau.
> IK, Volumes, Presse-étoupe
: an:ip
@IK
= La résistance aux chocs, de 00 à 10.
* IK07 : 2 joules, usage courant
* IK10 : 20 joules, contre le vandalisme
> IP
: an:ip
@Contacteur jour-nuit|contacteur jour/nuit,contacteur heures creuses,contacteur HC
= Le relais du tableau qui allume le chauffe-eau quand le compteur annonce les heures creuses.
? Le compteur ferme un petit contact qui alimente une bobine. La bobine colle deux gros contacts qui portent le courant du ballon.
* 0 : arrêt. Auto : suit le compteur. 1 : marche forcée jusqu'aux prochaines heures creuses
* Commande protégée à 2 A, ballon protégé à 20 A
! Un ronflement ou un contacteur brûlant annonce des contacts usés.
> Heures creuses, Chauffe-eau, Contacteur
: an:journuit fi:f_contacteur
@Délesteur|délestage,°délester
= L'appareil qui coupe des circuits non prioritaires quand la maison approche de sa limite, puis les rend.
? Il mesure le courant de l'arrivée, avec une pince ou par la prise du compteur. À l'approche du maximum, il éteint le chauffage ou le chauffe-eau quelques minutes. Personne ne s'en aperçoit : la chaleur reste dans les murs.
? Chaque voie a un rang. La moins importante part la première et revient la dernière.
+ Il évite de payer un abonnement plus gros pour une heure de pointe par jour.
! On ne déleste ni le froid, ni la VMC, ni les alarmes.
~ Contacteur jour-nuit : il suit l'horaire, pas la puissance.
~ Disjoncteur : lui coupe quand c'est déjà trop tard.
> Puissance souscrite, Linky, Fil pilote, TIC
: an:delestage fi:f_ve_19h fi:f_plaqueneuve
@Peigne|peigne horizontal,peigne vertical,peigne d'alimentation
= La barre isolée qui alimente d'un coup tous les disjoncteurs d'une rangée.
? Une dent pour la phase, une pour le neutre. Le vertical relie les interrupteurs différentiels entre eux.
! On pose des capuchons sur les dents coupées ou inutilisées : elles sont sous tension.
! Il faut le peigne de la marque et de la gamme : une dent mal placée serre mal, et chauffe.
> Bornier, Serrage, Tableau électrique
: an:peigne
@Tableau électrique|tableau de répartition,tableau électrique divisionnaire,°tableau
= Le coffret où l'arrivée se divise en circuits, chacun avec sa protection.
? Le chemin : disjoncteur de branchement, interrupteurs différentiels, disjoncteurs, circuits. Du plus général au plus petit.
* Leviers entre 1 m et 1,80 m du sol ; 1,30 m au plus dans un logement adapté
* Au moins 20 % de place libre
! Chaque circuit porte un repère lisible par le client, pas seulement un numéro.
> ETEL, Interrupteur différentiel, Peigne, Repérage, Réserve
: an:tableau an:etel to:t-tab
@°Module|modules modulaires,appareil modulaire
= L'unité de largeur au tableau : environ 18 mm.
* Disjoncteur Ph+N : 1 module
* Interrupteur différentiel 2 pôles : 2 modules
* Télérupteur : 1 module
+ Un coffret de 3 rangées de 13 a 39 places. On en garde un cinquième pour plus tard.
> Rail DIN, Réserve
@Rail DIN|rail oméga
= Le rail métallique de 35 mm où se clipsent tous les appareils modulaires.
> Module, Tableau électrique
@°Réserve|réserve de 20 %,20 % de réserve
= Les places libres gardées dans le tableau : au moins 20 %.
? Un jour, il y aura une borne, une climatisation, un volet de plus.
> Tableau électrique, Module
@Bornier de terre
= La barrette du tableau où arrivent tous les vert-jaune.
! Un fil par trou, bien serré. On n'enlève jamais le fil principal d'une installation en service.
> Conducteur de protection, Bornier
@Neutre croisé|neutres croisés,neutre baladeur
= Le neutre d'un circuit branché sous un autre différentiel que sa phase.
? L'aller passe par le premier différentiel, le retour par le second. Chacun croit à une fuite, et tout tombe dès qu'on allume.
+ On le retrouve en débranchant les neutres un par un, circuit coupé.
> Différentiel, Neutre, Va-et-vient
: an:neutre fi:f_neutres tp:tab3
@Règle de l'amont
= Une des deux façons de choisir le calibre d'un interrupteur différentiel : au moins égal au réglage du disjoncteur de branchement.
+ La plus simple : avec un branchement réglé à 60 A, on met du 63 A partout, sans autre calcul.
~ Règle de l'aval : on additionne ce qu'il y a dessous.
> Règle de l'aval, Interrupteur différentiel, AGCP
: an:calibreid
@Règle de l'aval
= L'autre façon : additionner les disjoncteurs placés dessous, en comptant à moitié ceux qui ne marchent pas en continu.
? Chauffage, chauffe-eau et recharge de véhicule comptent en entier. Le reste compte pour moitié.
* Chauffe-eau 20 A + trois circuits de 16 A : 20 + 24 = 44 A, donc un 63 A
> Règle de l'amont, Interrupteur différentiel
: an:calibreid
@Sectionnement|sectionneur,pouvoir de sectionnement
= La fonction qui isole vraiment une installation : les contacts sont assez écartés pour travailler derrière en sécurité.
! Un sectionneur ne s'ouvre jamais sous charge : pas de chambre d'extinction, donc un arc dans la main.
~ Interrupteur : il coupe un courant normal, sans forcément garantir l'isolement.
> Séparation, Interrupteur-sectionneur, Consignation
@Interrupteur-sectionneur
= Un interrupteur qui sait couper en charge et garantit ensuite l'isolement. Souvent en tête d'armoire ou près d'un moteur.
> Sectionnement
@Coupure d'urgence|°coup de poing
= La commande qui met une installation hors tension d'un seul geste, rapide et facile à trouver.
+ Dans un logement, c'est le disjoncteur de branchement qui joue ce rôle, s'il est accessible dans le logement ; sinon on ajoute un interrupteur.
> AGCP, Arrêt d'urgence
`
);
