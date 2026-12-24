/**
 * SOS Dépannage : les questions d'après-panne
 *
 * SOS_PQ = { panne : [[qui, question, bonne réponse, fausse, fausse, pourquoi]] }
 * qui : 'c' le client te parle, 'k' le chef au téléphone, 's' et si la situation était un peu différente ?
 * Chaque question porte sur la panne qu'on vient de réparer, jamais sur un autre sujet.
 */
const SOS_PQ = {
  cc_cable: [
    [
      'c',
      'Mais tout était débranché ! Pourquoi ça sautait quand même ?',
      'La vis fait se toucher les deux fils dans le mur',
      'Un appareil débranché garde encore une petite charge',
      'Le disjoncteur était trop chaud pour se réarmer',
      'Phase et neutre se touchent dans le câble : la boucle est fermée sans passer par rien. Débrancher ne change rien.'
    ],
    [
      'k',
      'Circuit coupé, tu as mesuré entre phase et neutre. Tu devais lire quoi pour être sûr ?',
      'Presque 0 Ω',
      'Environ 230 Ω',
      'OL, aucun passage',
      'Presque 0 Ω veut dire que les deux fils se touchent. Sur un câble sain, tout débranché, on lit OL.'
    ],
    [
      's',
      'Et s’il avait tenu une fois les appareils débranchés ?',
      'La panne était dans un appareil, pas dans le câble',
      'La panne était dans le câble, mais loin du tableau',
      'Le disjoncteur était trop sensible au démarrage',
      'C’est le premier tri à faire : tout débrancher sépare l’appareil du câble.'
    ],
    [
      'c',
      'Je peux mettre un disjoncteur plus gros, pour qu’il tienne ?',
      'Non : le câble abîmé recevrait plus de courant, et pourrait brûler',
      'Oui : un 32 A supporte mieux les petits courts-circuits',
      'Oui, si on ne branche plus rien de puissant sur ce circuit',
      'Le disjoncteur a fait son travail. Le court-circuit, lui, ne disparaît pas avec un plus gros.'
    ],
    [
      'k',
      'Comment tu trouves l’endroit sans casser tous les murs ?',
      'J’ouvre une boîte au milieu, et je mesure de chaque côté',
      'Je remets le courant et je cherche ce qui chauffe',
      'Je change les prises une par une, en partant du tableau',
      'À chaque boîte ouverte, on élimine la moitié du câble. Et on commence là où il y a eu des travaux.'
    ],
    [
      'k',
      'Réparation finie. Quel contrôle avant de remettre le courant ?',
      'L’isolement entre les fils, au mégohmmètre',
      'La tension entre phase et neutre, à la prise',
      'Le courant à la pince, avec un appareil branché',
      'On prouve que les fils ne se touchent plus, hors tension. Remettre le courant pour voir, ce n’est pas un contrôle.'
    ],
    [
      'c',
      'Comment éviter que ça recommence ?',
      'Passer un détecteur, et éviter la verticale des prises',
      'Percer à moins d’un mètre du sol, où il n’y a pas de fil',
      'Couper le compteur suffit : on peut alors percer partout',
      'Les câbles montent et descendent droit au-dessus et au-dessous des prises et des interrupteurs.'
    ]
  ],
  cc_app: [
    [
      'c',
      'C’est ma prise qui est morte, alors ?',
      'Non, votre prise est bonne : c’est l’appareil',
      'Oui, elle a pris le court-circuit, il faut la changer',
      'Oui, une prise qui fait sauter ne se garde pas',
      'Sans l’appareil, le disjoncteur tient. Le circuit est donc sain.'
    ],
    [
      'k',
      'Quel essai t’a prouvé que c’était l’appareil ?',
      'Débranché, ça tient. Rebranché, ça saute aussitôt',
      'Il consomme plus que ce qui est écrit dessus',
      'Il y avait 230 V à la prise quand il était branché',
      'Un essai avec, un essai sans : c’est une preuve. L’âge ou la chaleur, non.'
    ],
    [
      'c',
      'Je peux couper le bout noirci et remettre une fiche ?',
      'Non : on ne s’en sert plus avant réparation et contrôle',
      'Oui, si je coupe largement au-dessus de la partie noire',
      'Oui, sur une multiprise avec interrupteur',
      'Le cordon est écrasé et brûlé. On ne remet pas en service un appareil qu’on n’a pas contrôlé.'
    ],
    [
      's',
      'Et si l’appareil avait fait sauter le différentiel, et pas le disjoncteur ?',
      'Il aurait eu une fuite vers la terre, pas un court-circuit',
      'Il aurait simplement consommé trop de courant',
      'Il aurait eu le même défaut, mais plus loin du tableau',
      'Le disjoncteur voit trop de courant. Le différentiel voit du courant qui se perd vers la terre.'
    ],
    [
      'k',
      'Pourquoi il saute à la seconde, et pas après dix minutes ?',
      'Le courant devient énorme d’un seul coup',
      'Le disjoncteur est encore froid, donc plus sensible',
      'L’appareil consomme davantage à l’allumage',
      'Un court-circuit déclenche la partie magnétique, instantanée. Une surcharge, elle, met du temps à chauffer.'
    ],
    [
      's',
      'Et s’il sautait avec n’importe quel appareil sur cette prise ?',
      'Je chercherais dans la prise ou dans le câble',
      'Je chercherais un appareil qui fuit à la terre',
      'Je remplacerais le disjoncteur par un neuf',
      'Le point commun, c’est la prise. On cherche toujours ce qui est commun aux essais qui échouent.'
    ],
    [
      'c',
      'C’était dangereux ?',
      'Oui, il pouvait brûler. Le disjoncteur a coupé à temps',
      'Non : tant que ça coupe, il n’y a aucun risque',
      'Non : un cordon abîmé chauffe, mais ne brûle pas',
      'On dit la vérité, sans faire peur : la protection a marché, et l’appareil ne sert plus.'
    ]
  ],
  surch: [
    [
      'c',
      'Pourquoi ça tient un quart d’heure, et après ça coupe ?',
      'Un peu trop de courant : il chauffe lentement, puis il coupe',
      'Une petite fuite s’ajoute à chaque minute, puis il coupe',
      'La tension baisse peu à peu, jusqu’à ce qu’il coupe',
      'Un peu trop de courant, et la partie thermique met plusieurs minutes. Beaucoup trop, et elle va plus vite.'
    ],
    [
      'k',
      'Quel chiffre prouve la surcharge ?',
      'Le courant à la pince, plus grand que le calibre',
      'La tension à la prise, plus basse que 230 V',
      'L’isolement du circuit, plus bas que 0,5 MΩ',
      'Exemple : 22 A sur un disjoncteur de 20 A. La mesure et le calibre, côte à côte.'
    ],
    [
      's',
      'Et si la pince avait montré 11 A sur un 20 A, et qu’il coupe quand même ?',
      'C’est le disjoncteur qui est fatigué',
      'C’est quand même une surcharge, mais courte',
      'C’est une fuite à la terre que la pince ne voit pas',
      'Il coupe sous son calibre : il n’est plus fiable. On le remplace par le même.'
    ],
    [
      'c',
      'Mettez-moi un 32 A et on n’en parle plus !',
      'Non : le fil dans le mur chaufferait avant que ça coupe',
      'Oui, si on n’utilise jamais plus de 20 A à la fois',
      'Oui, à condition de changer aussi les prises',
      'Le disjoncteur protège le fil. 2,5 mm² : 20 A au plus.'
    ],
    [
      'c',
      'Alors je fais quoi, ce soir ?',
      'Ne pas allumer les deux plus gros en même temps',
      'Les brancher sur la même multiprise, avec un interrupteur',
      'Attendre dix minutes entre deux réarmements',
      'Une solution pour ce soir, une vraie solution ensuite : un circuit de plus.'
    ],
    [
      'k',
      'Four 2 500 W et bouilloire 2 200 W sur le même circuit : ça fait combien ?',
      'Environ 20 A',
      'Environ 11 A',
      'Environ 32 A',
      '4 700 W divisés par 230 V : 20,4 A. Le circuit est déjà plein, sans rien d’autre.'
    ],
    [
      'k',
      'La vraie réparation, c’est quoi ?',
      'Un circuit de plus pour le gros appareil',
      'Un disjoncteur de courbe D, plus tolérant',
      'Un disjoncteur de 25 A sur le même fil',
      'On ne change pas la protection : on partage la charge.'
    ]
  ],
  disj_faible: [
    [
      'c',
      'Vous êtes sûr que ce n’est pas moi qui branche trop de choses ?',
      'Sûr : j’ai mesuré, vous êtes sous la limite',
      'Il est possible que ce soit vous : débranchez tout par sécurité',
      'C’est vous : un disjoncteur ne se trompe jamais',
      'La pince est sous le calibre et ça coupe quand même : le client n’y est pour rien.'
    ],
    [
      'k',
      'Comment tu l’as distingué d’une surcharge ?',
      'Le courant mesuré est plus petit que le calibre',
      'Il coupe tout de suite, et pas après quelques minutes',
      'Le différentiel tombe en même temps que lui',
      'Même symptôme, même délai. Seule la mesure du courant fait la différence.'
    ],
    [
      'k',
      'Tu le remplaces par quoi ?',
      'Le même calibre et la même courbe',
      'Un calibre au-dessus, pour qu’il ne coupe plus',
      'Un calibre en dessous, pour plus de sécurité',
      'Le calibre dépend du fil, et le fil n’a pas changé.'
    ],
    [
      's',
      'Et si la borne du disjoncteur était brune et desserrée ?',
      'Refaire la connexion, et remplacer l’appareil',
      'Resserrer la borne suffit, l’appareil est bon',
      'Nettoyer la borne et passer à un calibre au-dessus',
      'Une borne desserrée chauffe, et cette chaleur suffit à faire déclencher. Regarde toujours les bornes avant d’accuser l’appareil.'
    ],
    [
      'k',
      'Tableau ouvert, tu vas y mettre les mains. D’abord ?',
      'Couper en amont, condamner, vérifier au VAT',
      'Baisser ce disjoncteur, puis vérifier au VAT en dessous',
      'Couper le différentiel de la rangée, puis travailler',
      'Le haut du disjoncteur reste sous tension même baissé. On coupe plus haut.'
    ],
    [
      'c',
      'Ça s’use, un disjoncteur ?',
      'Oui, surtout s’il a souvent coupé ou eu chaud',
      'Non, seuls les différentiels vieillissent',
      'Oui, il faut les changer tous les cinq ans',
      'Un levier mou, un déclenchement trop tôt : ce sont les signes de fatigue.'
    ]
  ],
  fuite_app: [
    [
      'c',
      'C’est quoi, une fuite ? Il n’y a pas d’eau par terre !',
      'Du courant s’échappe par la carcasse vers la terre',
      'Du courant se perd dans un mauvais contact de la prise',
      'Le compteur mesure plus que ce que vous consommez',
      'On parle de fuite de courant. Le différentiel compare ce qui part et ce qui revient : s’il en manque, il coupe.'
    ],
    [
      'k',
      'Quelle mesure accuse l’appareil ?',
      'Son isolement, bien plus faible que 0,5 MΩ',
      'Son courant, bien plus fort que d’habitude',
      'Sa résistance, bien plus faible que celle de la plaque',
      'Au mégohmmètre, entre ses fils et sa carcasse. Trop bas, il laisse passer le courant.'
    ],
    [
      'c',
      'Je le branche sur l’autre rangée, et ça ira ?',
      'Non : l’autre différentiel tombera, et l’appareil reste dangereux',
      'Oui, si l’autre rangée est moins chargée',
      'Oui, mais il faudra passer l’autre en type A',
      'Changer de prise ne répare pas l’appareil. Il attend une réparation.'
    ],
    [
      's',
      'Et s’il n’y avait pas eu de fil de terre à la prise ?',
      'Il n’aurait coupé qu’au moment où quelqu’un touche l’appareil',
      'Il aurait coupé pareil, il n’a pas besoin de la terre',
      'C’est le disjoncteur qui aurait coupé à sa place',
      'La terre évacue la fuite avant toi. Sans elle, c’est toi le chemin.'
    ],
    [
      'k',
      'Dans quel ordre tu as cherché ?',
      'Tout baisser, réarmer, relever un par un, puis débrancher',
      'Débrancher tous les appareils, puis changer le différentiel',
      'Mesurer chaque prise de la maison, puis réarmer',
      'Du plus grand au plus petit : la rangée, le circuit, l’appareil.'
    ],
    [
      'c',
      'Et mon différentiel, il est encore bon ?',
      'Oui, il vient de prouver qu’il marche. On essaie aussi le T',
      'Oui, mais il ne supportera pas une deuxième fuite',
      'Non : après un défaut, on le remplace par précaution',
      'Il a coupé quand il fallait. On ne remplace pas celui qui vous a protégé.'
    ],
    [
      's',
      'Et s’il tombait seulement quand l’appareil chauffe ?',
      'La résistance chauffante serait le premier suspect',
      'Le disjoncteur du circuit serait trop faible',
      'Le cordon serait trop fin pour sa puissance',
      'Un isolant abîmé tient parfois à froid et lâche à chaud. On mesure juste après l’arrêt.'
    ]
  ],
  fuite_ext: [
    [
      'c',
      'Pourquoi seulement quand il pleut ?',
      'L’eau dans la boîte fait passer le courant vers la terre',
      'L’humidité augmente la consommation du luminaire',
      'Le froid et la pluie rendent le différentiel plus sensible',
      'L’humidité fait un pont entre les fils et la terre. Par temps sec, il disparaît.'
    ],
    [
      'c',
      'Et si je mets du silicone partout ?',
      'Non : il faut une boîte d’extérieur et ses presse-étoupes',
      'Oui, si on le refait tous les deux ou trois ans',
      'Oui, mais seulement autour du couvercle',
      'Le silicone vieillit et cache le problème. Un presse-étoupe serre le câble, et l’eau reste dehors.'
    ],
    [
      'k',
      'Il fait sec le jour de ta visite. Comment tu prouves la fuite ?',
      'Au mégohmmètre : la boîte est encore humide dedans',
      'Au voltmètre : la tension serait plus basse que 230 V',
      'À la pince : le luminaire tirerait trop de courant',
      'L’eau stagne dans la boîte longtemps après l’averse. La mesure la voit.'
    ],
    [
      'k',
      'Le câble doit entrer dans la boîte par où ?',
      'Par le bas',
      'Par le haut',
      'Par l’arrière, à travers le mur',
      'Par le bas, l’eau goutte avant d’entrer. Par le haut, elle suit le câble jusqu’aux bornes.'
    ],
    [
      's',
      'Et si tu avais juste remis le différentiel, sans chercher ?',
      'Il serait retombé, et l’eau aurait rongé les bornes',
      'Il aurait tenu, une fois la boîte sèche',
      'Il aurait fini par passer en court-circuit au compteur',
      'Remettre n’est pas réparer.'
    ],
    [
      'c',
      'Je peux laisser le reste de la maison allumé en attendant ?',
      'Oui : je laisse seulement le circuit extérieur coupé',
      'Non : tant qu’il y a une fuite, on coupe le général',
      'Oui, tout, tant qu’il ne pleut pas',
      'On isole le circuit en défaut, on le condamne, et la maison revit.'
    ],
    [
      'k',
      'Quel indice de protection tu choisis pour dehors ?',
      'IP44 au moins, IP55 s’il reçoit des jets d’eau',
      'IP24, qui résiste déjà bien à la pluie',
      'IP40 au moins, avec un joint de silicone',
      'Le deuxième chiffre parle de l’eau. 4 : projections. 5 : jets.'
    ]
  ],
  ncross: [
    [
      'c',
      'Mon voisin s’est trompé de quoi, au juste ?',
      'Il a remis le fil bleu sous le différentiel d’à côté',
      'Il a mis un disjoncteur trop faible pour la lampe',
      'Il a inversé la phase et le neutre sur le disjoncteur',
      'La phase part d’une rangée et le neutre revient par l’autre. Chaque différentiel croit voir une fuite.'
    ],
    [
      'k',
      'Quel indice t’a mis sur la voie ?',
      'Deux différentiels qui tombent ensemble',
      'Un disjoncteur qui tombe avec son différentiel',
      'Un différentiel qui tombe après quelques minutes',
      'Une vraie fuite fait tomber un seul différentiel : le sien. Deux ensemble, c’est un neutre mal rangé.'
    ],
    [
      'k',
      'Tu as mesuré un bon isolement. Pourquoi c’était utile ?',
      'Ça écarte la fuite : il reste une erreur de câblage',
      'Ça prouve que les deux différentiels sont à changer',
      'Ça prouve que la panne est dans la lampe',
      'Une mesure qui dit « bon » élimine une piste. Elle vaut autant qu’une mesure mauvaise.'
    ],
    [
      'c',
      'Pourquoi ça ne sautait pas quand la lumière était éteinte ?',
      'Sans courant, rien ne revient par le mauvais côté',
      'Lampe éteinte, le neutre est coupé par l’interrupteur',
      'Lampe éteinte, la fuite est trop petite pour être vue',
      'Le déséquilibre n’existe que lorsque le courant circule.'
    ],
    [
      's',
      'Et si on supprimait un des deux différentiels ?',
      'Surtout pas : on remet le neutre à sa place',
      'C’est possible si l’autre passe à 63 A',
      'C’est la solution quand on ne trouve pas la fuite',
      'On répare le câblage, on ne retire jamais une protection.'
    ],
    [
      'k',
      'La règle à retenir pour chaque circuit ?',
      'Phase et neutre passent sous le même différentiel',
      'Chaque circuit a son propre différentiel',
      'Tous les neutres reviennent sur le même peigne',
      'Deux fils, une seule rangée. On repère le bleu en même temps que le rouge.'
    ]
  ],
  npe: [
    [
      'c',
      'Ça sautait avec tous mes appareils, même les neufs !',
      'Le défaut est dans la boîte : tous les appareils passent par là',
      'Vos appareils ont tous un petit défaut d’isolement',
      'Le différentiel est devenu trop sensible avec l’âge',
      'Quand tout fait tomber le différentiel, on cherche ce qui est commun à tout.'
    ],
    [
      'k',
      'Quelle mesure le montre ?',
      'Presque 0 Ω entre neutre et terre, hors tension',
      'Presque 0 Ω entre phase et neutre, hors tension',
      'OL entre neutre et terre, hors tension',
      'Ces deux fils ne doivent jamais se toucher après le différentiel.'
    ],
    [
      'c',
      'Pourquoi rien ne saute quand tout est éteint ?',
      'Il faut du courant dans le neutre pour qu’il se trompe de chemin',
      'Il faut que la phase chauffe pour toucher la terre',
      'Il faut plusieurs appareils pour dépasser 30 mA',
      'Le courant du retour se partage entre neutre et terre. Pas de courant, pas de partage.'
    ],
    [
      'k',
      'Neutre et terre sont pourtant reliés chez le distributeur. Alors, pourquoi pas ici ?',
      'Ce qui passe par la terre manque au différentiel',
      'Le neutre de la maison n’est pas le même que celui de la rue',
      'Le fil de terre est trop fin pour servir de neutre',
      'Avant le différentiel, il ne voit rien. Après, chaque milliampère qui prend la terre est une fuite.'
    ],
    [
      's',
      'Et si le fil nu avait été la phase, et pas le neutre ?',
      'La protection aurait sauté tout de suite, sans appareil',
      'Rien, tant qu’aucun appareil n’est branché',
      'La prise serait morte, mais rien n’aurait sauté',
      'Phase contre terre : le défaut est franc, immédiat.'
    ],
    [
      'k',
      'Comment tu refais cette boîte ?',
      'Fils dénudés juste ce qu’il faut, un connecteur par couleur',
      'Neutre et terre ensemble sur un connecteur, phase à part',
      'Ruban isolant sur le fil nu, puis boîte refermée',
      'Trop dénudé, c’est exactement ce qui a causé la panne.'
    ]
  ],
  cumul: [
    [
      'c',
      'Lequel de mes appareils est en panne ?',
      'Aucun : chacun fuit un peu, et ensemble c’est trop',
      'Le plus ancien : ce sont les vieux appareils qui fuient',
      'Celui qui était allumé quand ça a coupé',
      'Les appareils électroniques ont une petite fuite normale. Dix petites fuites font une grande.'
    ],
    [
      'k',
      'Pourquoi ça ne tombe pas toujours au même moment ?',
      'Ça dépend du nombre d’appareils branchés ensemble',
      'Ça dépend de la puissance totale consommée',
      'Ça dépend de la température du tableau',
      'On est juste sous la limite. Un appareil de plus, et ça bascule.'
    ],
    [
      'c',
      'Remplacez mon 30 mA par un 300, ça tiendra !',
      'Non : le 30 mA protège votre vie. On répartit les circuits',
      'Oui : un 300 mA protège autant, et coupe moins souvent',
      'Oui, mais seulement pour le salon et le bureau',
      '300 mA protège du feu, pas une personne. On ajoute plutôt un différentiel 30 mA.'
    ],
    [
      'k',
      'Comment tu mesures ces fuites sans rien débrancher ?',
      'Une pince de fuite, autour de phase et neutre ensemble',
      'Une pince ordinaire, autour de la phase seule',
      'Un ohmmètre, entre phase et terre, sous tension',
      'Aller et retour s’annulent. Ce qui reste à l’écran, c’est ce qui part à la terre.'
    ],
    [
      's',
      'Et si la pince montrait une grosse fuite sur un seul circuit ?',
      'Je chercherais un défaut sur ce circuit',
      'Je le déplacerais sur l’autre différentiel',
      'Je passerais ce circuit sur un 300 mA',
      'Une fuite répartie, on partage. Une fuite concentrée, on la répare.'
    ],
    [
      'k',
      'La solution propre ?',
      'Partager les circuits sur un différentiel de plus',
      'Remplacer le différentiel par un neuf identique',
      'Débrancher la terre des appareils électroniques',
      'Chaque différentiel voit alors deux fois moins de fuites.'
    ]
  ],
  id_hs: [
    [
      'c',
      'Il ne sautait jamais. C’est plutôt bon signe, non ?',
      'Non : il ne sautait plus, même quand il l’aurait fallu',
      'Oui : c’est que l’installation n’a aucune fuite',
      'Oui : les bons modèles ne sautent presque jamais',
      'Une protection morte est silencieuse. C’est pour cela qu’on appuie sur T.'
    ],
    [
      'c',
      'J’appuie quand, sur ce bouton T ?',
      'Régulièrement, par exemple une fois par mois',
      'Seulement après une coupure ou un orage',
      'Jamais : appuyer dessus l’use pour rien',
      'Il doit tomber à chaque appui. S’il ne tombe pas, on appelle.'
    ],
    [
      'k',
      'Le bouton T marche. Ça suffit pour dire qu’il est bon ?',
      'Non : le contrôleur mesure aussi le courant et le temps de coupure',
      'Oui : le bouton T crée une vraie fuite à la terre',
      'Oui, s’il coupe bien toute la rangée',
      'Le T prouve que le mécanisme bouge. L’appareil de mesure prouve qu’il protège.'
    ],
    [
      'k',
      'Tu lis quoi, sur un 30 mA en bon état ?',
      'Une coupure entre 15 et 30 mA',
      'Une coupure entre 30 et 60 mA',
      'Une coupure dès les premiers milliampères',
      'Il doit couper avant 30 mA, et ne pas couper pour presque rien, en dessous de 15.'
    ],
    [
      's',
      'Et si le client refuse de le remplacer aujourd’hui ?',
      'Je l’écris sur le compte rendu, avec le danger expliqué',
      'Je lui fais signer une décharge, et c’est réglé',
      'Je coupe la rangée et je repars sans rien dire',
      'On informe, par écrit. On ne remet pas une installation sans protection en disant que tout va bien.'
    ],
    [
      'k',
      'Tu commandes lequel ?',
      'Même calibre, 30 mA, et le type qu’il faut pour les circuits',
      'Même marque, 300 mA, pour éviter les coupures',
      'Un disjoncteur différentiel de 500 mA',
      'On regarde ce qu’il protège avant de choisir le type.'
    ]
  ],
  id_amont: [
    [
      'c',
      'Même en baissant tous les petits, il retombe. C’est quoi ?',
      'Le défaut est dans lui ou juste derrière, pas dans vos circuits',
      'Un de vos appareils fuit, même éteint',
      'Le compteur envoie trop de tension',
      'Plus aucun circuit derrière, et il tombe encore : la recherche se réduit à lui et à son peigne.'
    ],
    [
      'k',
      'Pourquoi c’est une bonne question, « tout est baissé ? »',
      'Elle élimine tous les circuits d’un coup',
      'Elle repose le différentiel avant l’essai',
      'Elle évite un pic de courant au réarmement',
      'Une seule manœuvre, et tu sais de quel côté chercher.'
    ],
    [
      'c',
      'Je peux le tenir levé avec du ruban ?',
      'Surtout pas : il coupe parce qu’il y a un danger',
      'Oui, si vous baissez les prises de la cuisine',
      'Oui, une nuit : il finit par refroidir',
      'De toute façon, il coupe même si on tient la manette. Et on ne bloque jamais une protection.'
    ],
    [
      'k',
      'La borne d’arrivée est un peu brune. Qu’est-ce que ça te dit ?',
      'Elle a chauffé : tout le serrage de l’amont est à contrôler',
      'Il a reçu la foudre : le parafoudre est à changer',
      'Il est sous-dimensionné : il faut un 63 A',
      'Une borne qui chauffe abîme l’appareil. On ne remplace pas sans refaire la connexion.'
    ],
    [
      's',
      'Et s’il tenait avec tout baissé, mais tombait en relevant le troisième ?',
      'Le défaut serait sur ce troisième circuit',
      'Le différentiel serait trop chargé, il faudrait répartir',
      'Le défaut serait sur les deux premiers',
      'Celui qui fait tomber est le coupable.'
    ],
    [
      'k',
      'Pour travailler sur ses bornes d’arrivée, tu coupes où ?',
      'Au disjoncteur de branchement, puis VAT',
      'Sur ce différentiel, puis VAT en dessous',
      'Sur les disjoncteurs de la rangée, puis VAT',
      'Ses bornes d’arrivée restent sous tension tant que le général est fermé.'
    ]
  ],
  open_N: [
    [
      'c',
      'Mon testeur s’allume, et pourtant rien ne marche !',
      'Votre testeur voit la phase. Il manque le fil du retour',
      'Votre testeur s’allume avec la terre, pas avec la phase',
      'La tension est là, mais trop faible pour vos appareils',
      'Sans neutre, le courant ne peut pas revenir. Le tournevis testeur, lui, s’allume avec la phase seule.'
    ],
    [
      'k',
      'Quelles mesures t’ont donné la réponse ?',
      '0 V entre phase et neutre, 230 V entre phase et terre',
      '0 V entre phase et neutre, 0 V entre phase et terre',
      '230 V entre phase et neutre, 0 V entre phase et terre',
      'La terre sert de témoin : elle montre que la phase est là.'
    ],
    [
      'k',
      'Les premières prises marchent, les suivantes non. Où tu ouvres ?',
      'La dernière qui marche et la première qui ne marche pas',
      'La première de la ligne, près du tableau',
      'La dernière de la ligne, puis je remonte',
      'La coupure est entre les deux : un fil sorti de l’une ou de l’autre.'
    ],
    [
      's',
      'Et s’il y avait 0 V entre phase et terre aussi ?',
      'La phase serait coupée',
      'Le neutre et la terre seraient inversés',
      'Le neutre serait coupé un peu plus loin',
      'Plus de phase, plus rien à voir pour la terre.'
    ],
    [
      'c',
      'C’était dangereux, ce fil sorti ?',
      'Oui : par un appareil branché, la phase revient sur le bleu',
      'Non : sans neutre, il n’y a plus de tension',
      'Non : le fil bleu est toujours à zéro volt',
      'Une prise morte n’est pas une prise sans danger. On coupe et on vérifie, toujours.'
    ],
    [
      'k',
      'Avant de refermer, le geste qui évite la même panne ?',
      'Tirer sur chaque fil, un par un',
      'Remettre le courant et essayer deux fois',
      'Ajouter du ruban autour de chaque borne',
      'Un fil mal pris vient dans la main. Mieux vaut maintenant que dans six mois.'
    ]
  ],
  open_L: [
    [
      'c',
      'J’avais pourtant suivi un tuto…',
      'Le fil n’était pas enfoncé jusqu’au bout dans la borne',
      'Le fil était trop gros pour ce modèle de prise',
      'Il fallait inverser la phase et le neutre',
      'Dans une borne automatique, le fil dénudé à la bonne longueur s’enfonce à fond. Puis on tire dessus.'
    ],
    [
      'k',
      '0 V entre phase et neutre, 0 V entre phase et terre. Conclusion ?',
      'La phase n’arrive pas à cette prise',
      'Le neutre n’arrive pas à cette prise',
      'La terre n’arrive pas à cette prise',
      'Si le neutre manquait, la terre verrait encore la phase.'
    ],
    [
      'k',
      'Six prises à la suite, les trois dernières mortes. Ta première mesure ?',
      'Entre la troisième et la quatrième, là où ça change',
      'À la sixième, puis je remonte prise par prise',
      'Au tableau, à la sortie du disjoncteur',
      'On va là où le bon devient mauvais.'
    ],
    [
      's',
      'Et si toutes les prises du circuit étaient mortes ?',
      'Je commencerais au tableau, au départ du circuit',
      'Je commencerais par la dernière prise',
      'Je commencerais par la prise la plus utilisée',
      'Tout le circuit est mort : le point commun, c’est son départ.'
    ],
    [
      'c',
      'Je peux le refaire moi-même la prochaine fois ?',
      'Oui, mais couper ne suffit pas : on vérifie l’absence de tension',
      'Oui, si vous coupez bien l’interrupteur de la pièce',
      'Oui, tant que vous ne touchez pas au fil rouge',
      'On ne fait pas peur, on dit ce qui compte. Et un doute, on appelle.'
    ],
    [
      'k',
      'Quelle longueur tu dénudes ?',
      'Celle gravée au dos de la prise',
      'Environ deux centimètres, par sécurité',
      'Le moins possible, pour ne pas laisser de cuivre',
      'Trop court, la borne serre l’isolant. Trop long, du cuivre dépasse.'
    ]
  ],
  borne: [
    [
      'c',
      'Pourquoi elle a fondu, si le disjoncteur n’a pas sauté ?',
      'Le courant était normal : c’est le mauvais contact qui a chauffé',
      'Le disjoncteur était trop gros pour cette prise',
      'Il y avait une fuite, mais trop petite pour lui',
      'Une borne desserrée chauffe sans dépasser le calibre. Aucun disjoncteur ordinaire ne le voit.'
    ],
    [
      'c',
      'Je resserre la vis et c’est bon ?',
      'Non : la prise a cuit, je la remplace et je coupe le fil noirci',
      'Oui, si le plastique n’est pas complètement fondu',
      'Oui, et on limite cette prise aux petits appareils',
      'Un métal qui a chauffé tient mal, un plastique cuit isole mal.'
    ],
    [
      'k',
      'Quels signes t’ont mis sur la piste ?',
      'Prise tiède, odeur de plastique, courant qui va et vient',
      'Différentiel qui tombe dès qu’on branche un appareil',
      'Disjoncteur qui tombe au bout de quelques minutes',
      'Tiède au toucher, brun autour des trous : on débranche et on ouvre.'
    ],
    [
      's',
      'Et si le fil était noirci sur dix centimètres ?',
      'Je coupe jusqu’au cuivre propre, et je tire un fil neuf s’il le faut',
      'Je gaine la partie noircie et je raccourcis le moins possible',
      'Je rallonge avec un domino, glissé dans la gaine',
      'Un isolant cuit ne protège plus. Pas de raccord caché dans la gaine.'
    ],
    [
      'k',
      'Tu contrôles quoi d’autre, sur ce circuit ?',
      'La prise d’avant et celle d’après, au moins',
      'Le différentiel, qui aurait dû couper',
      'Seulement la prise réparée, sous tension',
      'Même poseur, même jour : le même serrage. Souvent, il y en a une deuxième.'
    ],
    [
      'c',
      'Comment je peux m’en rendre compte à temps ?',
      'Prise tiède, brune ou qui sent : débranchez et appelez',
      'Regardez si le disjoncteur chauffe plus que les autres',
      'Il n’y a aucun signe avant qu’elle brûle',
      'Trois signes simples à donner à tout le monde.'
    ],
    [
      'k',
      'Quel appareil use le plus une prise mal serrée ?',
      'Un gros appareil qui chauffe longtemps',
      'Un chargeur branché toute la nuit',
      'Un téléviseur en veille permanente',
      'Plus le courant est fort et long, plus le mauvais contact chauffe.'
    ]
  ],
  pique: [
    [
      'c',
      'Ça picotait un peu, je mettais des chaussures…',
      'Ne le touchez plus : même un picotement est un vrai danger',
      'Tant que ça ne fait que picoter, il n’y a pas de risque',
      'C’est l’électricité statique, l’air est trop sec',
      'Le courant passait par le corps. Avec les mains mouillées, ce serait tout autre chose.'
    ],
    [
      'k',
      'Il y avait deux défauts. Lesquels ?',
      'L’appareil fuit, et la terre n’arrive pas à la prise',
      'L’appareil consomme trop, et le disjoncteur est trop gros',
      'Le neutre est coupé, et la phase est sur la carcasse',
      'Un seul défaut, et la terre ou le différentiel t’aurait protégé. C’est le cumul qui est dangereux.'
    ],
    [
      'k',
      'Si tu répares seulement l’appareil, que reste-t-il ?',
      'Une prise sans terre, qui ne protégera pas le prochain',
      'Un différentiel usé, qu’il faut aussi remplacer',
      'Plus rien : c’est l’appareil qui causait tout',
      'On répare les deux, et on contrôle les autres prises.'
    ],
    [
      'k',
      'Comment tu prouves que la terre est revenue ?',
      'Moins de 2 Ω entre la broche et la barrette du tableau',
      '230 V entre la phase et la broche de terre',
      'Le fil vert-jaune est bien vissé sur la broche',
      'Hors tension, à l’ohmmètre. Voir le fil vert-jaune ne suffit pas.'
    ],
    [
      's',
      'Et si la terre avait été bonne ?',
      'Le différentiel serait tombé dès la mise en marche',
      'Le disjoncteur serait tombé au bout de quelques minutes',
      'On aurait senti les mêmes picotements, en plus faible',
      'La fuite serait partie par la terre, et le différentiel l’aurait vue.'
    ],
    [
      'c',
      'Et mon différentiel, il ne sert à rien ?',
      'Il ne voit la fuite que si le courant s’échappe. Je l’essaie',
      'Il est mort, sinon il aurait coupé au premier picotement',
      'Il ne protège que contre les surcharges',
      'Un danger est passé près : on teste toute la chaîne de protection.'
    ]
  ],
  lampe: [
    [
      'c',
      'Vous vous déplacez pour une ampoule ?',
      'Et j’ai vérifié que l’interrupteur et la douille sont bons',
      'La prochaine fois, ce sera peut-être le câblage',
      'Une ampoule grillée peut faire sauter le tableau',
      'Une panne simple se prouve comme une autre. Et le client sait que le reste va bien.'
    ],
    [
      'k',
      'Qu’est-ce qui t’a prouvé que ce n’était que la lampe ?',
      '230 V à la douille, et une lampe neuve s’allume',
      '230 V à l’interrupteur, et le disjoncteur est levé',
      'La lampe ne conduit plus à l’ohmmètre',
      'La tension arrive : tout ce qui est avant est bon.'
    ],
    [
      'c',
      'Je peux mettre une ampoule plus forte ?',
      'Pas plus que la puissance écrite sur le luminaire',
      'Oui, tant que le disjoncteur ne saute pas',
      'Oui, si le culot est le même',
      'Trop de watts, et l’abat-jour ou la douille chauffe. En LED, on a la lumière sans la chaleur.'
    ],
    [
      's',
      'Et s’il y avait eu 0 V à la douille ?',
      'Je remonterais : interrupteur, boîte, puis tableau',
      'Je remplacerais la douille, puis la lampe',
      'Je chercherais une fuite à la terre',
      'On suit le courant à l’envers jusqu’à retrouver 230 V.'
    ],
    [
      'c',
      'Pour changer l’ampoule, il suffit d’éteindre ?',
      'Coupez aussi au disjoncteur, et laissez-la refroidir',
      'Oui : interrupteur ouvert, la douille est sans tension',
      'Oui, si c’est une LED : elle fonctionne en basse tension',
      'Si l’interrupteur coupe le neutre par erreur, la douille reste à 230 V, lampe éteinte.'
    ],
    [
      's',
      'Et si les ampoules grillaient toutes les semaines ?',
      'Un mauvais contact, trop de tension ou trop de chaleur',
      'Un disjoncteur trop fort pour ce circuit',
      'Un différentiel qui laisse passer du courant',
      'Une ampoule qui meurt, c’est normal. Dix, c’est un symptôme.'
    ]
  ],
  inter: [
    [
      'c',
      'Il faisait pourtant clic !',
      'Le bouton bougeait, mais son contact ne se fermait plus',
      'Le clic prouve qu’il marche : c’était le fil derrière',
      'Le bruit vient du courant qui passe dedans',
      'Le bruit vient du ressort. Le courant, lui, a besoin du contact.'
    ],
    [
      'k',
      'Quelles deux mesures suffisent ?',
      '230 V à l’entrée, 0 V à la sortie, bouton fermé',
      '230 V à l’entrée, 230 V à la sortie, bouton fermé',
      '230 V à l’entrée, 0 V à la sortie, bouton ouvert',
      'La phase entre et ne ressort pas : l’interrupteur est en cause.'
    ],
    [
      's',
      'Et si tu avais lu 230 V des deux côtés, lampe éteinte ?',
      'Il serait bon : je chercherais plus loin, vers la lampe',
      'Il serait mort : la phase doit s’arrêter à l’entrée',
      'Il serait monté à l’envers, je l’inverserais',
      'La phase ressort : on avance jusqu’à la lampe et au neutre.'
    ],
    [
      'k',
      'Hors tension, comment tu confirmes ?',
      'À l’ohmmètre : OL, même bouton fermé',
      'À l’ohmmètre : 0 Ω, bouton ouvert',
      'Au voltmètre : 0 V entre ses deux bornes',
      'Fermé, un bon contact affiche presque 0 Ω. Celui-ci reste sur OL.'
    ],
    [
      'c',
      'Pourquoi vous coupez au tableau ? Il suffit de laisser éteint !',
      'Même éteint, la phase attend derrière l’interrupteur',
      'Éteint, le neutre reste branché à la lampe',
      'Pour ne pas griller l’ampoule en rallumant',
      'Une borne de l’interrupteur est toujours à 230 V.'
    ],
    [
      'k',
      'Au remontage, quel fil sur l’interrupteur ?',
      'La phase, et le retour vers la lampe',
      'Le neutre, et le retour vers la lampe',
      'La phase, et le neutre de la lampe',
      'Couper le neutre éteint la lampe, mais laisse la douille dangereuse.'
    ]
  ],
  vvnav: [
    [
      'c',
      'Ça marchait une fois sur deux !',
      'Un des deux fils entre les boutons était sorti',
      'Un des deux boutons était usé',
      'Le neutre de la lampe faisait mauvais contact',
      'Deux navettes, deux chemins possibles. S’il en manque un, la lampe s’allume dans une seule combinaison.'
    ],
    [
      'k',
      'Combien d’essais pour voir toutes les positions ?',
      'Quatre',
      'Deux',
      'Trois',
      'Deux boutons à deux positions : quatre combinaisons. Deux doivent allumer la lampe.'
    ],
    [
      'k',
      'Où est la phase quand la lampe est éteinte ?',
      'Sur une des deux navettes, toujours',
      'Au tableau seulement, les fils sont morts',
      'Sur le retour lampe, jusqu’à la douille',
      'Un va-et-vient garde un fil sous tension même éteint. On coupe avant d’ouvrir.'
    ],
    [
      's',
      'Et si la lampe ne s’allumait dans aucune position ?',
      'Je chercherais la phase, le retour ou la lampe',
      'Je chercherais les deux navettes d’abord',
      'Je remplacerais les deux boutons',
      'Une navette coupée laisse toujours une position qui marche.'
    ],
    [
      'k',
      'Au remontage, l’erreur classique ?',
      'Mettre une navette sur la borne commune',
      'Inverser les deux navettes entre elles',
      'Mettre la phase à gauche plutôt qu’à droite',
      'Le commun porte la phase d’un côté, le retour de l’autre. Il est souvent repéré L ou d’une autre couleur.'
    ],
    [
      'c',
      'C’est la peinture qui a causé ça ?',
      'En démontant les plaques, un fil a été tiré',
      'La peinture a coulé et isolé un contact',
      'Le mur humide a fait une petite fuite',
      'Le client avait donné la clé : « on a démonté les plaques ». Toujours demander ce qui a changé.'
    ]
  ],
  tlbob: [
    [
      'c',
      'C’est quoi, ce petit boîtier ?',
      'Un interrupteur que chaque bouton commande à distance',
      'Une minuterie qui éteint après quelques minutes',
      'Un petit disjoncteur réservé à cette lampe',
      'Une impulsion et il change de position. Voilà pourquoi on peut mettre autant de boutons qu’on veut.'
    ],
    [
      'k',
      '230 V sur la bobine pendant l’appui, et aucun clac. Conclusion ?',
      'Il reçoit l’ordre et ne bouge pas : sa bobine est morte',
      'Les boutons sont usés, l’ordre arrive trop faible',
      'Son contact est charbonné, il faut le nettoyer',
      'La commande arrive. Celui qui ne répond pas est le télérupteur.'
    ],
    [
      'k',
      'Comment tu confirmes, hors tension ?',
      'À l’ohmmètre, sur la bobine : OL',
      'À l’ohmmètre, sur le contact : OL',
      'Au voltmètre, sur la bobine : 0 V',
      'Une bobine saine conduit. OL, le fil est coupé dedans.'
    ],
    [
      's',
      'Et s’il y avait 0 V sur la bobine pendant l’appui ?',
      'Je chercherais du côté des boutons et de leur fil',
      'Je remplacerais quand même le télérupteur',
      'Je chercherais du côté de la lampe',
      'L’ordre n’arrive pas : la panne est avant.'
    ],
    [
      's',
      'Et si la bobine était brûlante ?',
      'Un bouton resté coincé l’alimente en permanence',
      'Il y a trop de lampes sur son contact',
      'Le disjoncteur du circuit est trop gros',
      'Une bobine de télérupteur est faite pour un appui bref. On trouve le bouton avant de remplacer, sinon le neuf grille aussi.'
    ],
    [
      'c',
      'On peut le remplacer par un interrupteur ?',
      'Non : vos boutons n’envoient qu’une impulsion',
      'Oui, si on garde un seul des boutons',
      'Oui, un interrupteur fait le même travail',
      'Tout le câblage est prévu pour une commande par impulsion.'
    ]
  ],
  tlbp: [
    [
      'c',
      'Pourquoi les autres boutons marchaient ?',
      'Chaque bouton commande tout seul, à côté des autres',
      'Les boutons sont en série, celui-ci était le dernier',
      'Le télérupteur ignore les boutons en panne',
      'Les poussoirs sont en parallèle : un mort n’empêche pas les autres.'
    ],
    [
      'k',
      'Cet indice élimine quoi, d’un coup ?',
      'Le télérupteur, la lampe et le disjoncteur',
      'Seulement la lampe : le reste est à vérifier',
      'Le bouton : la panne est donc dans le câble',
      'Avec un autre bouton, tout marche. Donc tout ce qui est commun est bon.'
    ],
    [
      'k',
      'Quelle mesure sur le bouton suspect ?',
      '230 V à l’entrée, 0 V à la sortie pendant l’appui',
      '0 V à l’entrée, 0 V à la sortie pendant l’appui',
      '230 V à l’entrée, 230 V à la sortie pendant l’appui',
      'La phase arrive, l’appui ne la fait pas passer.'
    ],
    [
      's',
      'Et si aucun bouton ne marchait ?',
      'Ce qui est commun : bobine, disjoncteur, fil de commande',
      'Chaque bouton, l’un après l’autre',
      'La lampe, puis le neutre de la lampe',
      'Trois boutons ne meurent pas le même jour. On cherche le point commun.'
    ],
    [
      's',
      'Et si le bouton restait coincé enfoncé ?',
      'La bobine chaufferait, les autres boutons ne feraient plus rien',
      'La lampe resterait allumée, rien de plus',
      'Le disjoncteur tomberait aussitôt',
      'La bobine reste alimentée : elle ne voit plus d’impulsion, et elle finit par griller.'
    ],
    [
      'c',
      'Je peux en ajouter un près de l’entrée ?',
      'Oui : deux fils à relier aux autres boutons',
      'Oui, mais il faut un deuxième télérupteur',
      'Non : un télérupteur accepte trois boutons au plus',
      'C’est l’avantage du télérupteur. S’il a des voyants, on vérifie que l’appareil les accepte.'
    ]
  ],
  tlcont: [
    [
      'c',
      'On entend le clac, donc il marche, non ?',
      'La bobine marche, mais son contact ne laisse plus passer',
      'Oui : la panne est forcément dans la lampe',
      'Oui : ce sont les boutons qui sont usés',
      'Deux parties dans le même boîtier : celle qui reçoit l’ordre, et celle qui alimente la lampe.'
    ],
    [
      'k',
      'Quelle mesure sépare la bobine du contact ?',
      '230 V à l’entrée du contact, 0 V à la sortie après le clac',
      '230 V sur la bobine, tant qu’on appuie',
      '0 V sur la bobine, une fois relâché',
      'Il claque, la bobine est bonne. On passe donc au contact.'
    ],
    [
      'k',
      'Il est très chaud. Pourquoi ?',
      'Un contact charbonné laisse mal passer, et il chauffe',
      'Sa bobine reste alimentée tant que la lampe brille',
      'Le disjoncteur lui envoie trop de courant',
      'Comme une borne desserrée. C’est aussi un risque de feu.'
    ],
    [
      's',
      'Et si le neuf chauffait aussi au bout d’une semaine ?',
      'Je compterais les lampes : il y en a peut-être trop',
      'Je remplacerais les boutons poussoirs',
      'Je monterais un disjoncteur plus faible',
      'Beaucoup de LED allumées ensemble tirent un fort courant d’appel. La notice donne le nombre permis.'
    ],
    [
      's',
      'Et s’il n’y avait pas eu de clac ?',
      'J’aurais mesuré la bobine pendant l’appui',
      'J’aurais mesuré le contact, bouton relâché',
      'J’aurais remplacé la lampe d’abord',
      'Pas de clac : on cherche du côté de l’ordre, bobine ou boutons.'
    ],
    [
      'c',
      'Vous pouvez nettoyer le contact ?',
      'Non : ça ne s’ouvre pas, on le remplace',
      'Oui, avec une bombe à contacts, hors tension',
      'Oui, mais il faut le refaire chaque année',
      'Un modulaire ne s’ouvre pas. On le remplace par un équivalent.'
    ]
  ],
  cehc: [
    [
      'c',
      'Mon ballon est mort ?',
      'Non : il ne reçoit plus l’ordre de chauffer la nuit',
      'Oui : sa résistance ne chauffe plus que le jour',
      'Non, mais son thermostat est à remplacer',
      'En marche forcée, il chauffe. Le ballon et sa ligne sont donc bons.'
    ],
    [
      'c',
      'Pourquoi c’est arrivé avec le nouveau compteur ?',
      'Le petit fil de commande n’a pas été rebranché dessus',
      'Il limite la puissance, le ballon n’en a plus assez',
      'Il coupe le ballon pour faire des économies',
      'Le compteur ferme un contact aux heures creuses. Sans ce fil, le contacteur n’est jamais prévenu.'
    ],
    [
      'k',
      'Quel essai coupe le problème en deux ?',
      'Mettre le contacteur sur « I »',
      'Baisser puis relever le disjoncteur du ballon',
      'Mesurer l’isolement du ballon',
      'Ça chauffe ? La puissance est bonne, on cherche la commande.'
    ],
    [
      'k',
      'Quelle mesure confirme ?',
      '0 V sur la bobine du contacteur, en heures creuses',
      '0 V aux bornes du ballon, en marche forcée',
      'OL sur la résistance du ballon',
      'L’ordre n’arrive pas. On remonte : disjoncteur de 2 A, puis contact du compteur.'
    ],
    [
      's',
      'Et s’il y avait 230 V sur la bobine, sans clac ?',
      'La bobine serait coupée : contacteur à remplacer',
      'Le contact du compteur serait resté fermé',
      'La résistance du ballon serait coupée',
      'L’ordre arrive, l’appareil n’obéit pas.'
    ],
    [
      'c',
      'Je peux le laisser sur « I » en attendant ?',
      'Oui, quelques jours, mais il chauffera aussi au tarif fort',
      'Non : sans arrêt automatique, l’eau finirait par bouillir',
      'Oui, ça ne change rien à la facture',
      'Le thermostat le protège. C’est la facture qui grimpe. On n’oublie pas de le remettre sur Auto.'
    ],
    [
      's',
      'Et si la commande arrive, mais qu’il est midi ?',
      'C’est peut-être votre contrat : certains ont des heures creuses le jour',
      'C’est le contacteur qui est resté collé',
      'C’est l’horloge du ballon qui a pris du retard',
      'Les plages dépendent du contrat. Elles sont écrites sur la facture.'
    ]
  ],
  cethermo: [
    [
      'c',
      'Vous avez juste appuyé sur un bouton ?',
      'Oui, mais il faut trouver pourquoi il avait sauté',
      'Oui, ce bouton saute tout seul de temps en temps',
      'Oui, et je l’ai réglé plus haut pour qu’il tienne',
      'La sécurité coupe quand l’eau est beaucoup trop chaude. Elle ne saute pas pour rien.'
    ],
    [
      'c',
      'L’eau était brûlante, juste avant. C’est lié ?',
      'Oui : le réglage ne coupait plus, la sécurité a pris le relais',
      'Non : l’eau brûlante vient du contrat heures creuses',
      'Oui : la résistance était trop puissante',
      'Le client avait donné la cause sans le savoir.'
    ],
    [
      'k',
      '230 V au ballon, 0 A à la pince. Que cherches-tu ?',
      'Une ouverture dedans : sécurité, thermostat ou résistance',
      'Un court-circuit entre la résistance et la cuve',
      'Un disjoncteur trop faible au tableau',
      'La tension arrive, le courant ne passe pas : quelque chose est ouvert dedans.'
    ],
    [
      's',
      'Et si le bouton ressautait le lendemain ?',
      'Remplacer le thermostat, et regarder le calcaire',
      'Réarmer encore, il finit par se stabiliser',
      'Baisser la pression de l’eau à l’entrée',
      'Deux fois, ce n’est plus un hasard.'
    ],
    [
      'k',
      'Peut-on supprimer cette sécurité ?',
      'Jamais : c’est la dernière barrière contre la surchauffe',
      'Oui, si le thermostat de réglage est neuf',
      'Oui, si le ballon a son groupe de sécurité',
      'C’est la dernière barrière avant l’accident.'
    ],
    [
      'c',
      'Je peux réarmer moi-même la prochaine fois ?',
      'Non : dessous, il y a 230 V. Coupez le ballon et appelez',
      'Oui, si l’eau est redevenue froide',
      'Oui, il suffit de couper l’eau avant',
      'Sous ce capot, on consigne d’abord.'
    ]
  ],
  ceres: [
    [
      'c',
      'Le tableau claque, l’eau reste froide. Pourquoi ?',
      'Le courant arrive au ballon, mais la résistance est coupée',
      'Le contacteur claque, mais ses contacts sont soudés',
      'Le thermostat est réglé trop bas',
      'La commande marche, la puissance arrive. C’est le bout de la chaîne qui est mort.'
    ],
    [
      'k',
      'Un ballon de 2 200 W. La bonne valeur de résistance ?',
      'Environ 24 Ω',
      'Environ 0,5 Ω',
      'Environ 2 400 Ω',
      '230 × 230 divisé par 2 200. OL : elle est coupée.'
    ],
    [
      'k',
      'Pourquoi couper le courant avant de mesurer des ohms ?',
      'La valeur serait fausse, et l’appareil pourrait griller',
      'La résistance chaude donnerait une valeur trop haute',
      'Le différentiel tomberait pendant la mesure',
      'L’ohmmètre envoie son propre petit courant. Il ne supporte pas celui du réseau.'
    ],
    [
      'k',
      'Résistance changée. Quand remets-tu le courant ?',
      'Quand l’eau coule sans air à un robinet d’eau chaude',
      'Dès que la bride est resserrée et le joint en place',
      'Une heure après avoir ouvert l’arrivée d’eau',
      'Une résistance sans eau grille en quelques secondes.'
    ],
    [
      's',
      'Et si elle mesurait 24 Ω, mais que l’eau reste froide ?',
      'Elle serait bonne : je vérifierais les thermostats',
      'Elle serait à changer : 24 Ω, c’est trop peu',
      'Le ballon serait trop grand pour elle',
      'Une valeur juste l’innocente. On passe au suivant.'
    ],
    [
      'c',
      'Pourquoi elle a lâché ?',
      'Le calcaire l’entoure : elle surchauffe et finit par casser',
      'Trop de coupures de courant l’ont usée',
      'L’eau trop froide l’hiver la fait se fendre',
      'Dans une région calcaire, un détartrage de temps en temps la fait durer.'
    ]
  ],
  cefuite: [
    [
      'c',
      'Pourquoi toujours à 22 h 31 ?',
      'C’est l’heure où le ballon se met à chauffer',
      'C’est l’heure où tout le quartier consomme',
      'C’est l’heure où le compteur se remet à zéro',
      'Une panne qui a une heure a un programme. On cherche ce qui démarre à ce moment-là.'
    ],
    [
      'k',
      'Comment le prouver en pleine journée ?',
      'Le lancer sur « I », puis mesurer l’isolement',
      'Attendre 22 h 30 avec le client',
      'Remplacer le différentiel, et voir la nuit suivante',
      'On provoque la panne, puis on la mesure. Pas besoin de camper.'
    ],
    [
      'k',
      'Quelle mesure condamne la résistance ?',
      'Bien moins de 0,5 MΩ entre elle et la cuve',
      '24 Ω entre ses deux bornes',
      'OL entre ses deux bornes',
      '24 Ω entre ses bornes, elle chauffe encore. C’est entre elle et la cuve que ça fuit.'
    ],
    [
      's',
      'Et si c’était le disjoncteur du ballon qui tombait, et pas le différentiel ?',
      'Je chercherais un court-circuit ou une surcharge',
      'Je chercherais la même fuite, en plus grosse',
      'Je remplacerais le disjoncteur, il est usé',
      'Qui tombe te dit quoi chercher.'
    ],
    [
      'c',
      'On peut encore se doucher ?',
      'Oui, mais à l’eau froide ce soir : le ballon reste coupé',
      'Oui, si vous lancez le ballon sur « I » avant',
      'Oui : la fuite ne touche que le tableau',
      'On isole l’appareil dangereux, le reste de la maison retrouve son différentiel.'
    ],
    [
      'k',
      'Rouille et calcaire autour de la résistance. Tu regardes quoi d’autre ?',
      'L’anode et le joint, avant de remonter',
      'Le compteur et son contact heures creuses',
      'Les prises de la salle de bains',
      'Tant que le ballon est vidé, on contrôle ce qui s’use. Le client ne paie qu’un déplacement.'
    ]
  ],
  plaque: [
    [
      'c',
      'Le disjoncteur est levé, et la plaque est éteinte ?',
      'Le fil a brûlé dans la boîte, derrière le meuble',
      'Le disjoncteur est levé, mais il ne laisse plus passer',
      'La plaque s’est mise en sécurité enfants',
      'Rien n’est tombé : on cherche une coupure entre le tableau et l’appareil.'
    ],
    [
      'k',
      '32 A et une borne mal serrée : ça donne quoi ?',
      'Beaucoup de chaleur au même endroit, et la borne fond',
      'Une chute de tension, et la plaque chauffe moins',
      'Une fuite, et le différentiel tombe',
      'Plus le courant est fort, moins un mauvais contact pardonne.'
    ],
    [
      'k',
      'Comment tu refais la connexion ?',
      'Couper jusqu’au cuivre propre, bornier prévu pour 32 A',
      'Nettoyer la borne et resserrer plus fort',
      'Des connecteurs automatiques de 2,5 mm²',
      'On ne garde rien de ce qui a chauffé.'
    ],
    [
      'c',
      'La cuisine est neuve, je peux réclamer au cuisiniste ?',
      'Oui : gardez la pièce brûlée et mon compte rendu',
      'Non : l’électricité n’est jamais garantie',
      'Non : après trois mois, c’est trop tard',
      'Un écrit et une preuve. C’est aussi à cela que sert ton compte rendu.'
    ],
    [
      's',
      'Et si seulement deux feux sur quatre étaient froids ?',
      'Je regarderais les ponts et les fils au bornier',
      'Je remplacerais le disjoncteur de 32 A',
      'Je chercherais une fuite à la terre',
      'Une moitié d’appareil morte : une moitié d’alimentation qui manque.'
    ],
    [
      'c',
      'En attendant, je peux la brancher sur une prise ?',
      'Non : elle demande 32 A, une prise en donne 16',
      'Oui, sur une prise seule sur son circuit',
      'Oui, avec une rallonge de 2,5 mm² déroulée',
      'La fiche et le fil fondraient. Un petit réchaud, en revanche, oui.'
    ]
  ],
  four: [
    [
      'c',
      'Il est cassé, mon four ?',
      'Non : après la coupure, il attend qu’on règle l’heure',
      'Oui : la coupure a grillé sa carte',
      'Non, mais sa résistance est à changer',
      '« 0:00 » qui clignote : il a perdu l’heure, et son programmateur bloque la cuisson.'
    ],
    [
      'k',
      'Ta première mesure, avant de démonter quoi que ce soit ?',
      'La tension à sa prise',
      'L’isolement de ses résistances',
      'Le courant qu’il tire, à la pince',
      'La tension arrive : le problème est dans l’appareil, ou dans son réglage.'
    ],
    [
      'c',
      'Je suis gêné de vous avoir dérangé pour ça…',
      '« Au moins, on sait que votre installation est bonne. »',
      '« Ça arrive souvent, tout est dans la notice. »',
      '« La prochaine fois, appelez plutôt le fabricant. »',
      'Un client bien reçu rappelle. Un client vexé, jamais.'
    ],
    [
      's',
      'Et si l’afficheur était complètement éteint ?',
      'Je mesurerais à la prise, puis je remonterais au tableau',
      'Je débrancherais l’horloge du four',
      'Je remplacerais le câble du four',
      'Pas d’affichage, peut-être pas de courant.'
    ],
    [
      'k',
      'Que factures-tu ?',
      'Le déplacement et le diagnostic annoncés, rien de plus',
      'Une heure pleine, même pour cinq minutes',
      'Rien : aucune pièce n’a été changée',
      'Un prix annoncé avant, une panne expliquée honnêtement.'
    ],
    [
      'c',
      'Pourquoi le courant avait été coupé ?',
      'Une coupure de quartier suffit. Si ça revient, on cherchera',
      'C’est le four : au démarrage, il tire trop',
      'C’est le différentiel : il coupe une fois par mois',
      'On demande s’il y a eu d’autres coupures : c’est peut-être le début d’une autre panne.'
    ]
  ],
  linky: [
    [
      'c',
      'Mon tableau est bon, alors ?',
      'Oui : vous dépassez votre contrat, le compteur coupe',
      'Non : si le compteur coupe, c’est qu’il y a une fuite',
      'Oui, c’est le compteur qui est trop sensible',
      'Rien n’est tombé dans le tableau. Le message est sur l’écran du compteur.'
    ],
    [
      'k',
      'Contrat de 6 kVA : ça fait combien d’ampères ?',
      'Environ 26 A',
      'Environ 15 A',
      'Environ 60 A',
      '6 000 divisés par 230. Four, ballon et radiateurs ensemble : c’est vite dépassé.'
    ],
    [
      'c',
      'Je remets le courant comment ?',
      'Coupez un gros appareil, puis appuyez sur son bouton',
      'Baissez puis relevez le différentiel du haut',
      'Attendez : il se remet tout seul au bout d’une heure',
      'Si on relance tout d’un coup, il recoupe aussitôt.'
    ],
    [
      'c',
      'Il faut que je paie un plus gros contrat ?',
      'Pas forcément : un délesteur ou d’autres horaires suffisent souvent',
      'Oui : au-delà de deux radiateurs, c’est obligatoire',
      'Non : il suffit d’un disjoncteur plus gros',
      'On propose le moins cher d’abord. Le ballon la nuit, c’est déjà beaucoup.'
    ],
    [
      's',
      'Et si un seul disjoncteur du tableau tombait, à chaque fois le même ?',
      'Ce serait un circuit surchargé, pas le contrat',
      'Ce serait encore le contrat, sur ce circuit',
      'Ce serait une fuite sur ce circuit',
      'Le contrat coupe toute la maison. Un disjoncteur coupe une ligne.'
    ],
    [
      'k',
      'Qu’est-ce qu’un délesteur ?',
      'Il coupe un radiateur ou le ballon quand la maison tire trop',
      'Il augmente la puissance pendant quelques minutes',
      'Il répartit la puissance sur trois phases',
      'Quelques minutes de radiateur en moins, et personne ne s’en aperçoit.'
    ]
  ],
  reseau: [
    [
      'c',
      'Vous ne pouvez rien faire ?',
      'Non : le courant n’arrive plus. On appelle Enedis ensemble',
      'Si : je peux réarmer le compteur avec un outil',
      'Si : je peux passer sur l’autre phase',
      'Ton travail s’arrête aux bornes du disjoncteur de branchement.'
    ],
    [
      'k',
      'Quels deux signes suffisent ?',
      'Compteur éteint, et voisins dans le noir',
      'Compteur éteint, et différentiels baissés',
      'Compteur allumé, et disjoncteur général baissé',
      'Deux observations, aucune mesure, et tu as la réponse.'
    ],
    [
      's',
      'Et si les voisins avaient du courant ?',
      'Ce serait peut-être votre branchement : Enedis aussi',
      'Ce serait donc votre tableau, je l’ouvrirais',
      'Ce serait le compteur, je le remplacerais',
      'Compteur éteint et général levé : le courant n’entre pas, même si la rue est éclairée.'
    ],
    [
      'c',
      'Et mon congélateur ?',
      'Ne l’ouvrez pas : plein et fermé, il tient environ une journée',
      'Sortez tout de suite ce qui est au-dessus',
      'Mettez-le sur position maximum, pour le retour',
      'Un conseil simple, et le client se souviendra de toi.'
    ],
    [
      'c',
      'Que faire avant le retour du courant ?',
      'Éteindre plaque, fer et chauffages',
      'Baisser puis relever le général toutes les heures',
      'Laisser une lampe et le four allumés pour voir',
      'Au retour, tout démarre ensemble. Et une plaque oubliée peut mettre le feu.'
    ],
    [
      'c',
      'J’ai un groupe électrogène, je le branche sur une prise ?',
      'Jamais : vous enverriez du courant à ceux qui réparent',
      'Oui, si le disjoncteur de la prise est baissé',
      'Oui, si le groupe fait moins de 3 000 W',
      'On branche les appareils directement sur le groupe, ou on fait poser un inverseur.'
    ]
  ]
};
const SOS_QUI = {
  k: 'Le chef, au téléphone',
  s: 'Et si…'
};
/** Les questions d'une panne : les jamais vues d'abord, une du client, une du chef, un « et si », puis le reste. */
function sosQs(k) {
  const s = sosS(),
    vu = (s.pq || (s.pq = {}))[k] || (s.pq[k] = []),
    L = (SOS_PQ[k] || []).map((q, i) => ({ i, k, w: q[0], q: q[1], r: q.slice(2, 5), x: q[5] })),
    T = [...shuf(L.filter(q => !vu.includes(q.i))), ...shuf(L.filter(q => vu.includes(q.i)))],
    tete = ['c', 'k', 's'].map(w => T.find(q => q.w === w)).filter(Boolean);
  return [...tete, ...T.filter(q => !tete.includes(q))];
}
/**
 * La discussion : un fil de messages. Le client et le chef écrivent, tu choisis ta réponse.
 * o : { client, L questions, n : combien avant de proposer la sortie, t : titre, fini : texte du bouton de sortie }
 * fin(bonnes, posées)
 */
