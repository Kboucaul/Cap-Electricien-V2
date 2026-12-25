/** Dictionnaire : le logement et la norme, puis les schémas et le repérage. */
dico(
  'log',
  `
@NF C 15-100|la norme NF C 15-100
= La norme française des installations électriques basse tension : ce qu'on doit poser, où, et avec quelle protection.
? Elle fixe le nombre de prises, les sections, les volumes de la salle de bains, le tableau, la terre. Le Consuel contrôle par rapport à elle.
+ Depuis 2024, elle est publiée en plusieurs parties ; celle du logement est la partie 10.
! Elle s'applique au neuf et à ce qu'on refait. Une installation ancienne n'est pas illégale pour autant : on parle de mise en sécurité.
~ NF C 18-510 : la sécurité des gens qui travaillent.
~ NF C 14-100 : le branchement, avant le disjoncteur général.
> Consuel, Mise en sécurité, Volumes
: to:t-norme an:chantier
@ETEL|GTL,gaine technique logement,espace technique électrique du logement
= L'emplacement réservé au tableau, au coffret de communication et aux arrivées. On l'appelait GTL.
? Du sol au plafond, dans le logement ou le garage attenant, avec rien d'autre dedans : ni eau, ni gaz, ni étagères.
* Taille : au moins 60 cm de large et 25 cm de profondeur
> Tableau électrique, Coffret de communication
: an:etel
@Circuit|circuits électriques
= Tout ce qui est alimenté par un même disjoncteur.
? Un circuit, une protection, une section. S'il tombe, on sait quelle partie de la maison est touchée.
> Circuit spécialisé, Disjoncteur, Point d'utilisation
: an:circuits
@Circuit spécialisé|circuits spécialisés,circuit dédié,ligne dédiée
= Un circuit pour un seul gros appareil.
* Plaque de cuisson : 6 mm², 32 A
* Four, lave-linge, lave-vaisselle, sèche-linge : 2,5 mm², 20 A chacun
* Chauffe-eau : 2,5 mm², 20 A
* VMC : 1,5 mm², 2 A
! Une prise de plus sur le circuit du lave-linge, et il n'est plus spécialisé.
> Circuit, Section, Calibre
: an:circuits fi:f_surcharge
@Point d'utilisation|points d'utilisation
= Un endroit où l'on branche ou allume quelque chose : une prise, une lampe. On les compte pour ne pas surcharger un circuit.
* Éclairage : 8 points au plus par circuit
* Prises en 1,5 mm² sous 16 A : 8 au plus
* Prises en 2,5 mm² sous 20 A : 12 au plus
! Une prise double compte pour deux.
> Circuit, Prise de courant
: an:circuits fi:f_deuxprises
@Prise de courant|socle de prise,prise 2P+T,prises de courant,°prise
= Le socle mural où l'on branche un appareil : phase, neutre, et broche de terre.
? Des volets ferment les trous tant qu'aucune fiche n'entre : c'est la protection des enfants.
* Usage courant : 16 A
* Axe à 5 cm du sol au moins ; prise 32 A : 12 cm
* Séjour : 1 par tranche de 4 m², 5 au minimum. Chambre : 3. Cuisine : 6, dont 4 au-dessus du plan de travail
! Une prise sans terre à côté d'une cuisine ou d'une salle de bains : à signaler au client.
> Point d'utilisation, Conducteur de protection, Repiquage
: an:hauteurs fi:c_prise fi:f_fume
@Repiquage|repiquer,°repiqué
= Alimenter une prise depuis la précédente, de proche en proche.
? Le courant de toutes les suivantes passe par les bornes de la première. Si elle desserre, tout le reste s'éteint ou chauffe.
> Prise de courant, Premier point commun, Boîte de dérivation
: fi:f_deuxprises an:prisemorte
@Volumes|volumes de la salle de bains,volume 0,volume 1,volume 2,hors volume,volumes
= Les zones de la salle de bains, classées selon le danger de l'eau.
? Volume 0 : dans la baignoire ou le receveur. Volume 1 : au-dessus, jusqu'à 2,25 m. Volume 2 : 60 cm autour. Au-delà : hors volume.
* Volume 0 : 12 V alternatif au plus, IPX7
* Volume 1 : 12 V, ou chauffe-eau sous conditions, IPX4
* Volume 2 : classe II, IPX4
* Prises : hors volume, 30 mA
! La hauteur se compte depuis le sol, ou depuis le fond du receveur s'il est plus haut.
! Refaire une douche à l'italienne déplace les volumes : l'ancienne prise peut se retrouver dedans.
> TBTS, IP, Liaison équipotentielle supplémentaire, Classe II
: an:volumes fi:c_volumes
@Coffret de communication|tableau de communication
= Le petit tableau d'internet, de la télé et du téléphone. Chaque prise RJ45 y a son câble.
> ETEL, RJ45, Brassage, DTI
: an:etoile
@Mise en sécurité
= Supprimer les dangers d'une installation ancienne, sans tout refaire.
? Six points : un appareil général accessible, un différentiel, des protections adaptées aux fils, la terre et la salle de bains, plus de matériel vétuste ou accessible, plus de fils nus ou mal protégés.
~ Mise en conformité : tout refaire selon la norme d'aujourd'hui.
> Mise en conformité, NF C 15-100
: to:t-rn
@Mise en conformité
= Refaire une installation pour qu'elle réponde entièrement à la norme actuelle, comme dans du neuf.
> Mise en sécurité, Consuel
@Diagnostic électrique
= L'état de l'installation remis à l'acheteur ou au locataire quand elle a plus de 15 ans.
? Il constate, il ne répare pas. Il n'oblige pas à tout refaire, mais il liste les dangers.
> Mise en sécurité
@Schéma d'implantation|plan d'implantation,plan architectural,schéma architectural
= Le plan du logement avec la place de chaque prise, lampe et commande.
> Schéma unifilaire, Symbole
: an:schemas4
@Chauffe-eau|ballon d'eau chaude,cumulus,°ballon
= Le réservoir qui chauffe l'eau avec une résistance, souvent la nuit.
? Un thermostat arrête la chauffe à la bonne température. Une sécurité coupe tout si ça monte trop : elle a un petit bouton à réenclencher.
* Circuit : 2,5 mm², 20 A
* 2 000 W : résistance d'environ 26 Ω
! Vide, on ne l'allume jamais : la résistance grille en quelques secondes.
> Contacteur jour-nuit, Thermostat de sécurité, Anode
: an:ballon fi:c_ballon fi:f_resistance fi:f_secu tp:con1
@Thermostat de sécurité|sécurité thermique,°klixon
= La coupure du chauffe-eau en cas de surchauffe. Elle ne se réarme qu'à la main.
! Si elle recoupe, on ne réappuie pas sans chercher : calcaire, thermostat collé, sonde sortie de son doigt.
> Chauffe-eau, Thermostat
: fi:f_secu
@Anode
= Une pièce de métal dans le chauffe-eau, qui rouille à la place de la cuve.
> Chauffe-eau
@Thermostat|thermostat d'ambiance
= L'organe qui coupe ou relance le chauffage selon la température.
? Posé à 1,50 m environ, loin d'une fenêtre, d'un radiateur et du soleil.
> Fil pilote, Convecteur
@Convecteur|radiateur électrique,panneau rayonnant,radiateurs électriques
= Le chauffage électrique direct : toute l'électricité devient chaleur.
? 1 kWh payé donne 1 kWh de chaleur. Une pompe à chaleur en donne 3.
* Raccordement par une sortie de câble, pas par une prise
> Fil pilote, Pompe à chaleur, Sortie de câble
: fi:f_convecteur tp:con2
@Fil pilote
= Le fil noir des radiateurs. Il ne porte pas de puissance, seulement des ordres.
? Rien dessus : confort. Du 230 V complet : éco. Une demi-vague : arrêt ou hors-gel, selon la moitié. Des impulsions courtes : confort moins 1 ou 2 degrés.
! Non utilisé, on l'isole. Relié à la terre par erreur, il fait tomber le différentiel ou bloque l'appareil.
! Il doit être coupé en même temps que le circuit qu'il commande : il peut être sous tension même disjoncteur baissé.
> Convecteur, Délesteur, Thermostat
: an:filpilote fi:f_pilote
@Sortie de câble
= La boîte murale d'où sort le câble d'un appareil fixe : radiateur, plaque, sèche-serviettes.
> Convecteur, Circuit spécialisé
@Plaque de cuisson|plaque à induction,plaques de cuisson,boîte de connexion 32 A
= L'appareil le plus puissant de la cuisine. Il a son circuit à lui.
? L'induction crée un champ qui fait circuler un courant dans le fond de la casserole : c'est la casserole qui chauffe.
* 6 mm², 32 A, sous un différentiel de type A
> Circuit spécialisé, Type A, Délesteur
: fi:c_plaque fi:f_plaqueneuve
@VMC|ventilation mécanique contrôlée,VMC simple flux
= La ventilation qui aspire l'air humide de la cuisine, des toilettes et de la salle de bains, jour et nuit.
? L'air neuf entre par les fenêtres du séjour et des chambres, traverse, et sort par les pièces d'eau.
* Circuit à elle seule : 1,5 mm², protection de 2 A
* Hygroréglable : ses bouches s'ouvrent quand il fait humide
! On ne met pas d'interrupteur qui l'arrête : l'humidité abîme la maison.
> VMC double flux, Circuit spécialisé
: fi:f_vmc fi:c_vmc
@VMC double flux
= Une ventilation où l'air sale qui sort réchauffe l'air neuf qui entre, sans se mélanger.
+ Elle récupère la plus grande partie de la chaleur. Ses filtres se changent régulièrement.
> VMC
@Volet roulant|volets roulants
= Un store motorisé : un petit moteur dans le tube, avec deux fils de phase, un pour monter, un pour descendre.
? Des fins de course l'arrêtent en haut et en bas. L'interrupteur interdit de demander les deux sens à la fois.
! Deux moteurs ne se branchent jamais en parallèle sur le même interrupteur : l'un renvoie du courant dans l'autre par son condensateur. Il faut un relais.
> Fin de course, Condensateur de démarrage, Centralisation
: an:volet fi:f_volet fi:c_volets2
@Centralisation|commande centralisée,commande générale
= Un bouton qui ferme tous les volets, ou éteint toute la maison.
> Volet roulant, Domotique
@DAAF|détecteur de fumée,détecteur avertisseur autonome de fumée
= L'alarme de fumée obligatoire dans chaque logement depuis 2015.
? Au plafond, dans la circulation qui mène aux chambres, loin de la cuisine et de la salle de bains.
! On appuie sur le bouton test tous les mois.
> Triangle du feu
@Portier vidéo|interphone,visiophone
= La platine de rue, l'écran dans la maison, et le bouton qui ouvre.
> Gâche électrique, TBTS
: fi:f_sonnette
@Gâche électrique|ventouse
= La partie du chambranle qui libère la porte quand on lui envoie du courant.
~ Ventouse : elle tient la porte tant qu'elle est alimentée. Sans courant, tout s'ouvre.
> Portier vidéo
@ERP|établissement recevant du public,établissements recevant du public
= Un lieu ouvert au public : magasin, école, restaurant, salle de sport. Il a ses propres règles contre l'incendie.
> BAES, Tenue au feu
@Rénovation|réno électrique
= Refaire tout ou partie d'une installation existante.
? On commence par regarder et mesurer : terre, sections, état des fils, boîtes. Ensuite seulement on chiffre.
> Mise en sécurité, Saignée, Goulotte
: to:t-rn to:t-rf
`
);
dico(
  'sch',
  `
@Schéma unifilaire|schémas unifilaires,unifilaire
= Le schéma du tableau : un seul trait par câble, avec de petites barres pour compter les fils.
? On y lit, circuit par circuit : la protection, la section, le nombre de fils, ce qui est alimenté.
> Schéma multifilaire, Schéma développé, Repérage
: an:schemas4
@Schéma multifilaire|multifilaire
= Tous les fils dessinés avec leurs vrais raccordements. C'est lui qu'on suit pour câbler.
> Schéma unifilaire, Schéma développé
: an:schemas4
@Schéma développé|schémas développés
= Le schéma pour comprendre : chaque branche tracée droit, entre la ligne d'alimentation du haut et celle du bas.
? On suit la branche de haut en bas : si tous les contacts sont fermés, ce qui est en bas s'alimente.
? Un appareil y est éclaté : la bobine KM1 ici, ses contacts KM1 ailleurs. Le repère dit qu'ils vont ensemble.
> Auto-maintien, Contact NO, Repérage
: an:developpe an:schemas4 to:t-su
@Symbole|symboles électriques,symbole électrique
= Le petit dessin normalisé d'un appareil.
? Un contact est toujours dessiné au repos : bouton non appuyé, bobine non alimentée.
> Schéma unifilaire, Contact NO
@Repérage|repérer les circuits,°repère,°étiquetage
= Donner à chaque fil, borne et appareil un nom qu'on retrouve sur le schéma.
? KM : contacteur. Q : disjoncteur. S : bouton. H : voyant. F : fusible ou relais thermique. X : bornier. M : moteur.
! Un tableau sans étiquettes, c'est une heure perdue à chaque panne.
> Schéma développé, Bornier
: an:reperes fi:c_muet
@Contact NO|contact à fermeture,normalement ouvert,contacts NO
= Un contact ouvert au repos, qui se ferme quand on l'actionne. Bornes finissant par 3 et 4.
? 13-14, 23-24, 33-34 : le premier chiffre est le rang du contact, le second dit sa fonction.
+ Bouton marche, contact d'auto-maintien.
~ Contact NC : l'inverse, bornes 1 et 2.
> Contact NC, Auto-maintien, Bouton-poussoir
: an:nonc tp:pla2
@Contact NC|contact à ouverture,normalement fermé,contacts NC
= Un contact fermé au repos, qui s'ouvre quand on l'actionne. Bornes finissant par 1 et 2.
+ Bouton arrêt, arrêt d'urgence, relais thermique (95-96), verrouillage.
? On choisit NC pour ce qui arrête : si un fil casse, la machine s'arrête au lieu de devenir incontrôlable.
> Contact NO, Arrêt d'urgence, Relais thermique
: an:nonc fi:f_arret
@Bobine|A1-A2
= L'enroulement d'un relais ou d'un contacteur. Sous tension, elle attire la partie mobile et bascule les contacts.
* Bornes : A1 et A2
* Tensions courantes : 24 V, 230 V, 400 V. C'est écrit dessus
! Une bobine 24 V sur du 230 grille aussitôt. Une bobine 230 V sur du 24 ne bouge pas.
> Contacteur, Télérupteur, Relais
: fi:f_bobine
@Relais
= Un interrupteur commandé par une petite bobine. Il permet à un courant faible d'en commander un fort.
~ Contacteur : un gros relais, fait pour les moteurs et la puissance.
> Contacteur, Bobine
@Puissance et commande|circuit de commande,circuit de puissance
= Les deux moitiés d'un montage. La puissance fait tourner le moteur ; la commande décide quand.
? Deux schémas séparés, souvent deux tensions : 400 V d'un côté, 24 V de l'autre.
+ Une panne : si le contacteur colle et que le moteur ne tourne pas, on cherche dans la puissance. S'il ne colle pas, dans la commande.
> Contacteur, Schéma développé
: an:contacteur
@Cartouche d'un plan
= Le cadre en bas du plan : titre, client, échelle, date, version, auteur.
! On vérifie l'indice de révision : travailler sur le plan d'avant coûte cher.
> Schéma d'implantation, Échelle
@°Échelle|échelle d'un plan
= Le rapport entre le plan et la réalité. À 1/50, 1 cm sur le plan fait 50 cm en vrai.
? Cotes réelles = mesure sur le plan × 50.
> Schéma d'implantation
@DOE|dossier des ouvrages exécutés
= Le dossier remis à la fin : plans tels que construits, notices, essais. C'est la mémoire de l'installation.
> PV d'essais, Mise en service
@Neutre et phase inversés|phase et neutre inversés,inversion phase-neutre
= La phase est arrivée sur la borne du neutre, et l'inverse.
? L'appareil marche. Mais un interrupteur ou un fusible coupe alors le neutre, et l'appareil éteint reste sous tension.
+ Une chaudière à gaz peut se mettre en défaut : elle cherche son courant de flamme par rapport au neutre.
> Phase, Neutre
: fi:f_chaudiere
`
);
