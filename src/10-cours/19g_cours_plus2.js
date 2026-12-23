/**
 * Cours approfondis (2/2) — suite de 19f_cours_plus.js
 */

coursPlus(
  'comm',
  `
# 7. De la rue à la box : le chemin de la fibre
- Dans la rue ou l'immeuble, un **point de branchement optique (PBO)** dessert les logements proches.
- Un câble à fibre va du PBO au logement, jusqu'à la **prise terminale optique (PTO)**, posée dans ou près du coffret de communication.
- Une **jarretière** optique relie la PTO à la box de l'opérateur.
- La box est reliée au tableau de brassage : chaque prise RJ45 du logement devient alors utilisable.
> L'électricien prépare le **passage** (fourreau, conduit sans coude serré, place dans le coffret, prises 230 V). Le raccordement optique est fait par une personne équipée et formée.
! On ne regarde jamais l'extrémité d'une fibre : la lumière est invisible et blesse l'œil.

# 8. Câbler une prise RJ45, étape par étape
- **Dégainer** environ 4 cm sans entailler les paires.
- **Repérer** le code couleur choisi (A ou B), le même des deux côtés.
- **Placer** les huit fils en gardant les torsades au plus près des contacts : 13 mm détorsadés au maximum.
- **Refermer** le connecteur : il pousse les fils et coupe l'excédent.
- **Relier** l'écran du câble si c'est un câble écranté.
- **Repérer** la prise et le panneau avec le même numéro, puis **tester**.
~ En T568B, les broches 1 à 8 reçoivent : blanc-orange, orange, blanc-vert, bleu, blanc-bleu, vert, blanc-marron, marron. L'atelier RJ45 de l'onglet Pratique te le fait refaire jusqu'à ce que ce soit un réflexe.

# 9. Trouver un défaut de réseau
|Le testeur ou le client dit|Cause probable|Réparation|
|un fil éteint|fil coupé ou mal enfoncé|refaire le connecteur|
|deux fils allumés ensemble|contact entre deux fils|refaire le connecteur|
|fils croisés|A d'un côté, B de l'autre|refaire un des deux côtés|
|tout est bon mais c'est lent|paires détorsadées, câble abîmé, lien trop long|contrôler la pose et la longueur|
|rien du tout|prise non brassée dans le coffret|relier la prise à la box|
> La panne la plus fréquente ne demande pas d'outil : la prise n'est simplement pas **brassée** au coffret.

# 10. Le Wi-Fi ne remplace pas les câbles
- Le Wi-Fi faiblit avec la distance, les murs en béton, le métal et les miroirs.
- Une **borne Wi-Fi** marche beaucoup mieux si elle est reliée par câble au coffret : une prise RJ45 au plafond du couloir est une excellente idée à proposer.
- Avec le **PoE**, le même câble apporte le réseau et l'alimentation : pas de prise 230 V à créer.
- Télévision, ordinateur fixe et console restent plus rapides et plus stables en filaire.
`
);

coursPlus(
  'gtb',
  `
# 9. Un scénario complet dans un bureau
Suis une journée dans une salle de réunion équipée :
- **8 h** : l'horloge met le chauffage en mode confort.
- **9 h** : un détecteur voit des personnes. L'éclairage s'allume, réglé selon la lumière du jour.
- **10 h** : le soleil tape. La station météo fait descendre les stores, la climatisation travaille moins.
- **12 h** : plus personne depuis 15 minutes. La lumière s'éteint, le chauffage passe en réduit.
- **19 h** : extinction générale, sauf l'éclairage de sécurité. L'alarme se met en service.
- **Dans la nuit** : le compteur d'eau tourne sans raison. La GTB envoie une alerte : une chasse d'eau fuit.
> Chaque phrase suit le même modèle : **un capteur informe, un programme décide, un actionneur agit.** C'est la seule chose à retenir pour comprendre n'importe quelle automatisation.

# 10. Lire une liste de points
Avant de câbler, on reçoit une **liste de points** : chaque information échangée avec la GTB.
|Sigle|Signification|Exemple|
|TOR ou DI / DO|entrée ou sortie tout ou rien|contact de porte, relais d'éclairage|
|ANA ou AI / AO|entrée ou sortie analogique|sonde 0-10 V, vanne 0-10 V|
|CPT|comptage|impulsions d'un compteur|
|COM|information par le bus|variateur en Modbus|
- **DI** : l'information **entre** dans l'automate. **DO** : l'ordre en **sort**.
- On contrôle point par point avec la personne qui programme : « je ferme le contact, que vois-tu ? ».

# 11. Câbler un bus sans se tromper
- Utiliser le **câble prévu** et respecter la polarité ou le repérage A / B.
- Suivre la **topologie** autorisée : Modbus RS-485 se câble en **ligne**, d'appareil en appareil, avec une résistance de fin de ligne. KNX accepte la ligne, l'étoile et l'arbre, mais **pas la boucle**.
- Relier l'écran selon la notice, souvent d'un seul côté.
- Séparer le bus du 230 V.
- Donner à chaque appareil une **adresse unique** : deux appareils à la même adresse se coupent la parole.
~ Un seul variateur ne répond pas sur une ligne de huit : regarde son adresse et ses réglages de communication. Si aucun ne répond après le troisième : le câble est coupé ou inversé entre le troisième et le quatrième.

# 12. Et si la GTB tombe en panne ?
Le bâtiment doit rester utilisable : on prévoit des **commandes locales** et des **marches forcées** au tableau. Les fonctions de sécurité (éclairage de secours, désenfumage, alarme incendie) ne dépendent **jamais** seulement de la GTB.
- La réglementation demande un système d'automatisation dans de nombreux bâtiments tertiaires, selon la puissance de chauffage et de climatisation. Les seuils et les dates évoluent : on les vérifie au moment du projet.
`
);