function sosDiscute(o, fin) {
  let i = 0,
    bon = 0;
  const NB = Math.min(o.n || 3, o.L.length),
    tete = (w, h) =>
      w === 'c' ? `<i class="pn">${pnjSvg(o.client, h || 0)}</i>` : `<i class="cf">${CHEF_SVG}</i>`,
    nom = w => (w === 'c' ? o.client : SOS_QUI[w]);
  app.innerHTML = `<div class="sos-cv"><header><button class="bo-x" id="cvx" aria-label="Terminer">${ic('x')}</button><div><b>${esc(o.t || 'Avant de partir')}</b><small id="cvs"></small></div></header><main id="cvm" aria-live="polite"></main><footer id="cvf"></footer></div>`;
  scrollTo(0, 0);
  const M = $('#cvm'),
    F = $('#cvf'),
    ajoute = h => {
      M.insertAdjacentHTML('beforeend', h);
      const d = M.lastElementChild;
      requestAnimationFrame(() => M.scrollTo({ top: M.scrollHeight, behavior: 'smooth' }));
      return d;
    },
    sortie = () => fin(bon, i);
  $('#cvx').onclick = sortie;
  const pose = () => {
    const Q = o.L[i],
      R = shuf(Q.r.map((t, z) => ({ t, z })));
    $('#cvs').textContent = i < NB ? `${i + 1} sur ${NB}` : `question ${i + 1}, en plus`;
    ajoute(
      `<div class="cv-m ${Q.w}">${tete(Q.w)}<div><small>${esc(nom(Q.w))}</small><p>${boTx(Q.q)}</p></div></div>`
    );
    F.innerHTML = `<small>Tu réponds</small>${R.map((c, z) => `<button data-z="${z}">${boTx(c.t)}</button>`).join('')}`;
    F.querySelectorAll('[data-z]').forEach(
      b =>
        (b.onclick = () => {
          const c = R[+b.dataset.z],
            ok = c.z === 0,
            vu = Q.k && sosS().pq[Q.k];
          i++;
          bon += ok ? 1 : 0;
          if (vu && !vu.includes(Q.i)) vu.push(Q.i);
          prQuestion({ q: Q.q, r: Q.r, x: Q.x, d: Q.d || 'dep' }, ok, c.t, 'dep', 'Dépannage');
          bump(ok, ok ? 6 : 1);
          fxSound(ok ? 'ok' : 'ko');
          if (!ok) fxBuzz(30);
          ajoute(
            `<div class="cv-m moi ${ok ? 'ok' : 'ko'}"><div><p>${boTx(c.t)}</p>${ic(ok ? 'okc' : 'x')}</div></div>`
          );
          ajoute(
            `<div class="cv-m ex">${tete('k')}<div>${ok ? '' : `<p><b>Plutôt : ${boTx(Q.r[0])}</b></p>`}<p>${boTx(Q.x)}</p></div></div>`
          );
          if (i < NB) return pose();
          const re = o.L.length - i;
          F.innerHTML = `<button class="btn y" id="cv1">${esc(o.fini || 'Voir la facture')}</button>${re ? `<button class="btn" id="cv2">Continuer à discuter, encore ${re} question${re > 1 ? 's' : ''}</button>` : ''}`;
          $('#cv1').onclick = sortie;
          if ($('#cv2')) $('#cv2').onclick = pose;
        })
    );
  };
  pose();
}

// ---------- les pannes à retravailler ----------
/** Une panne dont on a demandé la solution revient, jusqu'à ce qu'on la trouve. S.sos.rv = { panne: combien de fois }. */
const sosRv = () => Object.keys(sosS().rv || {}).filter(k => FAULTS.some(f => f.k === k));
/** La même panne, chez quelqu'un d'autre. */
function sosReprend(back, k) {
  const st = newSim({ k: k || pick(sosRv()) });
  st.gr = ri(0, 97);
  sosRun(st, back);
}
const sosRvTx = () => {
  const F = [...new Set(sosRv().map(k => FAULTS.find(f => f.k === k).fam.toLowerCase()))],
    n = sosRv().length;
  return `${n} panne${n > 1 ? 's' : ''} dont tu as demandé la solution : ${F.join(', ')}`;
};
