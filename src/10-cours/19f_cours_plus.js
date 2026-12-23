/**
 * Cours approfondis (1/2)
 *
 * Suite de chaque cours : explications plus longues, exemples résolus, cas de chantier (lignes « ~ »), pièges.
 * coursPlus(id, texte) ajoute les sections à la fin du cours du module ; elles profitent donc aussi à la recherche,
 * aux rappels de cours et au carnet. Garder la numérotation à la suite.
 */

function coursPlus(id, t) {
  const m = MODS.find(x => x.id === id);
  // le texte d'origine sert encore à fabriquer les questions de l'Ascension et les mots croisés
  if (m.cours0 == null) m.cours0 = m.cours;
  m.cours = m.cours.trimEnd() + '\n\n' + t.trim() + '\n';
}

coursPlus(
  'bases',
  `
# 10. Suivre le courant dans un vrai circuit
Pour comprendre un montage, prends toujours le même chemin : **générateur → fil aller → commande → récepteur → fil retour → générateur**. Si tu peux faire le tour avec le doigt sans lever la main, le circuit est fermé et le courant passe.
- Le **générateur** (pile, transformateur, réseau) maintient la tension : il pousse.
- Le **récepteur** (lampe, moteur, résistance) transforme l'énergie électrique en lumière, mouvement ou chaleur.
- La **commande** (interrupteur) ouvre ou ferme le passage. Elle ne consomme rien : fermée, elle a environ 0 V à ses bornes ; ouverte, elle a toute la tension.
- Les **fils** ont une très faible résistance. On les oublie dans les petits calculs, jamais sur une grande longueur.
> Le courant n'est pas « usé » par la lampe : il ressort autant d'ampères qu'il en entre. C'est l'**énergie** qui est consommée, pas le courant.
~ Une lampe ne s'allume pas alors qu'il y a 230 V à l'interrupteur. Le courant ne fait pas le tour : le neutre est peut-être coupé. Beaucoup de débutants ne vérifient que l'aller et oublient le retour.

# 11. Un exemple résolu, en série puis en parallèle
On dispose d'une alimentation de **12 V** et de deux résistances : R1 = 4 Ω et R2 = 2 Ω.
## Montage en série
- Résistance totale : Réq = 4 + 2 = **6 Ω**.
- Courant, le même partout : I = 12 / 6 = **2 A**.
- Tension de chacune : U1 = 4 × 2 = **8 V** et U2 = 2 × 2 = **4 V**. Vérification : 8 + 4 = 12 V.
## Montage en parallèle
- Chacune reçoit **12 V**.
- I1 = 12 / 4 = **3 A** et I2 = 12 / 2 = **6 A**.
- Courant total : 3 + 6 = **9 A**. Résistance équivalente : 12 / 9 ≈ **1,33 Ω**, plus petite que 2 Ω.
> Mêmes résistances, même source, mais le courant total passe de 2 A à 9 A. C'est pour cela qu'ajouter des appareils sur une multiprise fait monter le courant jusqu'à la surcharge.

# 12. Le mauvais contact expliqué par la loi d'Ohm
Une borne mal serrée se comporte comme une petite résistance placée **en série** avec l'appareil.
- Supposons 0,5 Ω à la borne et un radiateur qui prend 10 A.
- Tension perdue à la borne : U = 0,5 × 10 = **5 V**. L'appareil marche presque normalement.
- Puissance dégagée à la borne : P = R × I² = 0,5 × 10² = **50 W**, concentrés sur quelques millimètres. Le plastique brunit, puis fond.
! Le disjoncteur ne voit rien : le courant reste à 10 A. Seuls un bon serrage et un contrôle évitent l'incendie.

# 13. Les erreurs classiques à ne plus faire
- Mesurer une résistance sous tension : le résultat est faux et l'appareil peut griller.
- Oublier de convertir : 30 mA = 0,03 A, pas 0,3 A.
- Croire que 230 V « passent » dans un fil : une tension existe **entre deux points**, c'est le courant qui passe.
- Brancher un ampèremètre en parallèle : il se comporte comme un fil et provoque un court-circuit.
- Penser que l'électricité « va d'abord vers le plus facile » : elle prend **tous** les chemins à la fois, chacun selon sa résistance.
`
);

