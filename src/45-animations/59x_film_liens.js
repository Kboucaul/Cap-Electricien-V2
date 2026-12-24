/**
 * Les films, là où ils servent : à la fin d'un dépannage, dans une leçon, dans un chapitre du cours.
 * flRow(ids) : des boutons vers des films ; en refermant le film, on retrouve la page telle qu'on l'a laissée.
 */
const FILM_DE = {
    cc_cable: 'f_perce',
    cc_app: 'f_chevet',
    surch: 'f_surcharge',
    disj_faible: 'f_djfaible',
    fuite_app: 'f_lavelinge',
    fuite_ext: 'f_pluie',
    ncross: 'f_neutres',
    npe: 'f_cadre',
    cumul: 'f_cumul',
    id_hs: 'f_idhs',
    id_amont: 'f_idhs',
    open_N: 'f_faux230',
    open_L: 'f_deuxprises',
    borne: 'f_fume',
    pique: 'f_picote',
    lampe: 'f_ampoule',
    inter: 'f_inter',
    vvnav: 'f_vv',
    tlbob: 'f_teleru',
    tlbp: 'f_poussoir',
    tlcont: 'f_teleru',
    cehc: 'f_contacteur',
    cethermo: 'f_secu',
    ceres: 'f_resistance',
    cefuite: 'f_2230',
    plaque: 'f_plaqueneuve',
    linky: 'f_linky',
    reseau: 'f_enedis'
  },
  FILM_COURS = {
    puissance: ['f_linky', 'f_surcharge'],
    alternatif: ['f_neutretri', 'f_troisphases'],
    mesures: ['f_faux230', 'f_perce', 'f_inter'],
    reseau: ['f_enedis', 'f_linky'],
    securite: ['f_picote', 'f_bleucoupe'],
    protections: ['f_idhs', 'f_neutres', 'f_trente2'],
    cables: ['f_trente2', 'f_domino', 'c_circuit'],
    eclairage: ['c_lampe', 'c_vv', 'f_teleru', 'f_luit'],
    schemas: ['f_vv', 'f_maintien'],
    logement: ['c_prise', 'c_circuit'],
    pieces: ['c_plaque', 'c_les', 'c_dehors'],
    tableau: ['c_rangee', 'f_neutres', 'f_cumul'],
    moteurs: ['c_moteur', 'f_ronfle', 'f_couplage'],
    industriel: ['f_thermique', 'f_bobine', 'f_arret'],
    comm: ['c_reseau', 'f_rj45'],
    gtb: ['f_detecteur', 'f_variateur'],
    maintenance: ['c_final', 'f_terre'],
    depannage: ['f_lavelinge', 'f_deuxprises', 'f_rongeurs'],
    energie: ['f_enplein', 'f_pilote', 'c_ballon'],
    pv: ['f_onduleur', 'f_mc4'],
    irve: ['c_borne', 'f_ve_terre', 'f_ve_19h']
  },
  FILM_ECOLE = {
    lire: ['f_linky', 'f_enedis'],
    temps: ['f_surcharge', 'f_djfaible'],
    quest: ['f_2230', 'f_pluie'],
    isole: ['f_lavelinge', 'f_cumul'],
    moitie: ['f_deuxprises', 'f_rongeurs'],
    mesure: ['f_faux230', 'f_perce'],
    lampe: ['f_inter', 'f_bleucoupe'],
    repare: ['f_fume', 'c_final'],
    appareil: ['f_terre', 'f_congelo'],
    fuite: ['f_rongeurs', 'f_pluie'],
    neutre: ['f_neutres', 'f_neutretri'],
    moteur: ['f_ronfle', 'f_maintien', 'f_thermique'],
    chaud: ['f_contacteur', 'f_resistance', 'f_secu'],
    client: ['f_picote', 'f_idhs']
  };
const flRow = ids => {
  const L = (ids || []).map(i => FILMS.find(f => f.id === i)).filter(Boolean);
  return L.length && isPro()
    ? `<div class="an-row">${L.map(f => `<button class="an-l fl-l${flS().vu[f.id] ? ' vu' : ''}" data-flv="${f.id}">${ic('camera')}<span><b>${esc(f.t)}</b><small>${esc(f.s)}</small></span></button>`).join('')}</div>`
    : '';
};
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-flv]');
  if (!b) return;
  e.preventDefault();
  e.stopPropagation();
  // on met la page de côté, avec ses boutons, et on la remet en place après le film
  const y = scrollY,
    N = [...app.childNodes];
  b.classList.add('vu');
  filmJoue(b.dataset.flv, () => {
    app.replaceChildren(...N);
    scrollTo(0, y);
  });
});
