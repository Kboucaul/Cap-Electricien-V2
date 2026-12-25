/**
 * Visite guidée et mode d'emploi
 *
 * La visite s'ouvre toute seule à la première ouverture (S.tuto absent), puis reste disponible dans Pratique et sur l'accueil.
 * VISITE : une étape = { o: onglet, q: élément montré, t: titre, x: texte }. Elle se passe sur les vrais écrans, pas sur des images.
 * EMPLOI : le mode d'emploi, rubrique par rubrique, avec un bouton qui y mène.
 */
const VISITE = [
  {
    o: 'acc',
    q: '.htabs',
    t: 'Six rubriques, toujours visibles',
    x: 'Cours pour comprendre. Pratique pour faire. Exercices pour retenir. Examen pour le jour J. Détente pour souffler. L’accueil rassemble ta journée.'
  },
  {
    o: 'acc',
    q: '.pa-ac',
    t: 'Choisis ce que tu veux développer',
    x: 'Dépannage, installation, tableaux… Douze compétences, de débutant à expert. Touche une carte : l’appli prépare ta séance, reprend tes erreurs et garde ta place.'
  },
  {
    o: 'acc',
    q: '.now-c.calme',
    t: 'Ou suis le cours, dans l’ordre',
    x: 'Ce bouton ouvre toujours la bonne étape. Tu n’as pas à te demander où tu en étais.'
  },
  {
    o: 'acc',
    q: '.jour',
    t: 'Trois petites choses par jour',
    x: 'Un peu de lecture, quelques exercices, une question rapide. Un quart d’heure tous les jours vaut mieux qu’un dimanche entier.'
  },
  {
    o: 'acc',
    q: 'header.top',
    t: 'À portée de main, partout',
    x: 'La flamme compte tes jours de suite, l’éclair tes points. Le carnet ouvre le cours et tes notes sans quitter ton exercice. La calculette connaît les formules du métier.'
  },
  {
    o: 'cours',
    q: '#t-anim',
    t: 'Une notion te bloque ? Regarde-la bouger',
    x: () =>
      `${ANIMS.length} animations, avec la voix si tu veux. Ce que tu as déjà vu porte une coche verte.`
  },
  {
    o: 'prat',
    q: '.hm-prat .ht + *',
    t: 'Pratique : tu fais, sans risque',
    x: 'Multimètre, câblage, 3D, pannes chez un client, refonte de tableaux. Tu peux te tromper autant que tu veux : on t’explique, et tu recommences.'
  },
  {
    o: 'acc',
    q: '#hfind',
    t: 'Cherche n’importe quoi',
    x: 'Un mot, une valeur, un atelier : « volume 1 », « 30 mA », « étoile triangle »…'
  },
  {
    o: 'acc',
    q: '#bkbox',
    t: 'Mets ta progression à l’abri',
    x: 'Elle est gardée dans ce téléphone. Crée un compte ou enregistre un fichier ici : si tu changes d’appareil, tu ne perds rien.'
  }
];