coursPlus(
  'puissance',
  `
# 8. Choisir un abonnement, pas à pas
La puissance souscrite doit couvrir ce qui fonctionne **en même temps**, pas la somme de tous les appareils.
- **Étape 1** : liste les gros appareils (chauffage, cuisson, eau chaude, lave-linge, voiture).
- **Étape 2** : imagine le pire moment réaliste, souvent un soir d'hiver.
- **Étape 3** : additionne, puis prends le palier au-dessus : 3, 6, 9, 12 kVA…
~ Appartement chauffé au gaz : four 2 500 W, plaque à moitié 3 500 W, lave-linge 2 000 W, divers 500 W. Total : 8 500 W, donc 9 kVA. Si le client accepte de lancer le lave-linge la nuit, 6 500 W : encore trop pour 6 kVA. En décalant aussi le four, 6 kVA suffisent.
> kW et kVA sont égaux quand cos φ = 1. Avec beaucoup de moteurs, les kVA dépassent les kW.

# 9. Lire une facture et trouver les gaspillages
Une facture se compose d'un **abonnement** fixe (selon les kVA) et d'une **consommation** (kWh × prix du kWh), plus des taxes.
- Consommation annuelle = nouvel index − ancien index, en kWh.
- Une veille de 10 W allumée toute l'année : 0,010 × 24 × 365 = **87,6 kWh**. À 0,20 € le kWh, cela fait environ 17,50 € pour rien.
- Une ampoule de 60 W remplacée par une LED de 8 W, 3 h par jour : (60 − 8) × 3 × 365 / 1 000 = **57 kWh** économisés par an.
> Les gros postes sont ceux qui **chauffent** : chauffage, eau chaude, cuisson, séchage. Une veille compte peu à l'heure, mais elle dure 8 760 heures par an.

# 10. Puissance utile et puissance absorbée : l'exemple du moteur
Une pompe porte sur sa plaque : 1,5 kW, 230 V, cos φ 0,85, rendement 0,78.
- 1,5 kW est la puissance **utile**, celle donnée à la pompe.
- Puissance absorbée : 1 500 / 0,78 = **1 923 W**.
- Courant : I = P / (U × cos φ) = 1 923 / (230 × 0,85) = **9,8 A**.
! Si tu calcules avec 1 500 W sans rendement ni cos φ, tu trouves 6,5 A : la protection et le câble seraient mal choisis.

# 11. Reconnaître une surcharge avant qu'elle arrive
- Une prise 16 A supporte 230 × 16 = **3 680 W** au total, multiprise comprise.
- Radiateur 2 000 W + bouilloire 2 200 W sur la même multiprise : 4 200 W, soit 18,3 A. La prise chauffe.
- Les multiprises en cascade n'augmentent pas la puissance disponible : c'est toujours la première prise qui porte tout.
~ Réflexe à donner au client : un appareil qui **chauffe** se branche seul, directement sur une prise murale.
`
);