coursPlus(
  'securite',
  `
# 9. Analyser le risque avant de sortir les outils
Avant chaque intervention, réponds à cinq questions, à voix haute si vous êtes deux :
- **Qu'est-ce que je dois faire**, exactement ? Et qu'est-ce que je ne dois pas toucher ?
- **D'où peut venir le courant ?** Réseau, onduleur, groupe, panneaux solaires, fil pilote, retour par un autre circuit.
- **Que se passe-t-il autour ?** Eau, hauteur, enfants, autres entreprises, machine qui peut démarrer.
- **Suis-je habilité** pour cette opération, avec un ordre clair ?
- **Que fais-je si ça tourne mal ?** Où est la coupure, qui appelle les secours ?
> Si une seule réponse manque, on ne commence pas. Demander n'est pas une faiblesse, c'est le métier.

# 10. Une consignation racontée
Il faut remplacer un contacteur dans l'armoire d'une pompe.
- **Séparer** : j'ouvre le sectionneur de la pompe et je **vois** qu'il est ouvert. L'arrêt d'urgence ne suffit pas.
- **Condamner** : je pose mon cadenas et une pancarte avec mon nom et la date. La clé est dans ma poche.
- **Identifier** : je compare le repère de l'armoire avec le schéma. Il y a deux pompes identiques, et c'est la 2.
- **Vérifier** : je teste mon VAT, je mesure les trois phases entre elles, par rapport au neutre et à la terre, puis je teste à nouveau le VAT.
- **Travailler**, puis ranger, retirer ce que j'ai posé, prévenir tout le monde et **déconsigner**.
! Le circuit de commande vient parfois d'une autre alimentation que la puissance : la pompe est coupée, mais la bobine reste à 230 V. On vérifie **tous** les conducteurs de la zone de travail.

# 11. Trois accidents qui se ressemblent
- **La lampe à changer.** L'interrupteur coupait le neutre. Lampe éteinte, mais douille à 230 V. Leçon : couper au tableau et vérifier.
- **Le collègue serviable.** Un disjoncteur ouvert sans cadenas, quelqu'un passe et le referme « pour rendre service ». Leçon : condamner, toujours.
- **Le fil « mort ».** Un conducteur abandonné dans une boîte, alimenté par un autre circuit. Leçon : un fil est sous tension tant qu'on n'a pas prouvé le contraire.
> Dans les trois cas, personne n'a fait une folie. Il manquait **une seule vérification**.

# 12. L'arc électrique, l'autre danger
Un outil qui tombe entre deux phases provoque un court-circuit : un **arc** de plusieurs milliers de degrés, avec un éclair, du métal en fusion et un souffle.
- On peut être gravement brûlé **sans avoir touché** la pièce sous tension.
- Protections : travail hors tension, écrans et nappes isolantes, outils isolés, écran facial, vêtements en coton ou ignifugés, jamais de synthétique.
- On retire bagues, montre et chaîne avant d'ouvrir une armoire.
- On se place **sur le côté** pour manœuvrer un appareil de coupure, pas face à lui.

# 13. Retenir les symboles d'habilitation
|Lettre ou chiffre|Signification|
|B / H|basse tension / haute tension|
|0|opérations d'ordre non électrique|
|1|exécutant|
|2|chargé de travaux|
|C|consignation|
|R|intervention générale (dépannage)|
|S|intervention élémentaire, hors tension|
|E|essai, mesurage, vérification, manœuvre|
|V|travaux au voisinage|
|T|travaux sous tension|
|P|photovoltaïque|
- Exemple : **B1V** = basse tension, exécutant, voisinage autorisé. **H0** = travaux non électriques en haute tension.
- Le titre se lit avec ses **limites** : installations, tensions, opérations autorisées. Il se garde sur soi.
`
);

