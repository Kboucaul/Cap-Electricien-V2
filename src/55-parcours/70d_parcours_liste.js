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
        e: 'an:seuils an:contacts tp:secu1 lc:securite/effets mm:26 bx:defaut bx:sansterre an:epi qs:sec-corps'
      },
      {
        t: 'Couper, et le prouver',
        s: 'Tu rends un circuit sûr dans le bon ordre, VAT compris.',
        e: 'an:consigne lc:securite/consignation tp:secu2 an:vat ap:vat ge:vat cs:0 po:prise/secu cs:2 qs:sec-cons'
      },
      {
        t: 'Sur tous les chantiers',
        s: 'Tu sais ce que ton habilitation permet, et quand t’arrêter.',
        e: 'an:habil lc:securite/habilitation tp:secu3 cs:1 bd:d12 cs:8 po:tableau/secu l3:choc fi:c_amiante an:arcflash qs:sec-hab'
      },
      {
        t: 'Quand ça tourne mal',
        s: 'Tu portes secours, et tu consignes en atelier comme sur une borne.',
        e: 'an:secours lc:securite/conduite tp:secu4 lc:securite/trois bd:d8 cs:3 cs:4 cs:9 an:arretpv jo:toit qs:sec-epi'
      },
      {
        t: 'Les cas que personne n’aime',
        s: 'Groupe de secours, condensateurs, ligne aérienne : tu vois la source cachée.',
        e: 'cs:5 cs:6 tp:secu5 cs:7 mm:27 an:defauttt lc:securite/analyser l3:black qs:sec-ter ju:sec'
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
        e: 'an:simple su:0 tp:ins1 cb:sa bx:allumage pf:0 an:couleurs ge:denud ge:borne cb:prise qs:ins-cab'
      },
      {
        t: 'Commander et brancher',
        s: 'Double allumage, va-et-vient, prise commandée : du schéma au mur.',
        e: 'an:double cb:da tp:ins2 an:vv cb:sa2 su:3 cb:vv cb:repiq pf:4 fi:c_prise ge:prise ge:dcl su:2 cb:pc ch:prise qs:ins-lum'
      },
      {
        t: 'Équiper une pièce',
        s: 'Tu implantes, tu traces, tu choisis fils, gaines et disjoncteur.',
        e: 'an:hauteurs nx:chambre/place tp:ins3 nx:sejour/place bx:prises an:circuits an:section cb:deuxcirc pf:2 pf:11 po:bureau/impl+pass po:bureau/fils an:telerupteur cb:tl pf:7 fi:c_circuit gn:dj ch:lampe qs:ins-norme'
      },
      {
        t: 'Cuisine et salle de bains',
        s: 'Les deux pièces où l’erreur coûte cher : volumes, circuits spécialisés, liaison équipotentielle.',
        e: 'an:volumes nx:sdb1/vol tp:ins4 nx:sdb1/place bx:plaque an:equipot fi:c_les nx:sdb2/place nx:cuisine/place fi:c_plaque mm:28 po:plaque/brn po:linge/tab nx:cuisine/err fi:c_volumes ch:sdb jo:livraison qs:ins-piece'
      },
      {
        t: 'La maison complète',
        s: 'Tu prends un plan, tu livres une maison en service.',
        e: 'an:chantier lc:logement/etude tp:ins5 an:etel nx:garage/place pf:17 pf:21 bd:d15 cb:det fi:c_dehors nx:terrasse/err fi:c_final ta:build ch:cuisine ca:gar qs:ins-ter qs:ins-xp'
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
        e: 'an:sixetapes ec:lire tp:dep1 an:troiscauses bx:cc ec:quest dg:/1 bx:surcharge ap:multi mm:0 fi:f_congelo qs:dep-meth'
      },
      {
        t: 'Isoler',
        s: 'Tu coupes la panne en deux jusqu’à la tenir.',
        e: 'ec:temps so:cc_app tp:dep2 an:differentiel mm:22 ec:isole so:fuite_app bd:d10 fi:f_lavelinge ec:moitie an:prisemorte so:open_L an:lampemorte ec:lampe so:inter qs:dep-prot'
      },
      {
        t: 'Mesurer pour conclure',
        s: 'Chaque mesure élimine une moitié des causes.',
        e: 'ec:appareil ec:mesure tp:dep3 an:moitie bx:serrage mm:13 so:open_N mm:14 ec:repare so:vvnav fi:f_teleru so:tlbob an:ballon ec:chaud so:cehc dg:/2 dg:lum/3 qs:dep-circ'
      },
      {
        t: 'Les pannes sournoises',
        s: 'Neutre croisé, fuites qui s’additionnent, pluie : tu ne te laisses plus tromper.',
        e: 'an:fuite ap:isol tp:dep4 ec:fuite bx:neutre fi:f_pluie so:fuite_ext an:neutre ec:neutre so:ncross fi:f_cumul so:cumul so:id_hs an:contactmauvais so:borne ec:moteur fi:f_ronfle qs:dep-neu qs:dep-ter'
      },
      {
        t: 'Seul face au client',
        s: 'Plus personne ne te souffle. Tu trouves, tu répares, tu expliques.',
        e: 'so:npe/seul ca:inv tp:dep5 dg:/4 mm:23 fi:f_neutretri ca:pom bx:reparer ec:client jo:samedi so:alea/seul fi:f_onduleur qs:dep-xp ju:dep sq:'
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
        e: 'rn:detective/1 fi:c_tissu tp:ren1 lc:pieces/logement mm:12 an:contactmauvais fi:c_dominos qs:ren-1'
      },
      {
        t: 'Mettre en sécurité',
        s: 'Les six points, dans l’ordre du danger.',
        e: 'an:terre bx:sansdiff tp:ren2 rn:tri/1 an:deuxdiff fi:f_terre rn:detective/2 an:equipot xe:studio po:renove/ctl qs:ren-2'
      },
      {
        t: 'Passer les fils sans tout casser',
        s: 'Saignée, moulure, plinthe, combles : tu choisis le bon chemin.',
        e: 'rn:passage/1 fi:c_beton tp:ren3 ge:goul ap:mural fi:c_gaine ge:aig an:remplissage rn:passage/2 po:renove/impl+pass ge:irl qs:ren-3'
      },
      {
        t: 'Pièce par pièce, chez les gens',
        s: 'Tu rénoves une maison habitée, sans couper le congélateur.',
        e: 'jo:habite fi:c_volumes tp:ren4 nx:sdb2/err mm:28 fi:c_spots fi:c_module rn:tri/2 rf:t2/neutres fi:c_amiante ch:sdb xe:coloc rn:detective/3 qs:ren-4'
      },
      {
        t: 'La rénovation complète',
        s: 'Relevé, choix, chantier, preuves, papiers : tout tient debout.',
        e: 'ca:app xe:grandmere tp:ren5 xe:beaufrere rf:pavillon/tout fi:c_final jo:contre xe:chef qs:ren-5 ch:renove'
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
        e: 'an:tableau an:agcp tp:tab1 an:disjoncteur l3:disj an:differentiel l3:diff lc:tableau/lire+un+tableau ta:read qs:tab-1'
      },
      {
        t: 'Composer un tableau neuf',
        s: 'Circuits, calibres, différentiels, réserve : ton coffret passe le contrôle.',
        e: 'an:circuits an:courbes tp:tab2 an:typesdiff an:calibreid gn:id an:peigne ta:build bx:tableau ta:hunt ge:tab qs:tab-2'
      },
      {
        t: 'Préparer la refonte',
        s: 'Avant de toucher : relever, repérer, retrouver chaque neutre.',
        e: 'fi:c_muet rf:studio/releve tp:tab3 rf:studio/repere an:neutre rf:studio/neutres rf:studio/decide lc:tableau/renover rf:t2/releve rf:t2/repere qs:tab-3'
      },
      {
        t: 'Refaire le tableau',
        s: 'La journée où la maison est coupée : rien n’est laissé au hasard.',
        e: 'rf:t2/bascule fi:c_rangee tp:tab4 ap:dyna ge:remp an:parafoudre an:selectivite po:tableau/ctl rf:studio/tout rf:cuisine/tout fi:f_neutres qs:tab-4'
      },
      {
        t: 'Les tableaux difficiles',
        s: 'Triphasé, borne, solaire, bricolages empilés : on t’appelle pour ça.',
        e: 'an:equilibre ta:bal tp:tab5 fi:c_sansneutre l3:tri an:delestage rf:bricolo/tout rf:ferme/tout gn:prot rf:voiture/tout ca:app qs:tab-5 ch:tableau'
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
        e: 'an:mesurer ap:multi tp:mes1 mm:0 mm:1 an:continuite mm:3 mm:2 mm:6 qs:mes-1'
      },
      {
        t: 'Courants et ohms',
        s: 'Tu mesures un courant sans griller le fusible.',
        e: 'an:ampere ap:pince tp:mes2 mm:8 mm:4 mm:5 mm:7 ap:conti mm:10 ec:appareil qs:mes-2'
      },
      {
        t: 'Contrôler une installation',
        s: 'Isolement, terre, différentiel : les trois mesures qui engagent ta signature.',
        e: 'an:isolement ap:isol tp:mes3 ge:iso mm:22 ap:terre an:terre ap:diff an:essais po:bureau/ctl mm:12 mm:17 gn:mes qs:mes-3'
      },
      {
        t: 'Mettre en service',
        s: 'Du dernier serrage au procès-verbal, dans l’ordre.',
        e: 'ap:boucle ap:fuite tp:mes4 ap:therm lc:maintenance/fiche+d po:cuisine/ctl l3:msv jo:controle mm:14 mm:18 fi:c_final xe:neuf ge:recep qs:mes-4'
      },
      {
        t: 'Juger et prouver',
        s: 'Tu dis ce qui est sain, ce qui est à refaire, ce qui est dangereux.',
        e: 'xe:chef xe:cave tp:mes5 xe:gite mm:23 mm:19 mm:20 mm:21 ap:phases gn:prot ju:mes xe:alea'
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
        e: 'an:tension an:ohm tp:pla1 gn:ohm bd:d5 an:serpar an:puissance bd:d7 gn:pui bx:pile qs:pla-1'
      },
      {
        t: 'Lire un schéma',
        s: 'Du symbole au courant qui passe.',
        e: 'an:schemas4 an:nonc tp:pla2 an:reperes mm:4 su:0 su:1 cb:sav an:developpe su:3 bd:d1 su:5 qs:pla-2'
      },
      {
        t: 'Du plan aux gaines',
        s: 'Tu regardes un plan, et tu sais quoi tirer.',
        e: 'an:filsgaine pf:0 tp:pla3 pf:3 mm:14 pf:6 pf:8 bd:d6 pf:9 an:remplissage an:section an:chute gn:sec su:6 pf:13 qs:pla-3'
      },
      {
        t: 'Dimensionner',
        s: 'Section, calibre, chute de tension, abonnement : tes chiffres tiennent.',
        e: 'an:abonnement ca:pac tp:pla4 gn:dj bd:d9 gn:bil bx:longueur bx:calibre pf:16 pf:18 su:9 ca:gar an:lumens gn:lux'
      },
      {
        t: 'Bureau d’études',
        s: 'Longues lignes, défauts, triphasé, éclairage : tu démontres.',
        e: 'gn:sec2 an:defauttt tp:pla5 gn:prot l3:tri su:12 pf:19 pf:20 ca:bur gn:tri lc:logement/etude qs:pla-4'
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
        e: 'l3:ce an:journuit tp:con1 su:9 mm:7 cb:ce fi:c_ballon an:ballon qs:con-1'
      },
      {
        t: 'Chauffer',
        s: 'Radiateurs, fil pilote, puissance : au bon endroit, au bon moment.',
        e: 'an:filpilote bx:filpilote tp:con2 pf:16 fi:f_pilote mm:20 an:delestage po:chauffage/tab fi:f_convecteur an:pac dg:chauf/2'
      },
      {
        t: 'Volets, VMC, minuteries',
        s: 'Les moteurs de la maison et leurs commandes.',
        e: 'an:volet su:8 tp:con3 cb:volet l3:tl pf:15 ch:volets bx:vmc su:7 cb:vmc cb:tl3 fi:c_vmc an:minuterie cb:minu an:detecteur cb:det qs:con-2'
      },
      {
        t: 'Dépanner le confort',
        s: 'Plus d’eau chaude, volet bloqué, maison humide : tu remontes à la cause.',
        e: 'so:cethermo so:ceres tp:con4 so:cefuite fi:f_contacteur fi:f_enplein fi:f_volet fi:f_vmc fi:c_volets2 mm:7 jo:hiver qs:con-4 ch:ballon'
      },
      {
        t: 'Le bâtiment piloté',
        s: 'KNX, DALI, GTB : un fil qui parle à tout le monde.',
        e: 'an:gtb an:knx tp:con5 an:dali an:lumierejour gn:bus cb:gtbz dg:gtb/3 lc:gtb/un+scenario ch:chauffage qs:con-3'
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
        e: 'an:paires lc:comm/courants tp:vdi1 an:etoile mm:9 bx:sonnette fi:f_sonnette l3:tra qs:vdi-1'
      },
      {
        t: 'Câbler une prise',
        s: 'Huit fils dans l’ordre, un testeur au vert.',
        e: 'an:rj45 rj: tp:vdi2 ge:rj ap:rj fi:c_reseau lc:comm/cabler'
      },
      {
        t: 'Tout le logement',
        s: 'Coffret, étoile, prises : le réseau d’une maison entière.',
        e: 'an:cheminfibre lc:comm/reseau tp:vdi3 an:fibre ch:reseau lc:comm/television jo:bureau nx:sejour/place'
      },
      {
        t: 'Trouver le défaut',
        s: 'Lien lent, prise morte, portier muet : tu cherches avec méthode.',
        e: 'lc:comm/trouver fi:f_rj45 tp:vdi4 dg:com/2 mm:25 bx:spots mm:9 fi:f_orage dg:com/0'
      },
      {
        t: 'Bus et bâtiment connecté',
        s: 'Du réseau informatique au bus de terrain.',
        e: 'an:gtb an:knx tp:vdi5 an:dali lc:gtb/cabler gn:bus dg:gtb/2 cb:gtbz qs:vdi-3 qs:vdi-2 ch:boutique'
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
        e: 'an:champ l3:mot tp:mot1 an:triphase mm:11 an:plaque an:etoiletri cb:etoile3 cb:triangle3 qs:mot-1'
      },
      {
        t: 'Le contacteur',
        s: 'Marche, arrêt, auto-maintien : la commande la plus utile du métier.',
        e: 'an:contacteur l3:cont tp:mot2 su:10 cb:deuxpostes cb:auto bd:d14 an:thermique cb:sig mm:15'
      },
      {
        t: 'Le départ moteur',
        s: 'Tu choisis, tu câbles, tu mets en route.',
        e: 'gn:mot ta:mot tp:mot3 cb:dd3p cb:inv3 cb:dd3c ge:moteur ap:phases fi:c_moteur an:inversion su:11 cb:inv bd:d13 ch:moteur qs:mot-2'
      },
      {
        t: 'Dépanner une machine',
        s: 'Commande ou puissance ? Tu réponds en deux mesures.',
        e: 'ec:moteur mm:11 tp:mot4 fi:f_maintien fi:f_thermique fi:f_bobine mm:16 dg:cmd/3 fi:f_envers jo:usine dg:mot/3 cs:3 ca:pom'
      },
      {
        t: 'Automatismes',
        s: 'Capteurs, grafcet, variateur, régimes de neutre.',
        e: 'an:capteur lc:industriel/brancher tp:mot5 an:grafcet l3:tri an:automate an:demarrage su:12 bx:etoile an:variateur an:urgence an:regimes gn:mot2 qs:mot-3 ch:portail qs:mot-4'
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
        e: 'an:cellule an:seriepv tp:nrj1 lc:pv/grandeurs mm:24 an:ombre an:onduleur l3:chaine qs:nrj-1'
      },
      {
        t: 'Recharger',
        s: 'Modes, connecteurs, temps de charge.',
        e: 'an:modesve an:borne tp:nrj2 an:tempsve nx:garage/err cb:prenf lc:irve/circuit gn:ve qs:nrj-2'
      },
      {
        t: 'Poser une borne',
        s: 'Un circuit pour elle seule, le bon différentiel, le bon réglage.',
        e: 'fi:c_borne cb:irve tp:nrj3 lc:irve/etude an:typesdiff po:borne/brn cs:9 po:borne/visite+devis ch:borne'
      },
      {
        t: 'Raccorder du solaire',
        s: 'Côté continu, côté alternatif, et la coupure qui sauve.',
        e: 'lc:pv/installation+cote+continu gn:pv tp:nrj4 cb:pvinj mm:24 bx:pv an:arretpv mm:21 an:autoconso lc:pv/ordre fi:f_mc4 ch:solaire'
      },
      {
        t: 'Dépanner et optimiser',
        s: 'Borne qui refuse, onduleur qui s’arrête, abonnement trop juste.',
        e: 'fi:f_ve_terre fi:f_ve_19h tp:nrj5 dg:irve/3 fi:f_onduleur dg:pv/3 xe:voiture an:delestage jo:borne rf:voiture/tout qs:nrj-3'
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
        e: 'ec:quest dg:/1 tp:cli1 lc:maintenance/bien mm:8 po:prise/visite ap:pince qs:cli-1'
      },
      {
        t: 'Préparer',
        s: 'Rien d’oublié au dépôt, rien d’improvisé chez les gens.',
        e: 'po:lampe/etude po:lampe/camion tp:cli2 gn:metre rf:studio/releve po:cuisine/etude po:sdb/camion an:tri lc:energie/dechets'
      },
      {
        t: 'Chiffrer',
        s: 'Un devis juste : ni trop bas, ni trop haut, ni illégal.',
        e: 'an:pourcent gn:pct tp:cli3 po:vv/visite+devis lc:maths/mini-devis dv: po:plaque/visite+devis qs:cli-2'
      },
      {
        t: 'Livrer',
        s: 'Mise en service, explications, papiers : le client te rappellera.',
        e: 'ec:client ge:recep tp:cli4 lc:maintenance/fiche+d l3:msv jo:troisdevis po:immeuble/visite+devis ju:cli xe:bebe'
      },
      {
        t: 'Voir plus grand',
        s: 'Imprévus, impayés, salariés : tu tiens la barre.',
        e: 'qs:cli-3 po:renove/visite+devis tp:cli5 xe:chef jo:contre po:solaire/visite+devis ju:moi ch:boutique'
      }
    ]
  }
};
const PA_IDS = Object.keys(PAR);
// les étapes en liste, avec le passage de niveau à la fin
for (const p of PA_IDS)
  PAR[p].niv.forEach((N, i) => (N.e = [...N.e.split(' '), `ex:${p}/${i}`, ...(i === 4 ? [`gf:${p}`] : [])]));