coursPlus(
  'alternatif',
  `
# 6. Pourquoi avoir choisi l'alternatif ?
- On change facilement sa tension avec un **transformateur**, qui ne fonctionne pas en continu. On transporte donc l'énergie sous 400 000 V avec un faible courant, puis on l'abaisse près des maisons.
- Les **alternateurs** des centrales le produisent directement.
- Le courant passe par **zéro 100 fois par seconde** : l'arc qui apparaît à l'ouverture d'un contact s'éteint plus facilement qu'en continu.
> Un interrupteur prévu pour 230 V alternatif ne coupe pas forcément 230 V continu : l'arc ne s'y éteint pas tout seul. C'est capital en photovoltaïque.

# 7. Un exemple complet en monophasé
Un moteur monophasé consomme **1 500 W** sous 230 V avec cos φ = 0,8.
- Courant : I = P / (U × cos φ) = 1 500 / (230 × 0,8) = **8,15 A**.
- Puissance apparente : S = U × I = 230 × 8,15 = **1 875 VA**.
- Puissance réactive : Q = √(1 875² − 1 500²) = **1 125 var**.
- Un radiateur de 1 500 W n'aurait pris que 6,5 A : le moteur demande 25 % de courant en plus pour la même puissance active.
> C'est **S** qui fixe la taille des câbles et du transformateur, et **P** que l'on transforme en travail.

# 8. Comprendre les 120° du triphasé
Imagine trois manèges identiques qui démarrent l'un après l'autre, à un tiers de tour d'écart. Quand l'un est en haut, les deux autres sont en bas : à chaque instant, la **somme des trois tensions est nulle**.
- Si les trois phases sont chargées pareil, les courants se compensent : le neutre ne transporte rien.
- Si une seule phase travaille, tout son courant revient par le neutre.
- Entre deux phases, on ne trouve ni 460 V ni 0 V mais 230 × √3 = 400 V, car les deux ondes ne sont pas en face l'une de l'autre.
~ Dans le Labo 3D, ouvre « Le triphasé dans l'espace » : tu verras les trois vecteurs tourner et le point neutre se déplacer quand on coupe le neutre.

# 9. Équilibrer les phases, et le danger du neutre coupé
On répartit les circuits monophasés sur les trois phases pour que les courants soient proches.
- Exemple : 20 A sur L1, 18 A sur L2, 22 A sur L3 : bon équilibre, le neutre est peu chargé.
- **Neutre coupé** en amont : les appareils se retrouvent en série entre deux phases. Les phases peu chargées peuvent monter bien au-dessus de 230 V et tout griller, les autres descendent.
! On ne coupe jamais le neutre seul, et on vérifie son serrage avec le même soin que celui des phases.

# 10. Les harmoniques, en deux minutes
Les alimentations électroniques (LED, ordinateurs, variateurs) prennent le courant par petites pointes. Ce courant déformé contient des fréquences multiples de 50 Hz : les **harmoniques**.
- Celles de rang 3 (150 Hz) **s'additionnent dans le neutre** au lieu de s'annuler.
- Conséquences : neutre qui chauffe, transformateurs bruyants, déclenchements gênants.
- Parades : neutre de section suffisante, filtres, répartition des charges, appareils de qualité.
`
);

coursPlus(
  'mesures',
  `
# 9. La bonne routine avant chaque mesure
- **Regarder** : cordons intacts, pointes protégées, pile en état, catégorie CAT adaptée au lieu.
- **Choisir** : la fonction, puis le calibre le plus grand si l'appareil n'est pas automatique.
- **Tester** : sur une source connue pour une tension, en touchant les deux pointes pour une continuité.
- **Annoncer** : dans ta tête, la valeur attendue. Si le résultat ne ressemble pas à l'attendu, on s'arrête et on cherche pourquoi.
> Mesurer sans savoir ce qu'on attend, c'est lire un nombre. Mesurer en ayant une idée, c'est faire un diagnostic.

# 10. Interpréter une valeur bizarre
|Tu lis|Cela veut souvent dire|Ce que tu fais|
|OL en continuité|circuit ouvert : fil coupé, borne oubliée, interrupteur ouvert|ferme les interrupteurs, puis recherche tronçon par tronçon|
|60 à 120 V sur un fil débranché|tension induite par un câble voisin|refais la mesure avec un appareil basse impédance ou un VAT|
|−12 V en continu|les cordons sont inversés|rien de grave, la valeur est bonne|
|230 V aux bornes d'un interrupteur fermé|son contact ne se ferme pas|consigne et remplace-le|
|0 V entre phase et neutre, 230 V entre phase et terre|neutre coupé|remonte la ligne vers le tableau|
|0,00 A à la pince|la pince entoure phase et neutre ensemble, ou rien ne consomme|serre un seul fil et mets un appareil en marche|

# 11. Mesurer en charge ou à vide
Une mesure de tension **à vide** (rien ne fonctionne) ne montre pas un mauvais contact : sans courant, il n'y a pas de chute de tension.
- À vide, une prise affiche 232 V : tout semble parfait.
- Avec un radiateur de 2 000 W, elle tombe à 208 V : 24 V sont perdus en route.
- Le courant est alors d'environ 7,9 A. Puissance perdue : 24 × 7,9 ≈ **190 W** de chaleur, quelque part dans la ligne.
~ Le bon ordre : mesure au tableau en charge, puis à la prise en charge. Si le tableau reste à 230 V, la perte est entre les deux. Coupe, consigne et contrôle chaque connexion.

# 12. Mesurer une installation complète
Avant la mise sous tension, l'ordre n'est pas un hasard :
- **Continuité des terres** d'abord : sans elle, les autres mesures n'ont pas de sens.
- **Isolement** ensuite, sous 500 V continu, récepteurs débranchés : au moins 0,5 MΩ.
- **Prise de terre**, barrette ouverte.
- Puis, sous tension : **tensions**, **différentiels** (temps et seuil), **essais** de fonctionnement.
> Écris chaque valeur avec son unité, même quand elle est bonne. Une case cochée sans valeur ne prouve rien.
~ Dans le Labo 3D, l'atelier « Mise en service » te fait faire ces mesures, avec trois défauts cachés.
`
);