coursPlus(
  'maintenance',
  `
# 7. Une intervention racontée de A à Z
Appel de 9 h : « la moitié de la maison n'a plus de courant ».
- **Écouter** : depuis quand, quels appareils étaient en marche, y a-t-il eu un bruit ou une odeur ? Réponse : « on venait de lancer le lave-vaisselle ».
- **Constater** : au tableau, le différentiel n° 2 est déclenché, les disjoncteurs sont en haut.
- **Supposer** : fuite à la terre sur un circuit de ce différentiel, le lave-vaisselle en premier suspect.
- **Vérifier** : j'ouvre tous les disjoncteurs, je réarme, je les referme un par un. Le lave-vaisselle fait tomber le différentiel.
- **Confirmer** : appareil débranché, tout tient. Le circuit est sain, l'appareil est en défaut.
- **Agir** : je laisse l'appareil débranché, je mesure l'isolement de la ligne, je teste le différentiel.
- **Expliquer et noter** : cause, conseil, valeurs mesurées, signature.
> Durée : 25 minutes, dont 20 à réfléchir et à vérifier. On ne démonte rien avant d'avoir délimité la panne.

# 8. Une fiche d'autocontrôle remplie
|Contrôle|Valeur|Limite|Avis|
|Continuité PE, prise séjour|0,42 Ω|la plus faible possible (repère : 2 Ω)|conforme|
|Isolement circuit Q3|180 MΩ|0,5 MΩ au minimum|conforme|
|Isolement circuit Q5|0,2 MΩ|0,5 MΩ au minimum|**non conforme**|
|Prise de terre|38 Ω|100 Ω (appareil général 500 mA)|conforme|
|Différentiel 1|27 ms à 30 mA|300 ms|conforme|
|Tension prise cuisine|231 V|207 à 253 V|conforme|
- Q5 est non conforme : on **ne met pas sous tension**, on cherche, on répare, on remesure et on note la nouvelle valeur.
- La fiche porte la date, le lieu, l'appareil de mesure utilisé, le nom et la signature.

# 9. Construire un plan de maintenance préventive
- **Lister** les équipements et leur importance : l'arrêt de la ventilation gêne moins que celui de la pompe de relevage.
- **Lire les notices** : elles donnent les fréquences et les points à contrôler.
- **Planifier** : chaque mois (test des blocs de secours selon les règles du site), chaque année (tableau, serrages, thermographie), selon l'usage (contacteurs, roulements).
- **Tracer** dans le carnet : ce qui a été fait, mesuré, remplacé.
- **Améliorer** : si la même panne revient, on change la méthode, pas seulement la pièce.

# 10. Bien parler au client
- Avant : dire ce qu'on va couper, et combien de temps.
- Pendant : prévenir si la panne est plus grave que prévu, **avant** de dépasser le devis.
- Après : trois phrases suffisent. « Voici ce qui ne marchait pas. Voici ce que j'ai fait. Voici ce que je vous conseille. »
- Laisser le lieu propre et une trace écrite.
`
);

coursPlus(
  'energie',
  `
# 8. Un petit audit chez un client, chiffré
Maison des années 1990, tout électrique, 14 000 kWh par an. Où agir ?
|Poste|Consommation|Action|Gain estimé|
|Chauffage|8 000 kWh|programmation, puis isolation|10 à 15 % rien qu'avec la programmation|
|Eau chaude|2 800 kWh|55 à 60 °C, tuyaux isolés, heures creuses|quelques % et un meilleur tarif|
|Éclairage|500 kWh|LED partout|environ 400 kWh|
|Veilles et box|600 kWh|prises commandées, coupure la nuit|environ 200 kWh|
|Cuisson, lavage, froid|2 100 kWh|appareils économes au remplacement|variable|
> On commence par ce qui consomme le plus et coûte le moins cher à améliorer : ici, la **programmation du chauffage**.
! On ne règle pas un ballon d'eau chaude trop bas : sous 55 °C de stockage, les **légionelles** peuvent se développer.

# 9. Comment une pompe à chaleur « multiplie » l'énergie
Elle ne crée pas de chaleur : elle la **déplace** de dehors vers dedans, comme un réfrigérateur à l'envers.
- 1 kWh d'électricité fait tourner le compresseur.
- 2 à 3 kWh de chaleur sont pris dans l'air extérieur.
- La maison reçoit 3 à 4 kWh : c'est le **COP**.
- Plus il fait froid dehors, plus le COP baisse.
- Côté électrique : circuit dédié, protection et section selon la notice, liaison entre les deux unités, coupure de proximité, différentiel du type demandé.

# 10. Le fil pilote et la programmation
Le **fil pilote** (souvent noir) porte des ordres vers les radiateurs :
|Signal|Ordre|
|aucun signal|confort|
|signal 230 V complet|éco|
|demi-alternance négative|hors-gel|
|demi-alternance positive|arrêt|
- Une zone = un ordre : le jour, la nuit, la salle de bains.
- Le fil pilote peut rester sous tension alors que le disjoncteur du radiateur est ouvert : il doit être **coupé lui aussi** et vérifié.
- On ne relie jamais un fil pilote inutilisé à la terre : on l'isole.

# 11. Trier ses déchets sans hésiter
- **Cuivre et câbles** : bac métaux, ils ont de la valeur.
- **Cartons et plastiques propres** : tri des emballages.
- **Gravats de béton et de brique** : inertes. Le **plâtre** a sa propre filière : il ne va pas avec les gravats.
- **Lampes, appareils, disjoncteurs** : filière des équipements électriques.
- **Piles et batteries** : collecte spéciale, bornes isolées.
- **Produit inconnu ou suspect** : on ne touche pas, on demande.
`
);

