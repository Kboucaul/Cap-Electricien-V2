/**
 * Diagnostic express : appels PV, IRVE et GTB
 *
 * Diagnostic express : appels photovoltaïque, IRVE et GTB.
 */

Object.assign(DFAM, { irve: 'recharge de voiture', pv: 'photovoltaïque', gtb: 'GTB et domotique' });
const DCASES2 = [
  // ---- IRVE ----
  {
    fam: 'irve',
    diag: 'Défaut de terre : la borne contrôle la terre et refuse de charger',
    why: 'Beaucoup de bornes vérifient la présence et la qualité de la terre avant de fermer leur contacteur. PE coupé ou prise de terre trop résistante : la charge ne démarre jamais.',
    fix: "Contrôler la continuité du PE jusqu'à la borne et mesurer la prise de terre (ohmmètre de terre). Refaire la liaison ou améliorer la prise de terre.",
    calls: [
      'Bonjour, ma borne toute neuve refuse de charger la voiture !',
      'Allô, la wallbox clignote en rouge dès que je branche la voiture.',
      'Bonjour, ma borne affiche une erreur et rien ne charge.'
    ],
    a: {
      quoi: "Rien n'a sauté dans le tableau.",
      quand: "Dès qu'on branche la voiture, elle se met en défaut.",
      linky: 'Le compteur est normal.',
      travaux: 'La borne a été posée la semaine dernière dans le garage, dans une maison ancienne.',
      age: "La maison date de 1955, je ne suis pas sûr qu'il y ait une vraie terre partout.",
      picote: "Non, personne n'a rien senti."
    }
  },
  {
    fam: 'irve',
    diag: 'Recharge sur une prise ordinaire usée : échauffement, le câble de recharge coupe par sécurité',
    why: "Une prise domestique classique n'est pas faite pour 10 à 16 A pendant des heures : les contacts chauffent. Le boîtier du câble mode 2 surveille la température et coupe la charge.",
    fix: 'Remplacer par une prise renforcée sur circuit dédié 2,5 mm² / 20 A (ou une wallbox). Ne jamais utiliser de rallonge.',
    calls: [
      "Bonjour, la recharge de ma voiture s'arrête toute seule au bout d'une heure !",
      'Allô, la prise du garage est brûlante quand la voiture charge.',
      'Bonjour, mon câble de recharge affiche un voyant de surchauffe.'
    ],
    a: {
      odeur: 'La prise sent le chaud, le plastique a jauni.',
      quand: "Au bout d'une heure ou deux de charge.",
      appareil: 'Juste la voiture, sur la prise du garage, avec une rallonge.',
      quoi: "Rien n'a sauté.",
      travaux: "Rien de nouveau, c'est la vieille prise du garage."
    }
  },
  {
    fam: 'irve',
    diag: 'Dépassement de la puissance souscrite pendant la charge (il faut délester ou piloter la recharge)',
    why: "La borne ajoute 7,4 kW à la consommation du soir : avec le four et les radiateurs, l'abonnement est dépassé et le disjoncteur général coupe.",
    fix: 'Programmer la charge en heures creuses, installer un délestage ou un gestionnaire de puissance, ou augmenter la puissance souscrite.',
    calls: [
      "Bonjour, depuis que j'ai la borne, toute la maison coupe le soir !",
      "Allô, à 19 h tout s'éteint chez moi quand ma femme rentre avec la voiture.",
      'Bonjour, le disjoncteur général saute quand la voiture charge.'
    ],
    a: {
      quoi: 'Le gros disjoncteur général du compteur.',
      zone: 'Toute la maison.',
      heure: "Le soir, quand on branche la voiture et qu'on fait à manger.",
      linky: 'Il y a écrit « dépassement de puissance ».',
      appareil: 'La voiture, le four, les radiateurs…',
      reset: 'Il se remonte, puis ça recommence.'
    }
  },
  {
    fam: 'irve',
    diag: 'La borne ou le câble limitent le courant à 16 A (réglage ou câble de recharge 16 A)',
    why: 'La borne annonce au véhicule le courant permis (signal PWM) ; elle peut être réglée trop bas. Le câble lui-même indique sa capacité (résistance PP) : un câble 16 A bride la charge à 3,7 kW.',
    fix: 'Vérifier le réglage du courant maximal de la borne (cohérent avec le disjoncteur 32 A) et la capacité du câble utilisé.',
    calls: [
      "Bonjour, ma borne de 7,4 kW ne charge qu'à 3,7 kW !",
      'Allô, la voiture met deux fois plus de temps que prévu à charger.',
      "Bonjour, l'appli de la voiture affiche 16 A au lieu de 32 A."
    ],
    a: {
      quoi: 'Rien ne saute, ça charge, mais doucement.',
      travaux: "J'ai racheté un câble de recharge d'occasion pour le garage.",
      appareil: 'Juste la voiture.',
      linky: 'Rien de spécial sur le compteur.',
      heure: "À n'importe quelle heure, c'est toujours pareil."
    }
  },
  {
    fam: 'irve',
    diag: "Défaut d'isolement dans la voiture ou son câble : le différentiel de la borne déclenche",
    why: 'Le déclenchement survient uniquement quand la voiture charge, et sur ce véhicule-là : la fuite vient du câble ou du chargeur embarqué.',
    fix: 'Tester avec un autre véhicule ou un testeur de borne : si tout va bien, faire contrôler le câble et le véhicule par le garage.',
    calls: [
      'Bonjour, le différentiel de ma borne saute quand je charge MA voiture !',
      'Allô, ça disjoncte avec ma voiture mais pas avec celle de mon voisin.',
      'Bonjour, la borne coupe au bout de quelques secondes de charge.'
    ],
    a: {
      quoi: 'Le différentiel de la borne, dans le tableau.',
      quand: 'Quelques secondes après le début de la charge.',
      debranch: 'Avec la voiture du voisin, aucun souci !',
      meteo: "C'est pire quand la voiture rentre mouillée.",
      travaux: "On m'a réparé le câble de recharge, il était abîmé."
    }
  },
  // ---- PHOTOVOLTAÏQUE ----
  {
    fam: 'pv',
    diag: "Disjoncteur du circuit de production (côté AC) déclenché : l'onduleur ne voit plus le réseau",
    why: "Sans réseau à ses bornes, l'onduleur s'arrête par sécurité (anti-îlotage) et affiche « réseau absent », même en plein soleil.",
    fix: "Réarmer le disjoncteur PV dans le coffret AC ; s'il redéclenche, chercher le défaut (isolement, onduleur).",
    calls: [
      'Bonjour, mes panneaux ne produisent plus rien depuis hier !',
      "Allô, l'onduleur affiche « réseau absent » alors que j'ai du courant.",
      "Bonjour, l'appli de mes panneaux dit zéro production en plein soleil."
    ],
    a: {
      quoi: "Ah… il y a un petit disjoncteur baissé dans le coffret à côté de l'onduleur.",
      zone: "La maison marche normalement, c'est juste la production.",
      meteo: 'Il y a eu un orage avant-hier.',
      linky: "Le compteur ne montre plus d'injection.",
      bruit: "L'onduleur est silencieux, d'habitude il ronronne un peu."
    }
  },
  {
    fam: 'pv',
    diag: "Ombrage d'une partie des modules (arbre, cheminée, antenne)",
    why: "Une seule zone à l'ombre freine toute la chaîne d'un onduleur central : la production chute fortement à certaines heures.",
    fix: "Élaguer ou déplacer l'obstacle ; sinon, ajouter des optimiseurs ou passer en micro-onduleurs.",
    calls: [
      'Bonjour, ma production a beaucoup baissé cette année !',
      "Allô, l'après-midi mes panneaux ne produisent presque plus.",
      'Bonjour, je produis moitié moins que mon voisin, même installation.'
    ],
    a: {
      quand: "Surtout en fin d'après-midi, le matin ça va.",
      travaux: 'Le voisin a laissé pousser un grand arbre, et on a installé une antenne sur le toit.',
      meteo: 'Même par grand soleil.',
      quoi: "Rien n'a sauté, l'onduleur ne signale aucune erreur."
    }
  },
  {
    fam: 'pv',
    diag: "Défaut d'isolement côté continu (connecteur MC4 abîmé ou câble pincé)",
    why: "L'onduleur mesure l'isolement du champ avant de démarrer. Avec l'humidité du matin, un câble pincé ou un connecteur mal serti fait chuter l'isolement : l'onduleur refuse de démarrer.",
    fix: "Mesurer l'isolement de chaque chaîne au mégohmmètre (sectionneur DC ouvert, méthode adaptée au PV), inspecter les connecteurs et les passages de câbles.",
    calls: [
      "Bonjour, mon onduleur affiche un défaut d'isolement le matin !",
      'Allô, les panneaux démarrent seulement en fin de matinée.',
      "Bonjour, l'onduleur indique « Riso » et ne produit pas."
    ],
    a: {
      meteo: "Oui, quand il y a de la rosée ou qu'il a plu la nuit.",
      quand: 'Le matin, puis ça repart vers midi quand ça sèche.',
      travaux: 'Un couvreur est intervenu sur le toit le mois dernier.',
      quoi: "Rien n'a sauté, c'est l'onduleur qui affiche le défaut."
    }
  },
  {
    fam: 'pv',
    diag: 'Une chaîne coupée : sectionneur DC resté ouvert ou connecteur débranché',
    why: "Sur un onduleur à deux entrées, une entrée à 0 V et 0 A pendant que l'autre produit : la chaîne n'arrive pas jusqu'à l'onduleur.",
    fix: "Vérifier l'interrupteur-sectionneur DC de la chaîne et la continuité de la chaîne (mesure de Voc), reconnecter le connecteur, contrôler les fusibles de chaîne s'il y en a.",
    calls: [
      "Bonjour, l'appli montre une entrée de l'onduleur à zéro !",
      'Allô, je produis moitié moins depuis le passage du technicien.',
      'Bonjour, un des deux côtés de mon toit ne produit plus.'
    ],
    a: {
      travaux: "Le technicien est passé pour l'entretien et a coupé des choses dans le coffret.",
      quoi: "Rien n'a sauté dans le tableau.",
      meteo: 'Même par beau temps.',
      quand: "Depuis l'entretien, toute la journée."
    }
  },
  {
    fam: 'pv',
    diag: "Tension réseau trop haute : l'onduleur se découple au-delà de 253 V",
    why: "En plein soleil, l'injection fait monter la tension au point de raccordement (câble long ou trop fin, réseau peu chargé). Au-delà de 253 V, l'onduleur se coupe pour protéger le réseau.",
    fix: "Mesurer la tension au compteur aux heures de production, contrôler la section et la longueur du câble jusqu'au tableau ; si le réseau est en cause, faire une réclamation à Enedis.",
    calls: [
      'Bonjour, mon onduleur se coupe tous les midis en été !',
      "Allô, aux heures de plein soleil, la production s'arrête puis reprend.",
      "Bonjour, l'onduleur affiche « surtension réseau »."
    ],
    a: {
      heure: 'Entre midi et 15 h, quand il fait très beau.',
      meteo: 'Seulement par grand soleil.',
      lumiere: 'Les ampoules paraissent un peu plus fortes vers midi.',
      quoi: "Rien ne saute, l'onduleur s'arrête puis redémarre."
    }
  },
  // ---- GTB ----
  {
    fam: 'gtb',
    diag: 'Détecteur de présence mal réglé (temporisation trop courte ou sensibilité trop faible)',
    why: 'Les gens assis bougent peu : si la temporisation est courte ou la sensibilité faible, le détecteur croit la pièce vide et éteint.',
    fix: "Augmenter la temporisation, régler la sensibilité, vérifier l'emplacement et la zone de détection (détecteur adapté aux bureaux).",
    calls: [
      "Bonjour, dans nos bureaux la lumière s'éteint pendant qu'on travaille !",
      'Allô, il faut agiter les bras toutes les cinq minutes pour avoir de la lumière.',
      "Bonjour, la salle de réunion s'éteint en pleine réunion."
    ],
    a: {
      quand: 'Quand on est assis à nos postes sans bouger.',
      travaux: 'La GTB a été « optimisée » pour faire des économies le mois dernier.',
      lumiere: "Ça s'éteint d'un coup, puis ça se rallume si on bouge.",
      quoi: "Rien n'a sauté."
    }
  },
  {
    fam: 'gtb',
    diag: "Le nouveau module KNX n'a pas été programmé (adresses à charger avec ETS)",
    why: "Un appareil KNX neuf ne connaît ni son adresse physique ni ses adresses de groupe : sans programmation, il n'obéit à personne.",
    fix: "Charger l'adresse physique puis l'application (adresses de groupe et paramètres) avec ETS, à partir du projet existant.",
    calls: [
      "Bonjour, depuis qu'on a changé un module dans le tableau, un bouton ne marche plus !",
      "Allô, la lumière du hall ne répond plus au bouton depuis le remplacement d'un actionneur.",
      "Bonjour, l'électricien a remplacé un module domotique et rien ne fonctionne dessus."
    ],
    a: {
      travaux: "Un module était grillé, on l'a remplacé par le même modèle tout neuf.",
      quoi: "Rien n'a sauté.",
      zone: 'Seulement les éclairages branchés sur ce nouveau module.',
      bruit: "Le bouton fait sa LED comme d'habitude, mais rien ne se passe."
    }
  },
  {
    fam: 'gtb',
    diag: 'Alimentation du bus KNX en défaut (ou court-circuit sur le bus)',
    why: "Toute une ligne qui ne répond plus en même temps : c'est le bus qui n'est plus alimenté (alimentation KNX hors service, disjoncteur coupé ou court-circuit sur la paire rouge/noire).",
    fix: "Mesurer la tension du bus (≈ 30 V DC). Absente : vérifier l'alimentation KNX et son disjoncteur ; présente mais basse : chercher un court-circuit en isolant les tronçons.",
    calls: [
      "Bonjour, plus aucun bouton ne marche dans tout l'étage !",
      'Allô, toute la domotique du rez-de-chaussée est morte.',
      'Bonjour, aucun interrupteur ne répond, mais on a du courant.'
    ],
    a: {
      quoi: 'Je ne vois rien de baissé, mais il y a un module avec une LED rouge allumée.',
      zone: "Tous les boutons du rez-de-chaussée, l'étage marche.",
      travaux: 'On a fixé des tableaux dans le couloir hier.',
      lumiere: 'Les lumières restent comme elles étaient, on ne peut plus les commander.'
    }
  },
  {
    fam: 'gtb',
    diag: 'Bus Modbus mal terminé ou mal câblé (résistance de fin de ligne, blindage, polarité A/B)',
    why: "Des valeurs aléatoires ou des pertes de communication intermittentes sur un bus RS-485 viennent souvent d'une terminaison absente, d'un câblage en étoile ou d'une polarité inversée.",
    fix: 'Vérifier la topologie en bus, la présence des deux résistances de 120 Ω, la polarité A/B et la continuité du blindage ; harmoniser vitesse et parité.',
    calls: [
      'Bonjour, la supervision affiche des valeurs de compteurs complètement fausses !',
      "Allô, nos compteurs d'énergie disparaissent de la supervision de temps en temps.",
      "Bonjour, depuis l'ajout de compteurs, plus rien ne remonte correctement."
    ],
    a: {
      travaux: 'On a ajouté trois compteurs en tirant un câble depuis le milieu du bus.',
      quand: 'Par moments, sans logique.',
      quoi: "Rien n'a sauté.",
      zone: 'Surtout les derniers compteurs ajoutés.'
    }
  },
  {
    fam: 'gtb',
    diag: "Fonction de sécurité vent normale (seuil de l'anémomètre réglé trop bas)",
    why: "Les stores remontent automatiquement quand l'anémomètre mesure un vent fort : c'est une sécurité. Un seuil réglé trop bas les fait remonter à la moindre brise.",
    fix: "Vérifier le seuil de vent dans la GTB et l'emplacement de l'anémomètre ; ne jamais supprimer la sécurité.",
    calls: [
      'Bonjour, nos stores remontent tout seuls toute la journée !',
      'Allô, impossible de garder les stores baissés, ils remontent sans arrêt.',
      "Bonjour, les stores de la façade sud font n'importe quoi."
    ],
    a: {
      meteo: 'Il y a un peu de vent, rien de spécial pourtant.',
      quand: "Dès qu'il y a un petit coup de vent.",
      travaux: "Le paramétrage a été modifié lors de la dernière visite d'entretien.",
      quoi: "Rien n'a sauté."
    }
  },
  {
    fam: 'gtb',
    diag: "Le nouveau driver DALI n'est pas adressé ni affecté à son groupe",
    why: "Un luminaire DALI remplacé arrive sans adresse : il ne fait partie d'aucun groupe ni d'aucune scène et ne réagit pas avec les autres.",
    fix: "Adresser le nouveau driver et l'affecter aux groupes et scènes (logiciel ou contrôleur DALI).",
    calls: [
      "Bonjour, un luminaire ne s'éteint plus avec les autres dans l'open space !",
      "Allô, depuis le remplacement d'une dalle LED, elle reste à fond quand les autres baissent.",
      'Bonjour, une lampe ne suit pas les scènes de la salle de réunion.'
    ],
    a: {
      travaux: 'On a changé une dalle LED en panne la semaine dernière.',
      lumiere: 'Elle reste allumée à fond pendant que les autres varient.',
      zone: 'Un seul luminaire.',
      quoi: "Rien n'a sauté."
    }
  }
];
DCASES.push(...DCASES2);
DCASES2.forEach(c => {
  const ci = DCASES.indexOf(c);
  c.calls.forEach((call, k) => DSC.push({ ci, k, call }));
});