coursPlus(
  'reseau',
  `
# 7. Du poteau au tableau : le branchement
- Le **coffret de branchement**, en limite de propriété, contient le coupe-circuit et souvent le compteur.
- **Branchement de type 1** : le logement est proche (30 m au plus), le disjoncteur de branchement est **dans** le logement.
- **Branchement de type 2** : le logement est plus loin, le disjoncteur de branchement reste **en limite de propriété**. La liaison jusqu'à la maison appartient au client : il faut la dimensionner pour la chute de tension, et prévoir une coupure générale dans le logement.
- La limite entre le réseau public et l'installation du client se trouve aux **bornes de sortie du disjoncteur de branchement**.
! Tout ce qui est en amont est au distributeur : on ne déplombe pas, on n'ouvre pas. En cas de problème, on l'appelle.

# 8. La tension que tu mesures vraiment
Le distributeur doit fournir 230 V avec une tolérance de **±10 %**, soit de **207 à 253 V**.
- Une tension un peu basse le soir vient de la consommation du quartier.
- Une tension qui varie brusquement quand on met un appareil en marche fait penser à un **neutre** mal serré.
- Au-dessus de 253 V, on prévient le distributeur : les appareils électroniques souffrent.

# 9. Ce que sait faire un compteur Linky
- Mesurer l'énergie et afficher la **puissance appelée** en VA.
- **Couper** si la puissance souscrite est dépassée trop longtemps. On réarme avec le bouton + du compteur, après avoir arrêté des appareils.
- Fournir un **contact sec** (bornes C1-C2) pour les heures creuses : il pilote le contacteur jour-nuit.
- Envoyer des informations à un gestionnaire d'énergie par la **télé-information client** (bornes I1, I2 et A).
~ Le client dit : « plus rien ne marche, mais le disjoncteur est en haut ». Regarde le compteur : il a peut-être coupé pour dépassement de puissance.

# 10. Le défaut en schéma TT, calculé
Une phase touche la carcasse d'un lave-linge. Prise de terre du client : 50 Ω. Terre du neutre au transformateur : 10 Ω.
- Le courant fait le tour par le **sol** : Id = 230 / (50 + 10) = **3,8 A**.
- La carcasse monte à 50 × 3,8 = **192 V** : mortel.
- 3,8 A ne font pas déclencher un disjoncteur de 20 A. Mais c'est plus de 120 fois 30 mA : le **différentiel** coupe aussitôt.
> En TT, la terre et le différentiel forment une équipe : l'une rend le défaut visible, l'autre coupe.
`
);