coursPlus(
  'pse',
  `
# 10. Répondre à une situation d'examen
On te donne un petit texte : un salarié, un lieu, un accident ou un problème. La méthode est toujours la même.
- **Lire deux fois** et souligner : qui, quoi, où, quand, comment, pourquoi.
- **Nommer** : le danger, la situation dangereuse, l'événement qui déclenche tout, le dommage.
- **Proposer** des mesures dans le bon ordre : supprimer le danger, protéger tout le monde, protéger la personne, informer.
- **Répondre avec les mots du texte**, une idée par ligne, et regarder le nombre de points pour savoir combien d'idées on attend.
> Une réponse courte et juste vaut mieux qu'un paragraphe vague. « Il doit porter des lunettes de protection » rapporte ; « il doit faire attention » ne rapporte rien.

# 11. Le schéma de l'apparition du dommage, sur un exemple
Léo perce un plafond, debout sur une chaise.
|Élément|Dans l'histoire|
|**Danger**|la hauteur|
|**Situation dangereuse**|Léo travaille en hauteur sur une chaise instable|
|**Événement déclenchant**|la chaise bascule|
|**Dommage**|fracture du poignet|
- **Supprimer** : préparer la pièce au sol quand c'est possible.
- **Protection collective** : plateforme avec garde-corps.
- **Protection individuelle** : casque, chaussures antidérapantes.
- **Formation et information** : choix du bon matériel d'accès.

# 12. Prendre soin de son corps au travail
- **Porter** : jambes fléchies, dos droit, charge près du corps, pas de rotation du buste. À deux ou avec un diable au-delà de ce que l'on porte sans forcer.
- **Genoux** : genouillères et changement de position ; l'électricien passe des heures au ras du sol.
- **Bras en l'air** : pauses courtes et régulières, plateforme à la bonne hauteur.
- **Bruit** : à partir de 80 dB(A), l'employeur fournit des protections ; à partir de 85 dB(A), on doit les porter.
- **Poussière** : aspiration à la source et masque adapté. Un masque en papier ordinaire ne protège pas de l'amiante ni de la silice.
> Les **troubles musculo-squelettiques** sont la première maladie professionnelle. Ils arrivent sans accident, à force de petits gestes.

# 13. Sommeil, écrans, alcool, drogues : le lien avec le chantier
- Manquer de sommeil allonge les réactions, comme l'alcool.
- Le cannabis reste actif bien après la sensation : conduire ou travailler en hauteur devient dangereux.
- Certains **médicaments** portent un pictogramme de vigilance : on en parle au médecin ou au pharmacien.
- En parler n'est pas trahir : infirmerie, médecin du travail, ou une ligne d'écoute peuvent aider, toi ou un collègue.
`
);

coursPlus(
  'pv',
  `
# 9. Dimensionner une chaîne, exemple résolu
Modules : 425 Wc, Voc = 38 V, Vmp = 32 V, Impp = 13,3 A, coefficient de tension −0,27 %/°C. Onduleur : 600 V au maximum, plage de travail 150 à 500 V.
- Projet : **10 modules** en série, soit 4 250 Wc.
- Tension de travail à 25 °C : 10 × 32 = **320 V**. Elle est dans la plage.
- Tension à vide à 25 °C : 10 × 38 = 380 V.
- Par **−10 °C**, il y a 35 °C d'écart : 35 × 0,27 = +9,5 %. Tension : 380 × 1,095 = **416 V**. C'est sous 600 V : bon.
- L'été, à 70 °C sur le toit : 45 °C d'écart, −12 %. Tension de travail : 320 × 0,88 = **281 V** : toujours dans la plage.
! On vérifie toujours la tension **par grand froid** : c'est elle qui peut détruire l'onduleur.

# 10. L'ombre, l'orientation, l'inclinaison
- Plein **sud** et environ **30°** : le meilleur rendement sur l'année en France.
- Est-ouest : un peu moins d'énergie, mais répartie du matin au soir. C'est souvent mieux en autoconsommation.
- L'**ombre** d'une cheminée sur un seul module peut faire chuter toute la chaîne. Solutions : diodes de dérivation, optimiseurs ou micro-onduleurs.
- Il faut laisser circuler l'air sous les modules : chauds, ils produisent moins.

# 11. L'ordre de mise en service et d'arrêt
- **Avant** : contrôle visuel, polarité de chaque chaîne, tension à vide, isolement, continuité des terres.
- **Mise en service** : fermer les côtés continu et alternatif dans l'ordre donné par la notice de l'onduleur, puis attendre sa synchronisation avec le réseau.
- **Arrêt** : couper l'**alternatif** d'abord, puis l'interrupteur **continu**. L'onduleur s'arrête et le courant devient nul avant qu'on touche aux connecteurs.
! Débrancher un connecteur en charge crée un arc continu qui ne s'éteint pas. C'est la règle numéro un sur un toit.

# 12. « Ma production a baissé » : chercher la cause
|Constat|Pistes|
|baisse lente, partout|saleté, vieillissement normal, météo|
|une chaîne sur deux à zéro|connecteur, fusible ou interrupteur continu|
|onduleur en défaut d'isolement|connecteur mouillé, câble blessé, souvent après la pluie|
|onduleur arrêté en plein soleil|tension du réseau trop haute, coupure côté alternatif|
|une pointe manquante à heure fixe|une ombre : arbre qui a poussé, antenne neuve|
~ Avant de monter sur le toit, lis le suivi de production : la forme de la courbe donne souvent la réponse.
`
);

