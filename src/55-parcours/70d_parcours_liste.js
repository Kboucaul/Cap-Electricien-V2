/**
 * Parcours métier : la liste
 *
 * PAR[id] = { n nom, d en une phrase, c couleur, art dessin, niv: [cinq niveaux { t titre, s ce que tu sauras faire, e: [codes d'étape] }] }.
 * Un code est « genre:référence » (voir PA_K). Le passage de niveau s'ajoute tout seul à la fin de chaque niveau.
 */
const PA_NV = ['Débutant', 'Apprenti', 'Professionnel', 'Compagnon', 'Expert'];
const PAR = {
  secu: {
    n: 'Travailler en sécurité',
    d: 'Couper, prouver, protéger. Avant tout le reste.',
    c: '#c62828',
    niv: [
      {
        t: 'Comprendre le danger',
        s: 'Tu sais ce que le courant fait au corps, et par où il passe.',
        e: 'an:seuils an:contacts lc:securite/effets bx:defaut bx:sansterre an:epi qs:sec-corps'
      },
      {
        t: 'Couper, et le prouver',
        s: 'Tu rends un circuit sûr dans le bon ordre, VAT compris.',
        e: 'an:consigne lc:securite/consignation an:vat ap:vat ge:vat cs:0 po:prise/secu cs:2 qs:sec-cons'
      },
      {
        t: 'Sur tous les chantiers',
        s: 'Tu sais ce que ton habilitation permet, et quand t’arrêter.',
        e: 'an:habil lc:securite/habilitation cs:1 cs:8 po:tableau/secu l3:choc fi:c_amiante an:arcflash qs:sec-hab'
      },
      {
        t: 'Quand ça tourne mal',
        s: 'Tu portes secours, et tu consignes en atelier comme sur une borne.',
        e: 'an:secours lc:securite/conduite lc:securite/trois cs:3 cs:4 cs:9 an:arretpv jo:toit qs:sec-epi'
      },
      {
        t: 'Les cas que personne n’aime',
        s: 'Groupe de secours, condensateurs, ligne aérienne : tu vois la source cachée.',
        e: 'cs:5 cs:6 cs:7 an:defauttt lc:securite/analyser l3:black qs:sec-ter ju:sec'
      }
    ]
  },
  ins: {
    n: 'Installation',
    d: 'Du premier interrupteur à la maison entière.',
    c: '#2457c5',
    niv: [
      {
        t: 'Le premier circuit',
        s: 'Tu câbles une lampe et une prise, proprement.',
        e: 'an:simple su:0 cb:sa pf:0 an:couleurs ge:denud ge:borne cb:prise qs:ins-cab'
      },
      {
        t: 'Commander et brancher',
        s: 'Double allumage, va-et-vient, prise commandée : du schéma au mur.',
        e: 'an:double cb:da an:vv su:3 cb:vv pf:4 fi:c_prise ge:prise ge:dcl su:2 cb:pc ch:prise qs:ins-lum'
      },
      {
        t: 'Équiper une pièce',
        s: 'Tu implantes, tu traces, tu choisis fils, gaines et disjoncteur.',
        e: 'an:hauteurs nx:chambre/place nx:sejour/place an:circuits an:section pf:2 pf:11 po:bureau/impl+pass po:bureau/fils an:telerupteur cb:tl pf:7 fi:c_circuit gn:dj ch:lampe qs:ins-norme'
      },
      {
        t: 'Cuisine et salle de bains',
        s: 'Les deux pièces où l’erreur coûte cher : volumes, circuits spécialisés, liaison équipotentielle.',
        e: 'an:volumes nx:sdb1/vol nx:sdb1/place an:equipot fi:c_les nx:cuisine/place fi:c_plaque po:plaque/brn po:linge/tab nx:cuisine/err fi:c_volumes ch:sdb jo:livraison qs:ins-piece'
      },
      {
        t: 'La maison complète',
        s: 'Tu prends un plan, tu livres une maison en service.',
        e: 'an:chantier lc:logement/etude an:etel pf:17 pf:21 cb:det fi:c_dehors nx:terrasse/err fi:c_final ta:build ch:cuisine ca:gar qs:ins-ter qs:ins-xp'
      }
    ]
  },
  dep: {
    n: 'Dépannage',
    d: 'Écouter, éliminer, mesurer, prouver.',
    c: '#d9480f',
    niv: [
      {
        t: 'Lire la panne',
        s: 'Tu regardes le tableau et tu sais déjà quoi chercher.',
        e: 'an:sixetapes ec:lire an:troiscauses ec:quest dg:/1 ap:multi mm:0 fi:f_congelo qs:dep-meth'
      },
      {
        t: 'Isoler',
        s: 'Tu coupes la panne en deux jusqu’à la tenir.',
        e: 'ec:temps so:cc_app an:differentiel ec:isole so:fuite_app fi:f_lavelinge ec:moitie an:prisemorte so:open_L an:lampemorte ec:lampe so:inter qs:dep-prot'
      },
      {
        t: 'Mesurer pour conclure',
        s: 'Chaque mesure élimine une moitié des causes.',
        e: 'ec:appareil ec:mesure an:moitie mm:13 so:open_N ec:repare so:vvnav fi:f_teleru so:tlbob an:ballon ec:chaud so:cehc dg:/2 dg:lum/3 qs:dep-circ'
      },
      {
        t: 'Les pannes sournoises',
        s: 'Neutre croisé, fuites qui s’additionnent, pluie : tu ne te laisses plus tromper.',
        e: 'an:fuite ap:isol ec:fuite fi:f_pluie so:fuite_ext an:neutre ec:neutre so:ncross fi:f_cumul so:cumul so:id_hs an:contactmauvais so:borne ec:moteur fi:f_ronfle qs:dep-neu qs:dep-ter'
      },
      {
        t: 'Seul face au client',
        s: 'Plus personne ne te souffle. Tu trouves, tu répares, tu expliques.',
        e: 'so:npe/seul ca:inv dg:/4 fi:f_neutretri ca:pom ec:client jo:samedi so:alea/seul fi:f_onduleur qs:dep-xp ju:dep sq:'
      }
    ]
  },
  ren: {
    n: 'Rénovation',
    d: 'Reconnaître l’ancien, sauver ce qui est bon, passer sans casser.',
    c: '#8a5a2b',
    niv: [
      {
        t: 'Reconnaître l’ancien',
        s: 'Tu ouvres une boîte de 1955 et tu sais ce que tu regardes.',
        e: 'rn:detective/1 fi:c_tissu lc:pieces/logement an:contactmauvais fi:c_dominos qs:ren-1'
      },
      {
        t: 'Mettre en sécurité',
        s: 'Les six points, dans l’ordre du danger.',
        e: 'an:terre bx:sansdiff rn:tri/1 an:deuxdiff fi:f_terre rn:detective/2 an:equipot xe:studio po:renove/ctl qs:ren-2'
      },
      {
        t: 'Passer les fils sans tout casser',
        s: 'Saignée, moulure, plinthe, combles : tu choisis le bon chemin.',
        e: 'rn:passage/1 fi:c_beton ge:goul ap:mural fi:c_gaine ge:aig an:remplissage rn:passage/2 po:renove/impl+pass ge:irl qs:ren-3'
      },
      {
        t: 'Pièce par pièce, chez les gens',
        s: 'Tu rénoves une maison habitée, sans couper le congélateur.',
        e: 'jo:habite fi:c_volumes nx:sdb2/err fi:c_spots fi:c_module rn:tri/2 rf:t2/neutres fi:c_amiante ch:sdb xe:coloc rn:detective/3 qs:ren-4'
      },
      {
        t: 'La rénovation complète',
        s: 'Relevé, choix, chantier, preuves, papiers : tout tient debout.',
        e: 'ca:app xe:grandmere xe:beaufrere rf:pavillon/tout fi:c_final jo:contre xe:chef qs:ren-5 ch:renove'
      }
    ]
  },
  tab: {
    n: 'Tableaux et refonte',
    d: 'Lire, composer, démonter un vieux tableau et le refaire.',
    c: '#0f766e',
    niv: [
      {
        t: 'Lire un tableau',
        s: 'Chaque module a un rôle, et tu le connais.',
        e: 'an:tableau an:agcp an:disjoncteur l3:disj an:differentiel l3:diff lc:tableau/lire+un+tableau ta:read qs:tab-1'
      },
      {
        t: 'Composer un tableau neuf',
        s: 'Circuits, calibres, différentiels, réserve : ton coffret passe le contrôle.',
        e: 'an:circuits an:courbes an:typesdiff an:calibreid gn:id an:peigne ta:build bx:tableau ta:hunt ge:tab qs:tab-2'
      },
      {
        t: 'Préparer la refonte',
        s: 'Avant de toucher : relever, repérer, retrouver chaque neutre.',
        e: 'fi:c_muet rf:studio/releve rf:studio/repere an:neutre rf:studio/neutres rf:studio/decide lc:tableau/renover rf:t2/releve rf:t2/repere qs:tab-3'
      },
      {
        t: 'Refaire le tableau',
        s: 'La journée où la maison est coupée : rien n’est laissé au hasard.',
        e: 'rf:t2/bascule fi:c_rangee ap:dyna ge:remp an:parafoudre an:selectivite po:tableau/ctl rf:studio/tout rf:cuisine/tout fi:f_neutres qs:tab-4'
      },
      {
        t: 'Les tableaux difficiles',
        s: 'Triphasé, borne, solaire, bricolages empilés : on t’appelle pour ça.',
        e: 'an:equilibre ta:bal fi:c_sansneutre an:delestage rf:bricolo/tout rf:ferme/tout gn:prot rf:voiture/tout ca:app qs:tab-5 ch:tableau'
      }
    ]
  },
  mes: {
    n: 'Mesurer et contrôler',
    d: 'Le bon appareil, les bons points, la bonne conclusion.',
    c: '#00838f',
    niv: [
      {
        t: 'Premiers relevés',
        s: 'Tension, pile, fusible, continuité : ton multimètre ne te fait plus peur.',
        e: 'an:mesurer ap:multi mm:0 mm:1 an:continuite mm:3 mm:2 mm:6 qs:mes-1'
      },
      {
        t: 'Courants et ohms',
        s: 'Tu mesures un courant sans griller le fusible.',
        e: 'an:ampere ap:pince mm:8 mm:4 mm:5 mm:7 ap:conti mm:10 ec:appareil qs:mes-2'
      },
      {
        t: 'Contrôler une installation',
        s: 'Isolement, terre, différentiel : les trois mesures qui engagent ta signature.',
        e: 'an:isolement ap:isol ge:iso ap:terre an:terre ap:diff an:essais po:bureau/ctl mm:12 mm:17 gn:mes qs:mes-3'
      },
      {
        t: 'Mettre en service',
        s: 'Du dernier serrage au procès-verbal, dans l’ordre.',
        e: 'ap:boucle ap:fuite ap:therm lc:maintenance/fiche+d po:cuisine/ctl l3:msv jo:controle mm:14 mm:18 fi:c_final xe:neuf ge:recep qs:mes-4'
      },
      {
        t: 'Juger et prouver',
        s: 'Tu dis ce qui est sain, ce qui est à refaire, ce qui est dangereux.',
        e: 'xe:chef xe:cave xe:gite mm:19 mm:20 mm:21 ap:phases gn:prot ju:mes xe:alea'
      }
    ]
  },
  pla: {
    n: 'Plans, schémas, calculs',
    d: 'Lire un plan, choisir une section, prévoir la puissance.',
    c: '#5e35b1',
    niv: [
      {
        t: 'Les lois de base',
        s: 'U, R, I et P se répondent, et tu sais les faire parler.',
        e: 'an:tension an:ohm gn:ohm an:serpar an:puissance gn:pui bx:pile qs:pla-1'
      },
      {
        t: 'Lire un schéma',
        s: 'Du symbole au courant qui passe.',
        e: 'an:schemas4 an:nonc an:reperes su:0 su:1 an:developpe su:3 su:5 qs:pla-2'
      },
      {
        t: 'Du plan aux gaines',
        s: 'Tu regardes un plan, et tu sais quoi tirer.',
        e: 'an:filsgaine pf:0 pf:3 pf:6 pf:8 pf:9 an:remplissage an:section an:chute gn:sec su:6 pf:13 qs:pla-3'
      },
      {
        t: 'Dimensionner',
        s: 'Section, calibre, chute de tension, abonnement : tes chiffres tiennent.',
        e: 'an:abonnement ca:pac gn:dj gn:bil bx:longueur bx:calibre pf:16 pf:18 su:9 ca:gar an:lumens gn:lux'
      },
      {
        t: 'Bureau d’études',
        s: 'Longues lignes, défauts, triphasé, éclairage : tu démontres.',
        e: 'gn:sec2 an:defauttt gn:prot su:12 pf:19 pf:20 ca:bur gn:tri lc:logement/etude qs:pla-4'
      }
    ]
  },
  con: {
    n: 'Chauffage, eau chaude, confort',
    d: 'Ballon, radiateurs, volets, VMC, maison pilotée.',
    c: '#c2561b',
    niv: [
      {
        t: 'L’eau chaude',
        s: 'Le ballon et son contacteur n’ont plus de secret.',
        e: 'l3:ce an:journuit su:9 cb:ce fi:c_ballon an:ballon qs:con-1'
      },
      {
        t: 'Chauffer',
        s: 'Radiateurs, fil pilote, puissance : au bon endroit, au bon moment.',
        e: 'an:filpilote bx:filpilote pf:16 fi:f_pilote mm:20 an:delestage po:chauffage/tab fi:f_convecteur an:pac dg:chauf/2'
      },
      {
        t: 'Volets, VMC, minuteries',
        s: 'Les moteurs de la maison et leurs commandes.',
        e: 'an:volet su:8 cb:volet pf:15 ch:volets su:7 cb:vmc fi:c_vmc an:minuterie cb:minu an:detecteur cb:det qs:con-2'
      },
      {
        t: 'Dépanner le confort',
        s: 'Plus d’eau chaude, volet bloqué, maison humide : tu remontes à la cause.',
        e: 'so:cethermo so:ceres so:cefuite fi:f_contacteur fi:f_enplein fi:f_volet fi:f_vmc fi:c_volets2 mm:7 jo:hiver qs:con-4 ch:ballon'
      },
      {
        t: 'Le bâtiment piloté',
        s: 'KNX, DALI, GTB : un fil qui parle à tout le monde.',
        e: 'an:gtb an:knx an:dali an:lumierejour gn:bus cb:gtbz dg:gtb/3 lc:gtb/un+scenario ch:chauffage qs:con-3'
      }
    ]
  },
  vdi: {
    n: 'Réseau et courants faibles',
    d: 'Prises RJ45, fibre, télé, interphone, bus.',
    c: '#0277bd',
    niv: [
      {
        t: 'Les petits courants',
        s: 'Tu sais ce qui circule dans ces fils-là, et pourquoi on les sépare.',
        e: 'an:paires lc:comm/courants an:etoile bx:sonnette fi:f_sonnette qs:vdi-1'
      },
      {
        t: 'Câbler une prise',
        s: 'Huit fils dans l’ordre, un testeur au vert.',
        e: 'an:rj45 rj: ge:rj ap:rj fi:c_reseau lc:comm/cabler'
      },
      {
        t: 'Tout le logement',
        s: 'Coffret, étoile, prises : le réseau d’une maison entière.',
        e: 'an:cheminfibre lc:comm/reseau an:fibre ch:reseau lc:comm/television jo:bureau nx:sejour/place'
      },
      {
        t: 'Trouver le défaut',
        s: 'Lien lent, prise morte, portier muet : tu cherches avec méthode.',
        e: 'lc:comm/trouver fi:f_rj45 dg:com/2 bx:spots mm:9 fi:f_orage dg:com/0'
      },
      {
        t: 'Bus et bâtiment connecté',
        s: 'Du réseau informatique au bus de terrain.',
        e: 'an:gtb an:knx an:dali lc:gtb/cabler gn:bus dg:gtb/2 cb:gtbz qs:vdi-3 qs:vdi-2 ch:boutique'
      }
    ]
  },
  mot: {
    n: 'Moteurs et industrie',
    d: 'Du contacteur au grafcet, dans une armoire.',
    c: '#37474f',
    niv: [
      {
        t: 'Le moteur',
        s: 'Pourquoi il tourne, et ce que dit sa plaque.',
        e: 'an:champ l3:mot an:triphase an:plaque an:etoiletri cb:etoile3 cb:triangle3 qs:mot-1'
      },
      {
        t: 'Le contacteur',
        s: 'Marche, arrêt, auto-maintien : la commande la plus utile du métier.',
        e: 'an:contacteur l3:cont su:10 cb:auto bd:d14 an:thermique cb:sig mm:15'
      },
      {
        t: 'Le départ moteur',
        s: 'Tu choisis, tu câbles, tu mets en route.',
        e: 'gn:mot ta:mot cb:dd3p cb:dd3c ge:moteur ap:phases fi:c_moteur an:inversion su:11 cb:inv bd:d13 ch:moteur qs:mot-2'
      },
      {
        t: 'Dépanner une machine',
        s: 'Commande ou puissance ? Tu réponds en deux mesures.',
        e: 'ec:moteur mm:11 fi:f_maintien fi:f_thermique fi:f_bobine mm:16 dg:cmd/3 fi:f_envers jo:usine dg:mot/3 cs:3 ca:pom'
      },
      {
        t: 'Automatismes',
        s: 'Capteurs, grafcet, variateur, régimes de neutre.',
        e: 'an:capteur lc:industriel/brancher an:grafcet an:automate an:demarrage su:12 bx:etoile an:variateur an:urgence an:regimes gn:mot2 qs:mot-3 ch:portail qs:mot-4'
      }
    ]
  },
  nrj: {
    n: 'Solaire et recharge',
    d: 'Panneaux, onduleur, bornes : les chantiers qui montent.',
    c: '#e08600',
    niv: [
      {
        t: 'Produire',
        s: 'De la lumière à l’ampère.',
        e: 'an:cellule an:seriepv lc:pv/grandeurs an:ombre an:onduleur qs:nrj-1'
      },
      {
        t: 'Recharger',
        s: 'Modes, connecteurs, temps de charge.',
        e: 'an:modesve an:borne an:tempsve cb:prenf lc:irve/circuit gn:ve qs:nrj-2'
      },
      {
        t: 'Poser une borne',
        s: 'Un circuit pour elle seule, le bon différentiel, le bon réglage.',
        e: 'fi:c_borne cb:irve lc:irve/etude an:typesdiff po:borne/brn cs:9 po:borne/visite+devis ch:borne'
      },
      {
        t: 'Raccorder du solaire',
        s: 'Côté continu, côté alternatif, et la coupure qui sauve.',
        e: 'lc:pv/installation+cote+continu gn:pv cb:pvinj bx:pv an:arretpv mm:21 an:autoconso lc:pv/ordre fi:f_mc4 ch:solaire'
      },
      {
        t: 'Dépanner et optimiser',
        s: 'Borne qui refuse, onduleur qui s’arrête, abonnement trop juste.',
        e: 'fi:f_ve_terre fi:f_ve_19h dg:irve/3 fi:f_onduleur dg:pv/3 xe:voiture an:delestage jo:borne rf:voiture/tout qs:nrj-3'
      }
    ]
  },
  cli: {
    n: 'Client, devis, chantier',
    d: 'Écouter, chiffrer, organiser, livrer.',
    c: '#6a3fb8',
    niv: [
      {
        t: 'Le premier contact',
        s: 'Tu poses les bonnes questions, et on te fait confiance.',
        e: 'ec:quest dg:/1 lc:maintenance/bien po:prise/visite qs:cli-1'
      },
      {
        t: 'Préparer',
        s: 'Rien d’oublié au dépôt, rien d’improvisé chez les gens.',
        e: 'po:lampe/etude po:lampe/camion gn:metre po:cuisine/etude po:sdb/camion an:tri lc:energie/dechets'
      },
      {
        t: 'Chiffrer',
        s: 'Un devis juste : ni trop bas, ni trop haut, ni illégal.',
        e: 'an:pourcent gn:pct po:vv/visite+devis lc:maths/mini-devis dv: po:plaque/visite+devis qs:cli-2'
      },
      {
        t: 'Livrer',
        s: 'Mise en service, explications, papiers : le client te rappellera.',
        e: 'ec:client ge:recep lc:maintenance/fiche+d jo:troisdevis po:immeuble/visite+devis ju:cli xe:bebe'
      },
      {
        t: 'Voir plus grand',
        s: 'Imprévus, impayés, salariés : tu tiens la barre.',
        e: 'qs:cli-3 po:renove/visite+devis xe:chef jo:contre po:solaire/visite+devis ju:moi ch:boutique'
      }
    ]
  }
};
const PA_IDS = Object.keys(PAR);
// les étapes en liste, avec le passage de niveau à la fin
for (const p of PA_IDS) PAR[p].niv.forEach((N, i) => (N.e = [...N.e.split(' '), `ex:${p}/${i}`]));