coursPlus(
  'protections',
  `
# 10. Lire la face avant d'un disjoncteur
|Marquage|Signification|
|C16|courbe C, calibre 16 A|
|230 V ~|tension d'emploi alternative|
|4500 dans un rectangle|pouvoir de coupure : il sait couper un court-circuit de 4 500 A|
|3 dans un carré|classe de limitation d'énergie, 3 étant la meilleure|
|N et 1 / 2|bornes du neutre et de la phase|
|I - ON / O - OFF|position de la manette|
- Sur un différentiel, tu lis en plus : **IΔn 0,03 A** (sensibilité), le **type** (AC, A, F, B) avec son symbole, et la lettre **S** s'il est sélectif.
~ Avant de commander une pièce, photographie la face avant : toutes les caractéristiques y sont.

# 11. Que se passe-t-il pendant une surcharge ? Et pendant un court-circuit ?
Prenons un disjoncteur **C16**.
- **16 A** : il laisse passer sans limite de temps.
- **23 A** (1,45 fois) : le bilame chauffe. Il coupe en moins d'une heure.
- **41 A** (2,55 fois) : il coupe entre 1 et 60 secondes environ.
- **Au-delà de 160 A** (10 fois) : la bobine magnétique coupe presque instantanément, en quelques millisecondes.
> Une petite surcharge n'est donc pas coupée tout de suite. C'est voulu : un moteur qui démarre ou un aspirateur ne doivent pas tout éteindre.
! Un disjoncteur qui déclenche au bout de vingt minutes parle de **surcharge** ; un disjoncteur qui claque dès qu'on le réarme parle de **court-circuit**.

# 12. Pourquoi 30 mA d'un côté et 500 mA de l'autre ?
- Le **500 mA** du disjoncteur de branchement protège l'installation contre l'incendie et les défauts importants. Il ne protège pas directement une personne : 500 mA dans le corps, c'est mortel.
- Les **30 mA** du tableau protègent les personnes. Ils coupent avant que le courant soit fatal.
- Le 500 mA est souvent de type **S** : il attend un peu, pour laisser le 30 mA couper le premier. C'est la **sélectivité** différentielle.
~ Un défaut dans la salle de bains fait tomber tout le logement, disjoncteur de branchement compris ? L'appareil général n'est peut-être pas sélectif, ou le défaut est en amont des 30 mA.

# 13. Choisir le type de différentiel sans hésiter
- **Type AC** : circuits classiques (éclairage, prises ordinaires).
- **Type A** : au minimum pour la plaque de cuisson, le lave-linge et la recharge d'un véhicule.
- **Type F** : utile quand un appareil à variateur monophasé fait déclencher un type A sans défaut réel.
- **Type B** : quand un courant continu lissé est possible (certaines bornes, certains onduleurs ou variateurs triphasés).
- Un type supérieur peut remplacer un type inférieur : un A convient partout où un AC suffit.

# 14. La terre : à quoi sert chaque élément
- **Prise de terre** : le contact avec le sol (piquet, boucle à fond de fouille).
- **Conducteur de terre** : du sol à la barrette.
- **Barrette de mesure** : s'ouvre avec un outil, pour mesurer la prise de terre seule.
- **Conducteur principal de protection** : de la barrette au tableau.
- **Conducteurs de protection (PE)** : du tableau à chaque prise et chaque masse.
- **Liaison équipotentielle principale** : relie les canalisations métalliques qui entrent dans le bâtiment.
- **Liaison équipotentielle supplémentaire** : dans la salle de bains, elle relie les éléments conducteurs entre eux.
> Une chaîne vaut son maillon le plus faible : une seule borne desserrée et la machine à laver n'est plus protégée.
`
);

coursPlus(
  'cables',
  `
# 9. Choisir une section, la méthode complète
Exemple : alimenter un four de 3 500 W en 230 V, à 22 m du tableau, dans une gaine encastrée.
- **1. Courant d'emploi** : Ib = 3 500 / 230 = **15,2 A**.
- **2. Calibre** : le premier au-dessus, 16 A ou 20 A. La norme prévoit 20 A pour un circuit spécialisé de four.
- **3. Section** : 20 A en cuivre, c'est **2,5 mm²** au minimum en logement.
- **4. Chute de tension** : ΔU = 2 × 0,0225 × 22 × 15,2 / 2,5 = **6 V**, soit 2,6 %. C'est bon (5 % au maximum pour les usages autres que l'éclairage, 3 % pour l'éclairage).
> Le calibre protège le câble : courant d'emploi ≤ calibre ≤ courant admissible du câble.

# 10. Pourquoi la pose change tout
Le même câble ne supporte pas le même courant partout, parce qu'il ne refroidit pas pareil.
- **À l'air libre** ou sur chemin de câbles : il refroidit bien.
- **Encastré dans un isolant** : la chaleur reste, il faut baisser le courant.
- **Plusieurs circuits côte à côte** : ils se chauffent entre eux, on applique un facteur de groupement.
- **Local chaud** (chaufferie, combles l'été) : on applique un facteur de température.
~ Un câble de 6 mm² donné pour 41 A, avec trois autres circuits (facteur 0,65) dans un local à 40 °C (facteur 0,87) : 41 × 0,65 × 0,87 = **23 A** seulement.

# 11. Préparer un tirage propre
- Compte les conducteurs et vérifie la **règle du tiers** avant de tirer.
- Une gaine doit rester souple en coude : pas de pli, pas d'écrasement.
- Tire **tous les conducteurs d'un circuit ensemble**, dans la même gaine : phase, neutre et terre.
- Laisse 15 à 20 cm dans chaque boîte et repère aussitôt.
- Les gaines préfilées font gagner du temps, mais on contrôle quand même la section et les couleurs.
- Une gaine ICTA **orange** se cache entièrement dans la maçonnerie : cette couleur signale souvent un conduit propagateur de la flamme.

# 12. Une connexion réussie se voit et se tire
|Connexion|Pour quoi|Attention|
|Borne automatique (type Wago)|fils rigides, parfois souples selon le modèle|respecter la longueur de dénudage indiquée|
|Borne à vis|la plupart des appareils|serrer au couple, contrôler en tirant|
|Barrette de connexion (domino)|petites dérivations en boîte|section et nombre de fils limités|
|Cosse sertie|gros conducteurs, moteurs|pince et cosse de la bonne taille|
|Connexion bimétal|cuivre et aluminium|jamais de contact direct entre les deux métaux|
! Une épissure (fils torsadés et ruban isolant) est interdite. Toute connexion se fait dans une boîte **accessible**.
`
);