coursPlus(
  'irve',
  `
# 9. Étude d'une borne chez un particulier
Maison, abonnement 9 kVA monophasé, chauffage au gaz, garage à 18 m du tableau. Le client roule 60 km par jour.
- **Besoin** : environ 18 kWh aux 100 km, donc 60 km = **11 kWh** par jour.
- **À 3,7 kW**, il faut 3 heures ; à **7,4 kW**, 1 h 30. La nuit entière est disponible : la puissance maximale n'est pas indispensable.
- **Abonnement** : une borne à 7,4 kW laisserait moins de 2 kVA à la maison. On choisit une borne 7,4 kW **pilotée**, qui baisse toute seule selon la consommation.
- **Circuit** : dédié, 10 mm² sous 40 A si la notice le demande, différentiel 30 mA type A avec détection de courant continu dans la borne, ou type B.
- **Chute de tension** : 2 × 0,0225 × 18 × 32 / 10 = **2,6 V**, soit 1,1 % : très bien.
- **Avant tout** : contrôler la prise de terre et l'état du tableau.
> Bien conseiller, ce n'est pas vendre la plus grosse borne : c'est répondre au besoin réel avec une installation sûre.

# 10. Calculer un temps de charge
= Temps (h) = énergie à remettre (kWh) / puissance (kW)
- Batterie de **50 kWh**, de 20 % à 80 % : il manque 60 %, soit **30 kWh**.
- Sur une prise renforcée de 3,7 kW : 30 / 3,7 = **8,1 h**.
- Sur une borne de 7,4 kW : 30 / 7,4 = **4,1 h**.
- On ajoute environ 10 % pour les pertes.
! La puissance réelle est limitée par le **plus faible** des trois : la borne, le câble, le chargeur de la voiture. Une voiture qui n'accepte que 7,4 kW en alternatif ne chargera pas plus vite sur une borne de 22 kW.

# 11. Pourquoi une prise ordinaire n'est pas faite pour ça
Une prise domestique supporte 16 A, mais pas pendant dix heures chaque nuit.
- Les contacts chauffent, le plastique fatigue, et la prise peut brûler.
- La **prise renforcée** a des contacts prévus pour cet usage et un circuit dédié.
- En dépannage sur une prise ordinaire, le câble de la voiture limite le courant, souvent autour de 8 à 10 A.
~ Une prise de garage brunie et une voiture électrique devant la porte : la cause est trouvée. Il faut remplacer la prise, contrôler la ligne et proposer un vrai point de recharge.

# 12. La borne refuse de charger : par où commencer ?
- **Voyant éteint** : alimentation, disjoncteur, différentiel.
- **Défaut de terre affiché** : continuité du conducteur de protection, valeur de la prise de terre.
- **Tout est vert, mais rien ne charge** : programmation d'heures creuses, badge ou application, réglage de la voiture.
- **Le différentiel déclenche** : essayer avec une autre voiture ou un simulateur de véhicule pour savoir qui est en cause.
- **La charge s'arrête au bout de dix minutes** : échauffement, délestage ou chute de tension.
`
);

coursPlus(
  'maths',
  `
# 9. Résoudre un problème sans se perdre
La méthode en cinq lignes, à écrire à chaque fois :
- **Je cherche** : la grandeur et son unité.
- **Je connais** : les valeurs du texte, converties.
- **J'utilise** : la formule.
- **Je calcule** : avec les nombres, puis le résultat et son unité.
- **Je vérifie** : est-ce un ordre de grandeur possible ?
~ « Un chauffe-eau de 2,4 kW fonctionne 5 h 30 sous 230 V. Énergie et courant ? » Je connais P = 2,4 kW = 2 400 W et t = 5,5 h. E = 2,4 × 5,5 = **13,2 kWh**. I = 2 400 / 230 = **10,4 A**. Vérification : un circuit de 20 A convient, c'est logique.
> Même si le résultat est faux, une démarche claire rapporte des points.

# 10. Isoler une grandeur sans erreur
Une formule est une balance : ce que tu fais d'un côté, tu le fais de l'autre.
- P = U × I, je cherche I : je divise les deux côtés par U, donc **I = P / U**.
- ΔU = 2 × ρ × L × I / S, je cherche S : **S = 2 × ρ × L × I / ΔU**. S et ΔU échangent leur place.
- P = U² / R, je cherche U : U² = P × R, donc **U = √(P × R)**.
- Contrôle : remets ton résultat dans la formule de départ.

# 11. Pythagore et Thalès sur le chantier
- **Vérifier un angle droit** : mesure 60 cm sur un mur et 80 cm sur l'autre. La diagonale doit faire **100 cm** (60² + 80² = 100²).
- **Hauteur d'une échelle** : longue de 4 m, le pied à 1 m du mur : √(4² − 1²) = √15 = **3,87 m**.
- **Mesurer une hauteur avec une ombre** : un bâton de 1 m fait une ombre de 0,8 m ; le poteau fait une ombre de 6,4 m. Hauteur : 6,4 / 0,8 = **8 m**.

# 12. Un mini-devis de A à Z
- Matériel : 340 € HT. Main-d'œuvre : 7 h à 42 € = 294 € HT. Déplacement : 35 € HT.
- Total HT : 340 + 294 + 35 = **669 €**.
- Remise de 5 % sur le matériel : 340 × 0,05 = 17 €. Nouveau total HT : **652 €**.
- TVA à 10 % (rénovation d'un logement de plus de 2 ans) : 65,20 €.
- Total TTC : **717,20 €**.
- Acompte de 30 % : 717,20 × 0,30 = **215,16 €**.
`
);

