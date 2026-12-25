/** Dictionnaire : mise en service, dépannage, puis énergie, solaire et recharge, puis le chantier et le métier. */
dico(
  'dep',
  `
@Mise en service
= Le moment où l'installation neuve reçoit le courant pour la première fois, après tous les essais.
? D'abord hors tension : on regarde, on teste la continuité de la terre, on mesure l'isolement. Ensuite sous tension : polarité, tensions, différentiels, fonctionnement.
! Un essai raté arrête tout : on répare, et on recommence l'essai.
> Autocontrôle, PV d'essais, Consuel
: an:essais fi:c_final
@Autocontrôle|auto-contrôle
= La vérification de son propre travail, liste en main, avant de le livrer.
? On tire sur chaque fil, on relit chaque repère, on compare au schéma.
> Mise en service, PV d'essais
@PV d'essais|procès-verbal d'essais,fiche d'essais
= La feuille où l'on note chaque mesure, l'appareil utilisé, la date et la signature.
+ Elle protège tout le monde le jour où une question se pose. Elle sert aussi de point de comparaison des années plus tard.
> Mise en service, DOE
@Maintenance préventive|maintenance systématique,maintenance conditionnelle,entretien préventif
= Intervenir avant la panne.
? Systématique : à date fixe, comme une vidange. Conditionnelle : quand une mesure le dit, comme une borne plus chaude que les autres.
> Maintenance corrective, Caméra thermique
: an:typesmaint
@Maintenance corrective|maintenance curative,maintenance palliative
= Intervenir après la panne. Palliative : une solution provisoire pour repartir. Curative : la vraie réparation.
! Un provisoire se note et se date, sinon il devient définitif.
> Maintenance préventive, Dépannage
: an:typesmaint
@Dépannage|°dépanner
= Retrouver pourquoi ça ne marche plus, et remettre en état.
? Écouter, observer, faire des hypothèses, mesurer, réparer, vérifier. Dans cet ordre.
! Changer des pièces au hasard coûte cher et cache parfois la vraie cause.
> Hypothèse, Recherche par moitiés, Premier point commun
: an:sixetapes to:t-ecole to:t-sos
@Hypothèse|hypothèses
= Une cause possible, assez précise pour qu'une mesure dise oui ou non.
? On commence par la plus probable et la plus facile à vérifier.
> Dépannage
: an:sixetapes
@Recherche par moitiés|méthode par moitiés,méthode du demi-circuit,couper en deux
= Mesurer au milieu du circuit : on sait de quel côté est la panne, et on recommence sur la moitié restante.
* 16 points possibles : 4 mesures suffisent
> Premier point commun, Dépannage
: an:moitie tp:dep2
@Premier point commun
= L'endroit où chercher quand plusieurs appareils sont tombés ensemble : la dernière boîte ou prise qui les alimente tous.
> Repiquage, Recherche par moitiés
: an:prisemorte fi:f_deuxprises
@Fuites cumulées|fuites permanentes
= Beaucoup de petites fuites normales qui, ensemble, font tomber un différentiel.
? Dix appareils électroniques à 1,5 mA font 15 mA : on est déjà au seuil. Il suffit d'un de plus.
+ La solution n'est pas un autre différentiel moins sensible, mais des circuits mieux répartis.
> Courant de fuite, Pince de fuite, Type F
: fi:f_cumul fi:f_congelo tp:dep4
@Neutre à la terre|liaison neutre-terre,neutre-terre
= Le neutre d'un circuit qui touche la terre quelque part après le différentiel.
? Une partie du courant revient par la terre. Le différentiel tombe surtout quand un appareil tourne, parfois même disjoncteur baissé.
> Différentiel, Neutre, Défaut d'isolement
: fi:f_cadre
@Défaut fugitif|panne intermittente,défaut intermittent
= Une panne qui va et vient : humidité, chaleur, vibration, mouvement de câble.
? On note l'heure, la météo, ce qui marchait. C'est souvent là qu'est la réponse.
> Hypothèse, Pince de fuite
: fi:f_pluie fi:f_2230
@Réarmement|réarmer,réenclencher
= Relever un disjoncteur ou un différentiel qui a coupé.
! Une fois, après avoir débranché. Jamais trois fois de suite « pour voir ».
> Disjoncteur, Court-circuit
: an:fuite
@Polarité
= Vérifier que la phase est bien où elle doit être : sur l'interrupteur, au fond de la douille, sur la bonne borne.
> Phase, Neutre et phase inversés
@GMAO
= Le logiciel qui planifie et garde la trace des entretiens d'une usine ou d'un grand bâtiment.
> Maintenance préventive
`
);
dico(
  'nrj',
  `
@Pompe à chaleur|PAC
= Une machine qui prend de la chaleur dehors, même l'hiver, et l'envoie dans la maison.
? Un liquide très froid s'évapore dehors en captant de la chaleur. Un compresseur le comprime : il devient brûlant, et chauffe la maison. Puis on le détend, et il recommence.
* 1 kWh payé : environ 3 kWh de chaleur
! Plus il fait froid dehors, moins elle est efficace.
> COP, Compresseur, Convecteur
: an:pac
@COP|SCOP,coefficient de performance
= La chaleur obtenue pour chaque kWh payé. COP 3 : trois fois plus de chaleur que d'électricité.
~ Rendement : lui ne dépasse jamais 1. Le COP le peut, car la chaleur vient en grande partie de dehors.
~ SCOP : la moyenne sur toute une saison, plus honnête que la valeur du jour idéal.
> Pompe à chaleur, Rendement
: an:pac
@Compresseur
= Le moteur de la pompe à chaleur, du frigo, de la climatisation. Il comprime le gaz.
! Il démarre fort : c'est lui qu'on entend quand la lumière cligne.
> Pompe à chaleur, Appel de courant
@Chauffe-eau thermodynamique
= Un chauffe-eau avec une petite pompe à chaleur au-dessus. Deux à trois fois moins gourmand.
> Chauffe-eau, Pompe à chaleur
@RE2020
= La réglementation des bâtiments neufs : moins d'énergie, moins de carbone, du confort l'été.
> Pompe à chaleur
@CEE|certificats d'économies d'énergie
= Le système qui oblige les vendeurs d'énergie à financer des travaux d'économies. Le client en reçoit une prime.
> Pompe à chaleur
@DEEE|déchets électriques
= Les déchets d'équipements électriques : ils se reprennent à part, jamais à la benne.
> Tri des déchets
: an:tri
@Tri des déchets|déchets de chantier
= Séparer cuivre, plastique, gravats, bois, dangereux.
? Le cuivre se revend. Un tube fluorescent contient du mercure : il a son bac.
> DEEE
: an:tri
@Photovoltaïque|panneau solaire,panneaux solaires,panneau photovoltaïque,module photovoltaïque,solaire photovoltaïque
= La production d'électricité avec la lumière du soleil.
? La lumière arrache des électrons dans le silicium : un courant continu apparaît. L'onduleur le transforme en 230 V.
* Un panneau courant : 400 à 500 Wc
* 1 kWc en France : 900 à 1 400 kWh par an selon la région
! Un panneau au soleil produit toujours. On ne peut pas l'éteindre : on coupe après lui.
> Onduleur, kWc, Autoconsommation, Chaîne
: an:cellule fi:f_onduleur
@kWc|watt-crête,kilowatt-crête,Wc
= La puissance d'un panneau dans des conditions d'essai idéales : 1 000 W de soleil par m², cellule à 25 °C.
? Sur un toit, on l'atteint rarement : la chaleur et l'angle en prennent une partie.
> Photovoltaïque, Productible
@Productible
= L'énergie produite en un an par 1 kWc à un endroit donné.
> kWc
@Onduleur|onduleur photovoltaïque
= L'appareil qui change le courant continu en alternatif, à la même vague que le réseau.
? Il cherche aussi en permanence le meilleur point de fonctionnement des panneaux.
? Si le réseau disparaît, il s'arrête aussitôt. C'est voulu : personne ne doit se faire électriser en réparant la ligne.
> MPPT, Découplage, Micro-onduleur, Redresseur
: an:onduleur fi:f_onduleur
@Micro-onduleur|micro-onduleurs
= Un petit onduleur sous chaque panneau. Chacun travaille seul, l'ombre de l'un ne gêne pas les autres.
+ On évite le continu à haute tension sur le toit, mais chaque appareil est plus difficile d'accès.
> Onduleur, Ombrage
: an:ombre
@MPPT|point de puissance maximale
= La fonction de l'onduleur qui cherche sans cesse la tension où les panneaux donnent le plus.
> Onduleur
@Découplage|protection de découplage,anti-îlotage
= L'arrêt automatique de la production quand le réseau est coupé.
> Onduleur
: an:arretpv
@°Chaîne|°string,chaîne de panneaux,chaînes de panneaux,toute la chaîne
= Des panneaux en série : leurs tensions s'additionnent, le courant reste celui d'un seul.
* 10 panneaux de 40 V : 400 V continus
! La tension monte quand il fait froid. On calcule avec la température la plus basse du lieu, sinon l'onduleur grille un matin de janvier.
! Débrancher en charge fait un arc qui ne s'éteint pas.
> Voc, Montage série, Courant continu
: an:seriepv fi:f_mc4 tp:nrj4
@Voc|tension à vide
= La tension d'un panneau quand rien n'y est branché : la plus haute qu'il puisse donner.
~ Isc : son courant en court-circuit, le plus fort qu'il puisse donner.
> Chaîne, Isc
: an:seriepv tp:nrj1
@Isc|courant de court-circuit d'un panneau
= Le courant d'un panneau dont les deux fils se touchent. À peine plus que son courant normal.
? C'est pour cela qu'un fusible ne voit presque pas un court-circuit de panneaux.
> Voc
@Diode bypass|diode de dérivation,diodes bypass
= La diode qui contourne la partie d'un panneau restée à l'ombre, pour ne pas freiner toute la chaîne.
> Ombrage, Diode
: an:ombre
@Ombrage|°ombre portée
= Une cheminée, un arbre, une feuille : dans une chaîne, la cellule à l'ombre freine toutes les autres.
> Diode bypass, Micro-onduleur
: an:ombre
@MC4|connecteur solaire
= Le connecteur étanche des câbles solaires.
! Deux marques différentes ne se marient pas, même si ça clipse : mauvais contact, échauffement, incendie.
! On ne le débranche jamais en charge.
> Chaîne
: fi:f_mc4
@Autoconsommation
= Consommer sur place l'électricité qu'on produit. Le surplus part au réseau.
? L'intérêt est de faire tourner lave-linge et chauffe-eau quand le soleil brille.
> Photovoltaïque, Batterie
: an:autoconso tp:nrj5
@Batterie|batteries,accumulateur
= Ce qui stocke l'énergie, en courant continu.
? Capacité en Ah ou en kWh. Une batterie de 5 kWh fournit 1 000 W pendant environ 5 heures.
! Un court-circuit libère des milliers d'ampères : bagues et montres enlevées, outils isolés.
> Autoconsommation, Courant continu
: an:autoconso
@Groupe électrogène
= Un moteur qui entraîne un alternateur, pour produire son courant quand le réseau manque.
! Jamais branché sur une prise de la maison : il renverrait 20 000 V sur la ligne, à travers le transformateur, et tuerait quelqu'un. Il faut un inverseur de source.
> Inverseur de source, Alternateur
@Inverseur de source
= L'appareil qui choisit entre le réseau et le groupe, sans jamais permettre les deux ensemble.
> Groupe électrogène, Verrouillage
@Borne de recharge|IRVE,wallbox,bornes de recharge,recharge des véhicules
= Le coffret qui recharge une voiture électrique, sur son propre circuit.
? Borne et voiture se parlent avant de commencer : la borne annonce le courant possible, la voiture demande, le contacteur se ferme.
* 7,4 kW : 32 A en monophasé
* 11 kW : 16 A en triphasé. 22 kW : 32 A
! Au-delà de 3,7 kW, il faut un électricien qualifié IRVE.
> Mode 3, Type 2, Control Pilot, Pilotage de la recharge, Type B
: an:borne fi:c_borne fi:f_ve_terre tp:nrj2
@Mode 3|modes de recharge,mode 2,mode 4,mode 1
= Les façons de recharger. Le mode 3 est la borne qui dialogue avec la voiture.
* Mode 1 : prise ordinaire, sans contrôle. À éviter
* Mode 2 : câble avec boîtier, sur une prise renforcée
* Mode 3 : borne en alternatif
* Mode 4 : borne rapide en courant continu
> Borne de recharge, Prise renforcée
: an:modesve
@Type 2|prise Type 2,connecteur Type 2,CCS,Combo
= La prise européenne de recharge en alternatif : sept contacts.
~ CCS (Combo) : la même, avec deux gros contacts en plus pour le courant continu rapide.
> Borne de recharge
@Prise renforcée|prise Green'up
= Une prise faite pour tenir 14 à 16 A pendant des heures, avec son circuit à elle.
! Sur une prise ordinaire, la même charge la fait noircir en quelques nuits.
> Mode 3, Effet Joule
@Control Pilot|°signal pilote
= Le fil par lequel la borne et la voiture se parlent.
? Un signal carré dont la largeur annonce le courant autorisé. 26,7 % : 16 A. 53,3 % : 32 A.
> Borne de recharge
: an:borne
@Pilotage de la recharge|pilotage énergétique,recharge pilotée
= La borne baisse ou coupe toute seule quand la maison consomme beaucoup.
> Délesteur, TIC, Borne de recharge
: fi:f_ve_19h tp:nrj3
`
);
dico(
  'cht',
  `
@Implantation|implanter,traçage
= Tracer au mur la place de chaque boîte avant de percer.
? Au laser ou au cordeau, à partir du trait de niveau, pas à partir du sol brut qui n'est jamais plat.
> Trait de niveau, Boîte d'encastrement
@Trait de niveau|trait de 1 mètre
= La ligne tracée tout autour des pièces à 1 m du sol fini. Toutes les hauteurs se comptent depuis elle.
> Implantation
@Sol fini
= Le niveau du sol une fois le carrelage posé.
! Avant la chape, il manque souvent 10 cm. On demande la cote avant de percer.
> Trait de niveau
@Faux plafond|plénum
= Le plafond suspendu sous le vrai, avec un vide où passent gaines et câbles.
! Les câbles s'accrochent à la structure, ils ne reposent pas sur les plaques.
> Spot encastré, Conduit
@Cloison creuse|cloison en plaques,placo,plaque de plâtre
= Un mur fait de plaques vissées sur des rails métalliques.
! Un rail coupant blesse un isolant : on protège le passage.
> Boîte d'encastrement
@Pré-câblage|préfilée,gaine préfilée
= Passer gaines et câbles avant la fermeture des murs.
> Gaine ICTA
@Étanchéité à l'air
= Empêcher l'air de fuir par les murs. Les boîtes et gaines sont un point faible : on prend des boîtes étanches et on bouche les gaines.
> Boîte d'encastrement, RE2020
@Devis
= Le prix annoncé avant les travaux, détaillé et signé par le client.
? Il liste les fournitures, la main-d'œuvre, la TVA, la durée de validité. Signé, il engage les deux.
> TVA, Avenant
: to:t-devis tp:cli3
@Avenant
= Le complément signé quand on ajoute ou change quelque chose au devis.
! Un « tant que vous êtes là » accepté de vive voix se paie rarement.
> Devis
@TVA
= La taxe ajoutée au prix hors taxes.
* Taux normal : 20 %
* Travaux dans un logement de plus de 2 ans : 10 %
* Certains travaux d'économie d'énergie : 5,5 %
> Devis
: an:pourcent
@Décennale|garantie décennale
= L'assurance obligatoire qui couvre, pendant dix ans, les dommages graves causés à un bâtiment.
? L'installateur donne son attestation avant de commencer.
> Consuel, Devis
@Réception des travaux|°réception
= Le moment où le client accepte les travaux, avec ou sans réserves. Les garanties partent de ce jour.
> Décennale, DOE
@PIRL|escabeau,échafaudage
= La plateforme roulante individuelle, avec garde-corps, pour travailler un peu en hauteur.
? L'échelle sert à monter, pas à travailler longtemps dessus.
> EPC
@TMS|troubles musculosquelettiques
= Les douleurs et blessures dues aux gestes répétés et aux charges : dos, épaules, poignets, genoux.
> EPI
: an:porter
`
);