coursPlus(
  'eclairage',
  `
# 9. Combien de lumière dans la pièce ?
On part de l'**éclairement** souhaité, en lux, et de la surface.
|Lieu|Repère|
|Couloir, escalier|100 à 150 lux|
|Séjour, ambiance générale|100 à 200 lux|
|Plan de travail de cuisine, lavabo|300 à 500 lux|
|Bureau, lecture, écran|500 lux|
= Flux total (lm) = lux × surface (m²) / coefficient d'utilisation
~ Cuisine de 12 m², 300 lux, coefficient 0,6 : 300 × 12 / 0,6 = **6 000 lumens**. Avec des spots de 500 lm, il en faut 12 ; ou bien 4 dalles de 1 500 lm.
> Deux réflexes : éclairer **le plan de travail** et pas seulement le milieu de la pièce, et placer la lumière **devant** la personne pour qu'elle ne travaille pas dans son ombre.

# 10. Quelle commande choisir ?
- **Un seul accès** : simple allumage.
- **Deux accès** (couloir, chambre avec commande au lit) : va-et-vient.
- **Trois accès** : va-et-vient avec permutateur, ou télérupteur.
- **Plus de trois accès** : télérupteur.
- **Lieu de passage où l'on oublie d'éteindre** : minuterie ou détecteur.
- **Extérieur** : détecteur avec seuil crépusculaire, ou horloge.
- **Ambiance réglable** : variateur compatible avec les lampes.

# 11. Les LED et leurs petits caprices
- **Elle reste faiblement allumée** : le voyant de l'interrupteur ou un fil parallèle laisse passer un micro-courant. Solution : module compensateur, ou voyant raccordé au neutre.
- **Elle clignote avec un variateur** : lampe non dimmable, ou charge sous le minimum du variateur.
- **Elle meurt vite** : elle chauffe dans un luminaire fermé, ou l'isolant couvre un spot non prévu pour cela.
- **Le disjoncteur saute à l'allumage** : beaucoup de LED ensemble créent un pic de courant d'appel.
! Un spot encastré sous isolant doit être prévu pour cela, ou protégé par un capot : sinon, risque d'incendie.

# 12. Dépanner un éclairage avec méthode
- **Une seule lampe éteinte** : ampoule, puis tension à la douille, puis connexions.
- **Toutes les lampes du circuit éteintes** : disjoncteur, puis première boîte de la ligne.
- **Phase présente à la douille, mais 0 V entre phase et neutre** : neutre coupé.
- **Va-et-vient qui ne marche qu'une fois sur deux** : commun et navette inversés sur un des interrupteurs.
- **Télérupteur qui claque sans allumer** : la commande est bonne, regarde le contact et le circuit de puissance.
- **Télérupteur qui ne claque plus** : bobine, poussoir coincé ou alimentation de la commande.
`
);