coursPlus(
  'general',
  `
# 6. Écrire un texte clair, même quand on n'aime pas écrire
- **Avant** : note tes idées en vrac pendant cinq minutes, puis numérote-les.
- **Pendant** : une idée par paragraphe, des phrases courtes, un verbe conjugué dans chaque phrase.
- **Après** : relis trois fois. Une fois pour le sens, une fois pour les verbes et leurs accords, une fois pour les pluriels.
- Des liens utiles : *d'abord*, *ensuite*, *par exemple*, *mais*, *c'est pourquoi*, *enfin*.
~ Au lieu de « c'était bien », écris ce que tu as vu, entendu, ressenti. « Le tableau s'est allumé d'un coup, et tout le couloir a applaudi. » On y est.

# 7. Comprendre une question d'examen
|Verbe|On attend|
|Citer, relever|recopier l'information du texte, avec des guillemets|
|Expliquer|dire pourquoi, avec « car » ou « parce que »|
|Décrire|dire comment c'est, détail par détail|
|Comparer|un point commun **et** une différence|
|Justifier|donner la preuve de sa réponse|
|Argumenter|donner son avis, une raison et un exemple|
> Regarde le nombre de points : deux points, ce sont souvent deux idées.

# 8. Réussir un oral
- Se présenter, annoncer le sujet et le plan en deux phrases.
- Parler lentement, regarder le jury, garder une feuille avec des **mots-clés** et pas de phrases.
- Un document se présente toujours pareil : **nature, auteur, date, sujet**, puis ce qu'il nous apprend.
- Question difficile : reformule-la, prends deux secondes, réponds à ce que tu sais.
- S'entraîner **à voix haute** en se chronométrant : c'est là que l'on découvre ce qui manque.

# 9. L'anglais du chantier, prêt à servir
|Français|Anglais|
|Coupez le courant, s'il vous plaît.|Please switch off the power.|
|Où est le tableau électrique ?|Where is the electrical panel?|
|Le disjoncteur a déclenché.|The circuit breaker has tripped.|
|Attention, c'est sous tension.|Be careful, it is live.|
|Il me faut un tournevis isolé.|I need an insulated screwdriver.|
|Je suis apprenti électricien.|I am an apprentice electrician.|
|Le travail sera fini demain.|The work will be finished tomorrow.|
- Notices : *wire* fil, *cable* câble, *earth* ou *ground* terre, *neutral* neutre, *live* ou *line* phase, *load* charge, *supply* alimentation, *rated* nominal, *fuse* fusible, *switch* interrupteur, *socket* prise.
`
);

