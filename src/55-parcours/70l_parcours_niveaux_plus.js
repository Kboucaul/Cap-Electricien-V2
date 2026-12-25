/**
 * Parcours : plus de cas dans les cinq premiers niveaux, et trois niveaux au-dessus d'Expert.
 *
 * PAR_PLUS[parcours] = { a: [ce qui s'ajoute à chacun des cinq niveaux], n: [les trois nouveaux niveaux { t, s, e }] }.
 * ce:… cas d'école (70k), sf:parcours/niveau : dix questions difficiles, sans filet.
 */
PA_NV.push('Référent', 'Maître', 'Légende');
const PAR_PLUS = {
  secu: {
    a: [
      'ce:secu/1 fi:f_picote',
      'ce:secu/2 fi:f_bleucoupe',
      'ce:secu/3 an:domaines',
      'ce:secu/4 an:prevention',
      'ce:secu/5 bd:d11'
    ],
    n: [
      {
        t: 'Les énergies cachées',
        s: 'Condensateur, batterie, deuxième cadenas : tu les vois avant d’approcher.',
        e: 'ce:secu/6 so:pique/seul ce:secu/7 dg:diff/3 ce:secu/8 fi:c_piscine sf:secu/6'
      },
      {
        t: 'Quand la protection ne suffit pas',
        s: 'Entre phase et neutre, près d’une ligne, dans une machine : tu sais où elle s’arrête.',
        e: 'ce:secu/9 an:classes ce:secu/10 jo:usine ce:secu/11 so:npe/seul xe:gite sf:secu/7'
      },
      {
        t: 'Protéger les autres',
        s: 'Tu analyses un accident, tu formes, tu organises un chantier à plusieurs.',
        e: 'ce:secu/12 jo:controle ce:secu/13 xe:cave ce:secu/14 jo:bascule sq: sf:secu/8'
      }
    ]
  },
  ins: {
    a: [
      'ce:ins/1 fi:c_lampe an:connexion',
      'ce:ins/2 fi:c_vv an:permut cb:perm',
      'ce:ins/3 bd:d2 bd:d3 an:combienlux',
      'ce:ins/4 fi:c_lustre',
      'ce:ins/5 fi:c_tranchee an:enterre'
    ],
    n: [
      {
        t: 'Les pièges du neuf',
        s: 'Volets, différentiels, gaines pleines : tu refuses ce qui marcherait six mois.',
        e: 'ce:ins/6 bd:d4 ce:ins/7 gn:id ce:ins/8 fi:c_porte pf:16 sf:ins/6'
      },
      {
        t: 'Loin du tableau',
        s: 'Studio, portail, grande cuisine : sections, chutes et courts-circuits trop faibles.',
        e: 'ce:ins/9 gn:sec2 tp:pla5 ce:ins/10 ch:terrasse ce:ins/11 fi:c_piscine sf:ins/7'
      },
      {
        t: 'Répondre de tout',
        s: 'Tu trouves la faute dans un plan, tu reprends le travail d’un autre, tu équilibres un immeuble.',
        e: 'ce:ins/12 xe:neuf ce:ins/13 ta:hunt ce:ins/14 ch:immeuble xe:alea sf:ins/8'
      }
    ]
  },
  dep: {
    a: [
      'ce:dep/1 fi:f_surcharge fi:f_inter fi:f_ampoule',
      'ce:dep/2 fi:f_deuxprises so:cc_cable fi:f_chevet',
      'ce:dep/3 fi:f_faux230 so:tlbp fi:f_poussoir fi:f_domino',
      'ce:dep/4 fi:f_cadre so:disj_faible fi:f_trente2 so:id_amont',
      'ce:dep/5 fi:f_troisphases so:tlcont/seul fi:f_chaudiere'
    ],
    n: [
      {
        t: 'Les pannes à deux étages',
        s: 'Neutres mélangés, LED qui veillent, disjoncteur trop chaud : le premier coupable n’est pas le bon.',
        e: 'ce:dep/6 dg:diff/4 so:ncross/seul ce:dep/7 fi:f_luit so:borne/seul ce:dep/8 dg:disj/4 sf:dep/6'
      },
      {
        t: 'Les pannes qui dépendent du temps',
        s: 'Fuites qui s’ajoutent, neutre rompu, hiver humide : tu vas chercher la panne quand elle se montre.',
        e: 'ce:dep/9 so:cumul/seul fi:f_2230 ce:dep/10 dg:cut/4 so:fuite_ext/seul ce:dep/11 fi:f_rongeurs dg:lum/4 sf:dep/7'
      },
      {
        t: 'Celles que les autres ont laissées',
        s: 'Trois électriciens sont passés avant toi. Tu repars avec la cause, et la preuve.',
        e: 'ce:dep/12 so:open_N/seul dg:mot/4 ce:dep/13 so:id_hs/seul ce:dep/14 xe:alea so:cefuite/seul sf:dep/8'
      }
    ]
  },
  ren: {
    a: [
      'ce:ren/1 an:h07v',
      'ce:ren/2 fi:f_multiprise',
      'ce:ren/3 fi:f_fume',
      'ce:ren/4 fi:c_lustre',
      'ce:ren/5 fi:f_rongeurs'
    ],
    n: [
      {
        t: 'Ce que le neuf révèle',
        s: 'Tu poses un différentiel et la maison avoue ses secrets. Tu sais les annoncer.',
        e: 'ce:ren/6 so:fuite_app/seul ce:ren/7 tp:tab3 ce:ren/8 xe:cave so:cumul/seul sf:ren/6'
      },
      {
        t: 'Les bâtiments compliqués',
        s: 'Pas de terre, pas de plan, des plafonds isolés : tu trouves une solution honnête.',
        e: 'ce:ren/9 xe:gite ce:ren/10 fi:c_piquet ce:ren/11 rf:bricolo/repere fi:c_feu sf:ren/7'
      },
      {
        t: 'Juger, garder, livrer',
        s: 'Tu dis ce qui mérite de rester, tu trouves le défaut que personne n’explique, tu passes la réception.',
        e: 'ce:ren/12 rf:ferme/tout ce:ren/13 jo:livraison ce:ren/14 xe:alea sf:ren/8'
      }
    ]
  },
  tab: {
    a: [
      'ce:tab/1 an:fusible',
      'ce:tab/2 fi:f_djfaible',
      'ce:tab/3 fi:f_idhs',
      'ce:tab/4 fi:f_orage',
      'ce:tab/5 fi:f_troisphases'
    ],
    n: [
      {
        t: 'Lire entre les modules',
        s: 'Un différentiel qui brunit, un pont trop fin, neuf circuits au lieu de huit : ça te saute aux yeux.',
        e: 'ce:tab/6 ap:therm ce:tab/7 ge:embout ce:tab/8 tp:mes4 so:id_hs/seul sf:tab/6'
      },
      {
        t: 'Coordonner les protections',
        s: 'Sélectivité, pouvoir de coupure, échauffement : tu raisonnes sur tout l’étage.',
        e: 'ce:tab/9 tp:pla5 ce:tab/10 gn:sec2 ce:tab/11 dg:disj/4 rf:pavillon/tout sf:tab/7'
      },
      {
        t: 'Refaire sans arrêter',
        s: 'Un cabinet médical, un commerce, un client qui rappelle : tu prépares, tu prouves.',
        e: 'ce:tab/12 jo:bascule ce:tab/13 gn:bil ce:tab/14 xe:alea dg:diff/4 sf:tab/8'
      }
    ]
  },
  mes: {
    a: [
      'ce:mes/1 bx:pile',
      'ce:mes/2 fi:f_faux230',
      'ce:mes/3 fi:f_terre',
      'ce:mes/4 fi:f_idhs',
      'ce:mes/5 tp:ren2'
    ],
    n: [
      {
        t: 'Les appareils qui se trompent',
        s: 'Reflets, fantômes, différentiels fatigués : tu sais quand ne pas croire l’écran.',
        e: 'ce:mes/6 ap:mural ce:mes/7 tp:secu2 ce:mes/8 mm:27 dg:cut/3 sf:mes/6'
      },
      {
        t: 'Mesurer ce qui ne se laisse pas faire',
        s: 'Terre, courants déformés, consommation cachée : tu choisis la méthode avant l’appareil.',
        e: 'ce:mes/9 ap:lux ce:mes/10 tp:cli1 ce:mes/11 mm:24 xe:grandmere sf:mes/7'
      },
      {
        t: 'Mesurer pour convaincre',
        s: 'Un rapport contesté, une assurance, un ascenseur : tes chiffres tiennent debout.',
        e: 'ce:mes/12 xe:beaufrere ce:mes/13 so:borne/seul ce:mes/14 jo:contre xe:coloc sf:mes/8'
      }
    ]
  },
  pla: {
    a: [
      'ce:pla/1 an:noeud',
      'ce:pla/2 an:contacteur',
      'ce:pla/3 pf:1 pf:5',
      'ce:pla/4 an:effets gn:nrj',
      'ce:pla/5 gn:metre an:pqs'
    ],
    n: [
      {
        t: 'Les calculs avec un piège',
        s: 'Appels de courant, deux alimentations, moteur au bout du champ : tu vois la donnée qui manque.',
        e: 'ce:pla/6 tp:cli2 ce:pla/7 su:10 ce:pla/8 gn:mot2 pf:21 sf:pla/6'
      },
      {
        t: 'Choisir et justifier',
        s: 'Courbes, éclairage, transformateur : tu sais dire pourquoi, pas seulement combien.',
        e: 'ce:pla/9 tp:mot4 ce:pla/10 an:cosphi ce:pla/11 su:11 ca:pom sf:pla/7'
      },
      {
        t: 'Relire les autres',
        s: 'Tu trouves l’erreur dans une note de calcul, et tu montres ce que coûte un câble trop fin.',
        e: 'ce:pla/12 tp:tab5 ce:pla/13 tp:ren2 ce:pla/14 ca:app gn:prot sf:pla/8'
      }
    ]
  },
  con: {
    a: [
      'ce:con/1 fi:f_secu fi:f_resistance',
      'ce:con/2 fi:f_plaqueneuve',
      'ce:con/3 fi:f_detecteur an:joule',
      'ce:con/4 fi:f_condo dg:ce/2',
      'ce:con/5 an:rendement'
    ],
    n: [
      {
        t: 'Quand les appareils se battent',
        s: 'Deux régulations, une sécurité qui recoupe, un détecteur trop sensible : tu cherches qui commande qui.',
        e: 'ce:con/6 dg:chauf/3 ce:con/7 so:cethermo/seul ce:con/8 fi:c_ilot dg:ce/3 sf:con/6'
      },
      {
        t: 'Le confort qui résiste',
        s: 'Dalle lente, voyants qui collent un relais, radiateur à moitié : tu comprends l’appareil de l’intérieur.',
        e: 'ce:con/9 bd:d4 ce:con/10 so:tlcont/seul ce:con/11 dg:chauf/4 tp:nrj5 sf:con/7'
      },
      {
        t: 'Un bâtiment entier',
        s: 'Hôtel, école, choix d’un chauffe-eau : tu chiffres, tu expliques, tu laisses décider.',
        e: 'ce:con/12 dg:gtb/4 ce:con/13 ca:bur ce:con/14 so:ceres/seul gn:bil sf:con/8'
      }
    ]
  },
  vdi: {
    a: [
      'ce:vdi/1 fi:c_reseau',
      'ce:vdi/2 mm:9',
      'ce:vdi/3 dg:com/1',
      'ce:vdi/4 an:parafoudre',
      'ce:vdi/5 an:lumierejour'
    ],
    n: [
      {
        t: 'Les limites du câble',
        s: 'Longueur, puissance, paires séparées : tu sais ce qu’un testeur ne dit pas.',
        e: 'ce:vdi/6 dg:com/3 ce:vdi/7 tp:pla3 ce:vdi/8 gn:sec sf:vdi/6'
      },
      {
        t: 'Les pannes d’information',
        s: 'Alarme ponctuelle, adresses en double, trop de lumière : le signal est là, et pourtant.',
        e: 'ce:vdi/9 dg:gtb/3 ce:vdi/10 cb:gtbz ce:vdi/11 dg:div/3 sf:vdi/7'
      },
      {
        t: 'Concevoir le réseau',
        s: 'Vingt postes, une clinique, un parking à 260 m : tu dessines avant de tirer.',
        e: 'ce:vdi/12 dg:com/4 ce:vdi/13 fi:c_feu ce:vdi/14 dg:gtb/4 ch:immeuble sf:vdi/8'
      }
    ]
  },
  mot: {
    a: [
      'ce:mot/1 fi:f_couplage',
      'ce:mot/2 cb:etoile',
      'ce:mot/3 an:regimes',
      'ce:mot/4 fi:f_arret fi:f_condo',
      'ce:mot/5 gn:tri'
    ],
    n: [
      {
        t: 'Les démarrages ratés',
        s: 'Phase manquante, triangle trop tôt, deux sens qui se croisent : tu lis la panne dans le courant.',
        e: 'ce:mot/6 dg:mot/4 ce:mot/7 tp:dep5 ce:mot/8 dg:cmd/4 mm:18 sf:mot/6'
      },
      {
        t: 'Commande et capteurs',
        s: 'Isolant qui lâche à chaud, automate innocent, capteur qui parle l’autre langue.',
        e: 'ce:mot/9 ap:isol ce:mot/10 mm:4 ce:mot/11 dg:cmd/3 cs:4 sf:mot/7'
      },
      {
        t: 'Répondre de l’atelier',
        s: 'Machine qui redémarre seule, énergie réactive, freinage : tu protèges les gens et la facture.',
        e: 'ce:mot/12 cs:6 ce:mot/13 an:cosphi an:pqs ce:mot/14 cs:7 sf:mot/8'
      }
    ]
  },
  nrj: {
    a: [
      'ce:nrj/1 an:energie an:centrale',
      'ce:nrj/2 an:plaque',
      'ce:nrj/3 dg:irve/2',
      'ce:nrj/4 dg:pv/2',
      'ce:nrj/5 fi:f_enplein'
    ],
    n: [
      {
        t: 'Les défauts qui se cachent dehors',
        s: 'Borne qui refuse, connecteur qui fond, pince à l’envers : tu mesures avant de remplacer.',
        e: 'ce:nrj/6 ap:boucle ce:nrj/7 dg:pv/4 ce:nrj/8 ap:therm dg:irve/4 sf:nrj/6'
      },
      {
        t: 'Partager l’énergie',
        s: 'Une ombre, quarante voitures, une rosée du matin : tu répartis au lieu d’augmenter.',
        e: 'ce:nrj/9 tp:ins5 ce:nrj/10 gn:bil ce:nrj/11 ap:fuite ch:borne sf:nrj/7'
      },
      {
        t: 'Conseiller honnêtement',
        s: 'Secours, batterie trop grande, promesses de vendeur : tu refais le calcul devant le client.',
        e: 'ce:nrj/12 cs:5 ce:nrj/13 gn:pct ce:nrj/14 jo:contre xe:alea sf:nrj/8'
      }
    ]
  },
  cli: {
    a: [
      'ce:cli/1 fi:f_enedis',
      'ce:cli/2 an:porter',
      'ce:cli/3 an:croix',
      'ce:cli/4 jo:livraison',
      'ce:cli/5 an:oral'
    ],
    n: [
      {
        t: 'Tenir sa place',
        s: 'Devis comparés, trésorerie, beau-frère serviable : tu sais dire oui, non, et à quelles conditions.',
        e: 'ce:cli/6 po:moteur/visite+devis ce:cli/7 gn:nrj ce:cli/8 xe:beaufrere sf:cli/6'
      },
      {
        t: 'Quand ça se complique',
        s: 'Retard, garantie, tarif : tu écris tôt, tu expliques, tu gardes le client.',
        e: 'ce:cli/9 jo:samedi ce:cli/10 dg:div/3 ce:cli/11 xe:coloc sf:cli/7'
      },
      {
        t: 'Diriger',
        s: 'Chantier à perte, expertise, embauche : tu décides avec des chiffres et des papiers.',
        e: 'ce:cli/12 jo:hiver ce:cli/13 xe:alea ce:cli/14 ju:env sf:cli/8'
      }
    ]
  }
};

// les ajouts trouvent leur place : les cas au milieu du niveau, jamais tous à la fin
for (const p of PA_IDS) {
  const X = PAR_PLUS[p];
  PAR[p].niv.forEach((N, i) => {
    const L = N.e.split(' '),
      A = X.a[i].split(' ');
    A.forEach((c, k) =>
      L.splice(Math.min(L.length, Math.round(((k + 1) * (L.length + 1)) / (A.length + 1)) + 1), 0, c)
    );
    N.e = L.join(' ');
  });
  PAR[p].niv.push(...X.n);
  // les étapes en liste, avec le passage de niveau à la fin ; la grande épreuve ferme le parcours
  PAR[p].niv.forEach(
    (N, i) => (N.e = [...N.e.split(' '), `ex:${p}/${i}`, ...(i === PA_NV.length - 1 ? [`gf:${p}`] : [])])
  );
}