coursPlus(
  'logement',
  `
# 9. Étude complète d'un T3 de 65 m²
Séjour de 28 m² avec cuisine ouverte, deux chambres, salle de bains, WC, couloir.
|Circuit|Contenu|Section|Protection|
|Éclairage 1|séjour, cuisine, couloir|1,5 mm²|16 A|
|Éclairage 2|chambres, salle de bains, WC|1,5 mm²|16 A|
|Prises 1|séjour (7), couloir (1)|2,5 mm²|20 A|
|Prises 2|chambres (6), salle de bains (1)|2,5 mm²|20 A|
|Prises cuisine|6 prises|2,5 mm²|20 A|
|Plaque|monophasée|6 mm²|32 A|
|Four, lave-linge, lave-vaisselle|3 circuits séparés|2,5 mm²|20 A chacun|
|VMC|en permanence|1,5 mm²|2 A|
|Volets|4 moteurs|1,5 mm²|16 A|
- Séjour : 28 / 4 = **7 prises** au minimum (une par tranche de 4 m²).
- Plus de 35 m² : **deux circuits d'éclairage** au moins.
- Répartition sur **deux différentiels** au minimum, un de type A pour la plaque et le lave-linge. L'éclairage et les prises d'une même pièce vont, si possible, sur des différentiels différents : on garde de la lumière en cas de coupure.
> Prévois toujours plus que le minimum : un tableau avec **20 % de place libre** et quelques prises en plus coûtent peu pendant les travaux, et très cher après.

# 10. L'ETEL et la GTL
- L'**ETEL** est l'espace réservé au tableau électrique et au coffret de communication : 60 cm de large et 25 cm de profondeur au minimum, du sol au plafond.
- On n'y met **rien d'autre** : ni tuyau d'eau, ni gaz, ni rangement.
- La **GTL** est la goulotte ou le volume qui rassemble les arrivées et les départs dans cet espace.
- Les organes de commande restent accessibles, ni trop haut ni trop bas, sans avoir à monter sur une chaise.

# 11. Implanter en pensant à ceux qui vivent là
- Interrupteur près de la porte, **côté poignée**, pas derrière le battant.
- Prises de chaque côté du lit et du canapé, là où l'on branche vraiment.
- Une prise près de la commande d'éclairage : utile pour l'aspirateur, et dans les logements accessibles.
- Dans la cuisine, prises **au-dessus** du plan de travail, loin de l'évier et des feux.
- Une prise ou un point lumineux dans les rangements profonds, un éclairage extérieur à chaque entrée.
~ Fais le tour du plan avec le client en racontant sa journée : « vous rentrez, il fait nuit, où est l'interrupteur ? ». On trouve ainsi la moitié des oublis.

# 12. Du plan à la livraison : le déroulé d'un chantier
- **Étude** : besoins, plan, bilan de puissance, devis signé.
- **Gros œuvre** : prise de terre, fourreaux.
- **Passage des gaines** : boîtes et conduits, avant la fermeture des cloisons.
- **Tirage** des conducteurs et repérage.
- **Appareillage** et tableau, après les peintures quand c'est possible.
- **Contrôles**, attestation de conformité, Consuel, mise en service.
- **Livraison** : explications au client, schéma et notices.
`
);

coursPlus(
  'schemas',
  `
# 7. Passer du plan au câblage : combien de fils dans la gaine ?
C'est la question qui fait trébucher à l'examen. Raisonne appareil par appareil, avec un **va-et-vient** :
- **Tableau → interrupteur 1** : la phase. Un seul conducteur utile pour la commande.
- **Interrupteur 1 → interrupteur 2** : les deux navettes.
- **Interrupteur 2 → lampe** : le retour.
- **Tableau → lampe** : neutre et terre.
- Si toutes les gaines passent par une boîte au plafond, la gaine de l'interrupteur 1 contient **3 fils** (phase et 2 navettes), celle de l'interrupteur 2 en contient **3** (2 navettes et retour), celle de la lampe **3** (retour, neutre, terre).
> Méthode : dessine d'abord le schéma développé (le fonctionnement), puis place les appareils sur le plan, puis fais passer chaque fil par son chemin. Compte ensuite ce qui traverse chaque gaine.

# 8. Lire un schéma développé de contacteur, ligne par ligne
Prends la commande marche-arrêt et lis de haut en bas :
- La **phase** de commande passe par la protection.
- Elle traverse **95-96**, le contact du relais thermique, fermé au repos.
- Puis **S1**, l'arrêt, fermé au repos.
- Puis **S2**, la marche, ouvert au repos. En parallèle : **13-14** de KM1.
- Enfin la bobine **A1-A2**, et le neutre.
- Traduction en français : « KM1 est alimenté si le thermique n'a pas déclenché **et** si l'on n'appuie pas sur arrêt **et** si l'on appuie sur marche **ou** si KM1 est déjà enclenché. »
> Contacts en **série** = ET. Contacts en **parallèle** = OU. Avec ces deux mots, tu peux lire n'importe quel schéma de commande.

# 9. Faire un plan d'implantation propre
- Commence par les **ouvertures** : portes avec leur sens, fenêtres, radiateurs, meubles fixes.
- Place les commandes, puis les points lumineux, puis les prises, puis la communication.
- Relie chaque commande à ses points lumineux par un trait fin.
- Ajoute les **hauteurs** quand elles sortent de l'habitude, la légende et le numéro des circuits.
- Fais relire : un symbole oublié au plan, c'est une boîte oubliée dans le mur.

# 10. Repérer, c'est penser au prochain
- Au tableau : une étiquette claire par circuit, « Prises chambre 1 et 2 » plutôt que « PC2 ».
- Dans une armoire : le même numéro aux **deux bouts** de chaque fil, identique au schéma.
- Si tu modifies l'installation, tu modifies le **schéma** le jour même, avec la date et l'indice.
~ Un dépanneur passe parfois une heure à comprendre un tableau sans repère, et deux minutes à réparer. Le repérage est un vrai service rendu au client.
`
);