coursPlus(
  'tableau',
  `
# 13. Composer le tableau d'un T3, pas à pas
- **1. Lister les circuits** : 2 éclairages (16 A), 2 prises (20 A), prises cuisine (20 A), plaque (32 A), four, lave-linge, lave-vaisselle (20 A chacun), VMC (2 A), volets (16 A), chauffe-eau (20 A). Total : **12 circuits**.
- **2. Choisir les différentiels** : au moins deux de 30 mA. Avec 12 circuits, on en prend souvent trois, pour qu'un défaut ne prive pas tout le logement.
- **3. Placer** plaque et lave-linge sous un **type A**.
- **4. Séparer** éclairage et prises d'une même zone sur deux différentiels, et séparer les appareils qui fuient naturellement (chauffe-eau, lave-linge, informatique).
- **5. Compter la place** : un disjoncteur phase + neutre occupe 1 module, un différentiel 2 modules. 12 + 3 × 2 = 18, plus environ 3 pour le contacteur jour-nuit et sa protection : 21 modules.
- **6. Ajouter 20 %** de réserve : 21 × 1,2 ≈ 25 modules. Deux rangées de 13 suffisent tout juste ; trois rangées donnent du confort.
> Un tableau trop juste est un tableau à refaire dans cinq ans.

# 14. L'ordre de câblage qui évite les erreurs
- Poser les rails, les borniers et les modules, **sans fil**, pour contrôler l'implantation.
- Raccorder les **terres** : une borne par conducteur.
- Raccorder l'arrivée et les différentiels, puis les **peignes**.
- Raccorder les départs **circuit par circuit** : phase et neutre ensemble sur leur disjoncteur, étiquette tout de suite.
- Resserrer, tirer sur chaque fil, poser les obturateurs.
- Fermer, puis contrôler avant la mise sous tension.
! L'erreur la plus fréquente : le **neutre** d'un circuit raccordé sous un autre différentiel que sa phase. Tout paraît normal jusqu'au premier appareil branché, puis ça déclenche.

# 15. Lire un tableau inconnu en trois minutes
- **Arrivée** : par où entre le courant, quel est l'appareil général et son calibre ?
- **Rangées** : chacune commence souvent par un différentiel. Note son type et sa sensibilité.
- **Départs** : compare le calibre avec la section du fil visible. 20 A sur du 1,5 mm², c'est une anomalie.
- **Signes d'alerte** : plastique bruni, odeur, fils de couleurs fantaisistes, double serrage sous une borne non prévue, aucun repère.
- **Pilotage** : contacteur jour-nuit, télérupteurs, délesteur, parafoudre et son voyant.
~ Une photo avant de commencer, c'est gratuit, et cela t'a déjà sauvé avant même d'en avoir besoin.
`
);

coursPlus(
  'pieces',
  `
# 11. Tracer les volumes d'une salle de bains, avec un mètre
Baignoire de 1,70 × 0,70 m contre un mur, plafond à 2,50 m.
- **Volume 0** : l'intérieur de la baignoire.
- **Volume 1** : au-dessus de la baignoire, jusqu'à **2,25 m** de hauteur.
- **Volume 2** : une bande de **60 cm** autour du volume 1, sur la même hauteur.
- **Hors volumes** : tout le reste, avec des appareils adaptés et protégés par 30 mA.
- Une prise 2P+T ordinaire : au plus près à **60 cm** du bord de la baignoire.
~ Le lave-linge est à 45 cm de la baignoire : il est en volume 2. On le déplace, ou on installe une paroi fixe, si elle répond aux règles de la norme.
> Trace les volumes **au sol et au mur au crayon** avant de placer la moindre boîte. C'est le moyen le plus sûr de ne pas se tromper.

# 12. Une cuisine bien pensée
- **Plan de travail** : 4 prises réparties au-dessus, à distance de l'évier et des feux.
- **Hotte** : une prise en hauteur, à 1,80 m du sol au moins.
- **Réfrigérateur** : une prise pour lui seul est un vrai confort, un circuit séparé évite de perdre le froid si un autre appareil déclenche.
- **Gros appareils** : un circuit spécialisé chacun, prise accessible sans démonter le meuble si possible.
- **Plaque** : sortie de câble 32 A, à 12 cm du sol environ, derrière le meuble.
- **Éclairage** : un point au plafond, un second sur le plan de travail.

# 13. Questions que l'on te posera souvent
- **« Puis-je mettre une prise au-dessus du lavabo ? »** Seulement hors volumes, sous 30 mA. Dans le volume 2, seule une prise rasoir avec transformateur de séparation est admise.
- **« Combien de prises pour la télé ? »** Près de la prise de communication du séjour, on prévoit plusieurs socles : télé, box, console et barre de son arrivent vite à cinq.
- **« Faut-il la terre dans les chambres ? »** Oui : toutes les prises et tous les points lumineux sont reliés à la terre.
- **« Je garde mes vieux interrupteurs ? »** Possible s'ils sont sûrs et si l'on respecte la norme sur la partie neuve. Un appareil fendu ou qui chauffe se remplace.
- **« Un éclairage extérieur, c'est obligatoire ? »** Oui, à chaque entrée principale ou de service.

# 14. Accessibilité : penser à tous
- Commandes, prises et tableau accessibles entre 0,90 et 1,30 m quand l'accessibilité est exigée.
- Une commande d'éclairage **à l'entrée** de chaque pièce, avec une prise à proximité.
- Interrupteurs contrastés ou lumineux, faciles à trouver la nuit.
- Pour une personne âgée : chemin lumineux automatique entre la chambre et les toilettes, volets motorisés, prises plus hautes.
`
);