let VG = null; // visite en cours : { i, el }
function visiteFerme(vu = true) {
  if (vu && !S.tuto) {
    S.tuto = 1;
    save();
  }
  if (!VG) return;
  VG.el.remove();
  removeEventListener('resize', VG.place);
  removeEventListener('keydown', VG.touche);
  document.documentElement.classList.remove('an-lock');
  VG = null;
}
/** Accueil de la visite. nouveau : première ouverture de l'application. */
function visiteBienvenue(nouveau) {
  visiteFerme(false);
  const el = document.createElement('div');
  el.className = 'vg vg-b';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Bienvenue');
  const deja = S.xp > 0;
  el.innerHTML = `<div class="vg-p">${vgLogo()}<h2>${deja ? 'On fait le tour ?' : 'Bienvenue dans ton cahier'}</h2><p>${
    deja
      ? 'Ton cahier a beaucoup grandi. En une minute, je te montre où tout se trouve.'
      : 'Tout pour apprendre le métier d’électricien, du premier fil à la refonte d’un tableau. Je te montre où tout se trouve, en une minute.'
  }</p>${S.nom ? '' : '<label class="vg-n">Ton prénom, si tu veux<input id="vgn" type="text" maxlength="20" autocomplete="given-name" enterkeyhint="done"></label>'}<button class="btn y" id="vg1">Faire la visite</button><button class="vg-l" id="vg0">${nouveau ? 'Plus tard, je préfère explorer' : 'Fermer'}</button></div>`;
  document.body.append(el);
  document.documentElement.classList.add('an-lock');
  VG = { i: -1, el, place: () => {}, touche: e => e.key === 'Escape' && fin() };
  addEventListener('keydown', VG.touche);
  const nom = () => {
    const v = $('#vgn') && $('#vgn').value.trim().slice(0, 20);
    if (v) {
      S.nom = v;
      save();
    }
  };
  const fin = () => {
    nom();
    visiteFerme();
    go(home);
  };
  $('#vg0').onclick = fin;
  $('#vg1').onclick = () => {
    nom();
    visiteGuidee();
  };
  $('#vg1').focus({ preventScroll: true });
}
const vgLogo = () => {
  const s = document.querySelector('#logo svg');
  return s
    ? `<div class="vg-lo">${s.outerHTML.replace(/id="lg/g, 'id="vglg').replace(/url\(#lg/g, 'url(#vglg')}</div>`
    : '';
};
function visiteGuidee() {
  visiteFerme(false);
  const el = document.createElement('div');
  el.className = 'vg';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Visite guidée');
  el.innerHTML = '<div class="vg-t"></div><div class="vg-c" aria-live="polite"></div>';
  document.body.append(el);
  document.documentElement.classList.add('an-lock');
  const trou = el.firstChild,
    carte = el.lastChild;
  const cible = () => document.querySelector(VISITE[VG.i].q);
  // le cadre lumineux suit l'élément ; la carte se met du côté où il reste de la place
  const place = () => {
    const c = cible(),
      H = innerHeight,
      hc = carte.offsetHeight + 24;
    let r = c ? c.getBoundingClientRect() : { top: H / 2, left: innerWidth / 2, width: 0, height: 0 };
    const haut = Math.max(8, r.top - 7),
      bas = Math.min(H - hc - 6, r.top + r.height + 7),
      dessous = r.top + r.height + 7 + hc < H || r.top < hc;
    const y0 = dessous ? haut : Math.max(haut, hc),
      y1 = dessous ? Math.max(haut + 40, bas) : Math.min(H - 8, r.top + r.height + 7);
    Object.assign(trou.style, {
      top: y0 + 'px',
      left: Math.max(6, r.left - 7) + 'px',
      width: Math.min(innerWidth - 12, r.width + 14) + 'px',
      height: y1 - y0 + 'px'
    });
    carte.style.top = dessous ? y1 + 12 + 'px' : 'auto';
    carte.style.bottom = dessous ? 'auto' : H - y0 + 12 + 'px';
  };
  const montre = i => {
    VG.i = i;
    if (i >= VISITE.length) return visiteFin();
    const V = VISITE[i];
    if (S.htab !== V.o || !document.querySelector('.hm')) {
      S.htab = V.o;
      home();
    }
    const c = cible();
    if (!c) return montre(i + VG.sens);
    carte.innerHTML = `<small>${i + 1} sur ${VISITE.length}</small><h3>${esc(V.t)}</h3><p>${esc(typeof V.x === 'function' ? V.x() : V.x)}</p><div><button class="vg-l" id="vgx">Quitter</button>${i ? `<button class="btn" id="vgp" aria-label="Étape précédente">${ic('back')}</button>` : ''}<button class="btn y" id="vgs">${i === VISITE.length - 1 ? 'Terminer' : 'Suivant'}</button></div>`;
    const h = Math.min(c.offsetHeight, innerHeight * 0.45),
      y = c.closest('header.top')
        ? 0
        : scrollY + c.getBoundingClientRect().top - Math.max(84, (innerHeight - h - carte.offsetHeight) / 2);
    document.documentElement.classList.remove('an-lock');
    scrollTo(0, Math.max(0, y));
    document.documentElement.classList.add('an-lock');
    place();
    requestAnimationFrame(place);
    $('#vgx').onclick = () => {
      visiteFerme();
      S.htab = 'acc';
      home();
      scrollTo(0, 0);
    };
    if ($('#vgp')) $('#vgp').onclick = () => ((VG.sens = -1), montre(i - 1));
    $('#vgs').onclick = () => ((VG.sens = 1), montre(i + 1));
    $('#vgs').focus({ preventScroll: true });
  };
  VG = {
    i: 0,
    sens: 1,
    el,
    place,
    touche: e => {
      if (e.key === 'Escape') $('#vgx') && $('#vgx').click();
      if (e.key === 'ArrowRight') $('#vgs') && $('#vgs').click();
      if (e.key === 'ArrowLeft') $('#vgp') && $('#vgp').click();
    }
  };
  addEventListener('resize', place);
  addEventListener('keydown', VG.touche);
  montre(0);
}
/** La dernière page : par où commencer. */
function visiteFin() {
  visiteFerme();
  S.htab = 'acc';
  const el = document.createElement('div');
  el.className = 'vg vg-b';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Par où commencer');
  el.innerHTML = `<div class="vg-p"><h2>Par où on commence ?</h2><p>Tu peux changer d’avis à tout moment.</p><div class="vg-ch"><button data-vf="0">${ic('flame')}<span><b>Je débute</b><small>la sécurité d’abord, comme sur un vrai chantier</small></span></button><button data-vf="1">${ic('check')}<span><b>Je connais déjà un peu</b><small>dix questions pour trouver mon niveau en dépannage</small></span></button><button data-vf="2">${ic('home')}<span><b>Je regarde d’abord</b><small>retour à l’accueil</small></span></button></div></div>`;
  document.body.append(el);
  document.documentElement.classList.add('an-lock');
  VG = {
    i: 99,
    el,
    place: () => {},
    touche: e => e.key === 'Escape' && el.querySelector('[data-vf="2"]').click()
  };
  addEventListener('keydown', VG.touche);
  el.querySelectorAll('[data-vf]').forEach(
    b =>
      (b.onclick = () => {
        visiteFerme();
        go([() => parcoursPage('secu'), () => paTest('dep'), home][+b.dataset.vf]);
      })
  );
}
/** Au lancement : une seule fois, quand le livre d'ouverture a fini. */
function visiteDebut() {
  if (S.tuto) return;
  const t = () => {
    if (document.getElementById('intro')) return setTimeout(t, 250);
    if (!S.tuto && !VG && document.querySelector('.hm')) visiteBienvenue(true);
  };
  setTimeout(t, 250);
}