coursPlus(
  'moteurs',
  `
# 9. Pourquoi un moteur tire autant au démarrage
À l'arrêt, le rotor ne tourne pas encore : le champ tournant le « voit » passer à toute vitesse et y crée de très forts courants. Résultat : au démarrage direct, le moteur absorbe **5 à 8 fois** son courant nominal pendant quelques secondes.
- Un moteur de 8 A peut donc demander 50 A en démarrant.
- C'est pourquoi on emploie des fusibles **aM** ou des disjoncteurs moteur, qui laissent passer cette pointe, et un **relais thermique** qui surveille la durée.
- Sur un gros moteur, la pointe fait baisser la lumière de tout l'atelier : on choisit alors l'étoile-triangle, un démarreur progressif ou un variateur.

# 10. Choisir un départ moteur : exemple résolu
Plaque : **4 kW, 230/400 V, 14,2/8,2 A, cos φ 0,82, 1 440 tr/min**. Réseau 3 × 400 V, démarrage direct.
- **Couplage** : étoile, car un enroulement supporte 230 V.
- **Courant nominal** : 8,2 A.
- **Relais thermique** : plage 7 à 10 A, réglé à **8,2 A**.
- **Contacteur** : catégorie **AC-3**, 9 A ou plus, avec la bonne tension de bobine.
- **Fusibles** : type **aM**, calibre juste au-dessus du courant nominal, 10 ou 12 A selon le tableau du fabricant.
- **Câble** : 4 conducteurs dont la terre, 2,5 mm² courant pour ce calibre, à vérifier selon la longueur et la pose.
> Le tableau de coordination du fabricant donne l'ensemble protection-contacteur-relais testé ensemble : on ne mélange pas au hasard.

# 11. Que me dit ce moteur ? Tableau des symptômes
|Symptôme|Causes probables|Premier contrôle|
|Il grogne sans tourner|phase manquante, charge bloquée|tension sur les 3 phases|
|Il tourne à l'envers|deux phases croisées|permuter deux phases, consigné|
|Le thermique déclenche après un moment|surcharge, ventilation bouchée, réglage trop bas|courant des 3 phases et plaque|
|Il chauffe à vide|mauvais couplage, tension anormale|barrettes et tension|
|Bruit de roulement|roulements usés|accouplement et graissage|
|Le différentiel saute|enroulement à la masse, humidité|isolement hors tension|
! On coupe vite un moteur qui grogne : à l'arrêt sous tension, il peut griller en quelques dizaines de secondes.

# 12. Le variateur de vitesse, simplement
Il transforme le réseau fixe (50 Hz) en une tension dont il règle la **fréquence** : à 25 Hz, le moteur tourne deux fois moins vite.
- Démarrage et arrêt en douceur, vitesse adaptée au besoin.
- Sur une pompe ou un ventilateur, baisser la vitesse de 20 % réduit la puissance d'environ **la moitié** (0,8 × 0,8 × 0,8 = 0,51).
- Câble moteur **blindé**, protections indiquées par la notice, différentiel adapté.
! Après coupure, ses condensateurs restent chargés plusieurs minutes. On attend le temps indiqué, puis on vérifie l'absence de tension.
`
);