coursPlus(
  'depannage',
  `
# 10. Cinq pannes racontées
## Le radiateur qui fait sauter le disjoncteur le soir
Le client a tout changé, sauf le bon coupable. Le circuit porte le radiateur, la télé et une bouilloire : 2 000 + 200 + 2 200 = 4 400 W, soit **19 A** sur un 16 A. Ce n'est pas une panne, c'est une **surcharge**. Solution : un circuit séparé pour le chauffage.
## La prise qui marche une fois sur deux
Au repos, 231 V. En branchant un aspirateur : 170 V, et un grésillement. Une borne mal serrée dans la boîte **précédente**. La panne n'était pas dans la prise testée.
## Le différentiel des jours de pluie
Tout va bien l'été. L'automne, il saute la nuit. On isole l'éclairage extérieur : il tient. Un presse-étoupe oublié, de l'eau dans la boîte. On sèche, on remplace, on rend étanche, on remesure l'isolement.
## L'interphone muet
La platine est neuve, le combiné aussi. La tension au transformateur est bonne, mais nulle en haut : une perceuse a coupé le câble derrière un cadre posé la veille. **Demander ce qui a changé** aurait fait gagner une heure.
## La maison où les lampes brillent trop
Certaines lampes sont éblouissantes, d'autres faibles, et une box a grillé. En triphasé, c'est le signe d'un **neutre coupé**. On coupe tout, on n'essaie rien, on cherche la connexion ou on appelle le distributeur.

# 11. L'arbre de décision à garder en tête
- **Plus rien nulle part** → compteur et disjoncteur de branchement → le quartier est-il éclairé ?
- **Une partie seulement** → un différentiel déclenché ? → fuite à la terre, méthode des circuits un par un.
- **Un seul circuit** → un disjoncteur déclenché ? → tout de suite : court-circuit ; après un moment : surcharge.
- **Un seul point** → appareil, puis tension, puis connexions, puis boîte précédente.
- **Intermittent** → serrage, échauffement, humidité, mouvement d'un câble.
> Va toujours **du général au particulier**, et change **une seule chose à la fois** : sinon, tu ne sauras pas ce qui a réparé.

# 12. Les pièges qui font perdre des heures
- Croire le client sur la cause : il décrit très bien les symptômes, rarement l'origine.
- Remplacer avant de mesurer.
- Oublier les appareils branchés : débrancher tout est souvent le test le plus rapide.
- Ne mesurer qu'à vide.
- S'arrêter à la première anomalie trouvée : il peut y en avoir deux.
- Repartir sans avoir fait fonctionner l'installation devant le client.
`
);

coursPlus(
  'industriel',
  `
# 10. Découvrir une armoire inconnue
- **Dehors** : plaque d'identification, tension, schéma dans la porte, voyants et boutons.
- **Du haut vers le bas**, en général : arrivée et sectionnement, protections, commande, automate, puis borniers.
- **Trois familles de conducteurs** : puissance (gros, noir ou de couleur), commande alternative (souvent rouge), commande continue 24 V (souvent bleu foncé). Les couleurs exactes sont données par le dossier de la machine.
- **Les orange** : dans beaucoup d'armoires de machines, ils restent **sous tension** même sectionneur ouvert. On s'en méfie particulièrement.
- **Les repères** : bornier X1 pour la puissance, X2 pour la commande… le schéma indique le folio et la colonne.
! L'interrupteur général ne coupe pas forcément tout : éclairage d'armoire, prise de service, alimentation venant d'une autre machine. On vérifie partout où l'on met les mains.

# 11. Brancher un capteur 3 fils
- **Marron** : + 24 V. **Bleu** : 0 V. **Noir** : signal.
- **PNP** : quand il détecte, le fil noir passe à **+ 24 V**. C'est le plus courant en Europe.
- **NPN** : quand il détecte, le fil noir passe à **0 V**.
- **NO** : pas de signal au repos. **NC** : signal au repos, coupé quand il détecte.
- Détecteur **inductif** : métaux uniquement, à quelques millimètres. **Capacitif** : presque toutes les matières. **Photoélectrique** : à distance, avec un faisceau.
~ Le voyant du capteur s'allume mais l'automate ne voit rien : mesure entre noir et bleu. 24 V ? Le capteur est bon, cherche le fil jusqu'à la carte d'entrée. 0 V ? Mauvais type de capteur, ou sortie en panne.

# 12. Lire un grafcet simple
Un **grafcet** décrit une machine par étapes. Exemple d'une porte automatique :
- **Étape 0** : attente. On passe à l'étape 1 si quelqu'un est détecté.
- **Étape 1** : ouvrir. On passe à l'étape 2 quand le capteur « porte ouverte » est atteint.
- **Étape 2** : attendre 5 s. On passe à l'étape 3 quand le temps est écoulé et que personne n'est là.
- **Étape 3** : fermer. On revient à 0 quand la porte est fermée, ou à 1 si quelqu'un arrive.
> Une étape = une **action**. Une transition = une **condition**. En dépannage, demande-toi : à quelle étape est-elle bloquée, et quelle condition manque ? Tu sauras aussitôt quel capteur regarder.

# 13. Se comporter dans un atelier
- Suivre les allées, regarder les chariots, porter les EPI affichés.
- Ne jamais neutraliser un protecteur, un capteur de porte ou un arrêt d'urgence.
- Prévenir la production **avant** d'arrêter une machine, et avant de la remettre en marche.
- Consigner toutes les énergies : électrique, mais aussi **pneumatique**, hydraulique, ressorts et charges suspendues.
- Noter l'intervention : l'équipe de nuit doit savoir ce que tu as fait.
`
);