// ---------- le mode d'emploi ----------
const EMPLOI = [
  [
    'flame',
    'Les parcours',
    'Douze compétences, cinq niveaux chacune. Un niveau mélange animations, leçons, labos et pannes. Une étape faite prend une coche. Pour passer au niveau suivant : une épreuve de dix questions, huit bonnes réponses. Au bout : la grande épreuve, sans aide.',
    'Voir mes parcours',
    () => parcoursHome(emploiHome)
  ],
  [
    'clock',
    'Ma séance',
    'Choisis 10, 20 ou 40 minutes. La séance reprend d’abord tes erreurs, consolide ce que tu sais, puis te fait découvrir la suite. Tu peux t’arrêter au milieu : elle t’attend.',
    '',
    null
  ],
  [
    'lire',
    'Les animations et les films',
    '« Suite » passe à l’étape d’après : tu avances à ton rythme. « Auto » enchaîne tout seul. Le haut-parleur lit le texte. Les petites barres sautent d’une étape à l’autre. Dans un film, tu cherches la panne avant de la voir.',
    'Tout comprendre en images',
    () => TOOLS['t-anim'].run()
  ],
  [
    'sand',
    'Les labos',
    'Labo théorique : tu règles, tu mesures, tu trouves la loi. Labo multimètre : tu poses les pointes toi-même. Bac à sable : tu câbles ce que tu veux. Labo 3D : tu démontes les appareils.',
    'Ouvrir le labo théorique',
    () => tpHome(emploiHome)
  ],
  [
    'bolt',
    'Les exercices et les étoiles',
    'Chaque réponse est corrigée et expliquée. Une question ratée revient plus tard, jusqu’à ce qu’elle soit sue. Trois étoiles : tu maîtrises. Rien n’est jamais perdu, tu peux tout refaire.',
    '',
    null
  ],
  [
    'book',
    'Le carnet et la calculette',
    'En haut à droite, sur toutes les pages. Le carnet ouvre le cours qui correspond à ton exercice et garde tes notes. La calculette fait les calculs du métier : puissance, section, chute de tension.',
    'Ouvrir le carnet',
    () => carnetOpen()
  ],
  [
    'exam',
    'L’examen',
    'Tout est dans la rubrique Examen : épreuves écrites, oral, sujets pratiques. Les copies sont notées sur 20, avec un corrigé.',
    'Aller à l’examen',
    () => ((S.htab = 'exam'), home())
  ],
  [
    'gest',
    'Le carnet d’atelier',
    'La liste des gestes à faire de tes mains, sur du vrai matériel, hors tension, avec ton formateur ou ton tuteur. C’est ce que l’appli ne peut pas t’apprendre.',
    'Ouvrir mon carnet d’atelier',
    () => vrHome(emploiHome)
  ],
  [
    'phone',
    'L’installer sur ton téléphone',
    'iPhone : dans Safari, touche Partager, puis « Sur l’écran d’accueil ». Android : menu du navigateur, puis « Installer » ou « Ajouter à l’écran d’accueil ». Sur iPhone, l’icône et Safari ne partagent pas toujours la même progression : crée d’abord ta sauvegarde.',
    '',
    null
  ],
  [
    'save',
    'Garder ta progression',
    'Elle est enregistrée dans l’appareil. Avec un compte, tu la retrouves ailleurs. Sinon, enregistre un fichier ou copie ton code de temps en temps.',
    'Mon compte et ma sauvegarde',
    () => {
      S.htab = 'acc';
      home();
      const b = $('#bkbox');
      if (b) ((b.open = true), b.scrollIntoView({ block: 'start' }));
    }
  ],
  [
    'shield',
    'Ce qu’il faut savoir',
    'Les règles viennent de la norme NF C 15-100 et du référentiel du CAP. En cas de doute sur un chantier, la norme et ton formateur ont le dernier mot. Et on ne travaille jamais sous tension parce qu’une appli l’a montré.',
    '',
    null
  ]
];
function emploiHome(back = home) {
  app.innerHTML = `<div class="wrap pa-b vr-h em"><button class="back" id="bk">${ic('back')} Retour</button><h1>Mode d’emploi</h1><p>Comment tirer le meilleur de ton cahier.</p><button class="btn y" id="emv">${ic('lire')} Refaire la visite guidée</button><div class="em-l">${EMPLOI.map(([i, t, x, b], k) => `<details${k ? '' : ' open'}><summary>${ic(i)}<b>${esc(t)}</b></summary><p>${esc(x)}</p>${b ? `<button class="btn" data-em="${k}">${esc(b)}</button>` : ''}</details>`).join('')}</div></div>`;
  scrollTo(0, 0);
  $('#bk').onclick = () => go(typeof back === 'function' ? back : home);
  $('#emv').onclick = () => visiteGuidee();
  $$('[data-em]').forEach(b => (b.onclick = () => EMPLOI[+b.dataset.em][4]()));
}
