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
    t: 'Le menu',
    x: 'Tout est rangé dans quatre onglets. L’accueil te dit quoi faire aujourd’hui. Les trois autres, on va les ouvrir ensemble.'
  },
  {
    o: 'acc',
    q: '.pa-ac',
    t: 'Par quoi veux-tu commencer ?',
    x: 'Choisis un domaine : dépannage, installation, tableaux… L’appli te prépare des séances à ton niveau et se souvient de l’endroit où tu t’es arrêté.'
  },
  {
    o: 'acc',
    q: '.now-c.calme',
    t: 'Reprendre le cours',
    x: 'Ce bouton rouvre le cours à la bonne page. C’est le plus simple quand tu ne sais pas quoi faire.'
  },
  {
    o: 'acc',
    q: '.jour',
    t: 'Ton programme du jour',
    x: 'Un peu de cours, quelques exercices et une question. Ça prend un quart d’heure, et c’est en revenant tous les jours qu’on retient.'
  },
  {
    o: 'acc',
    q: 'header.top',
    t: 'Toujours en haut de l’écran',
    x: 'La flamme compte les jours d’affilée, l’éclair compte tes points. À droite, le carnet (le cours et tes notes) et la calculette. Tu peux les ouvrir au milieu d’un exercice.'
  },
  {
    o: 'lire',
    q: '#t-anim',
    t: 'Cours : regarde les animations',
    x: () =>
      `Il y en a ${ANIMS.length}. On y voit le courant circuler pendant qu’une voix explique. Celles que tu as déjà regardées sont marquées « vu ».`
  },
  {
    o: 'lire',
    q: '#t-mots',
    t: 'Cours : le dictionnaire',
    x: 'Dans les textes, un mot surligné en jaune s’ouvre quand tu le touches. Ici, tu as la liste complète.'
  },
  {
    o: 'rev',
    q: '#daily',
    t: 'Réviser : les questions',
    x: 'Ta page du jour choisit onze exercices pour toi. Plus bas : tes erreurs à revoir, les calculs, les symboles et des questions plus difficiles.'
  },
  {
    o: 'exam',
    q: '#x-ep1',
    t: 'Examens : les sujets blancs',
    x: 'Les trois épreuves professionnelles, les écrits et les questions du jury. Ta copie est notée sur 20 et corrigée.'
  },
  {
    o: 'prat',
    q: '.hm-prat .ht + *',
    t: 'Pratique : les ateliers',
    x: 'Câbler, mesurer, dépanner, refaire un tableau. Tu peux te tromper, il ne peut rien t’arriver. Avant chaque atelier, une page te montre à quoi il ressemble et ce que tu vas y apprendre.'
  },
  {
    o: 'relax',
    q: '#t-bo',
    t: 'Détente : ta carrière et les jeux',
    x: 'En haut, le grand jeu : de salarié à patron. Ensuite, des jeux avec les mots du métier, comme les mots croisés. Tout en bas, la vraie détente : rien à apprendre.'
  },
  {
    o: 'acc',
    q: '#hfind',
    t: 'Tu cherches quelque chose ?',
    x: 'Tape un mot, une valeur ou le nom d’un atelier. Par exemple : « volume 1 », « 30 mA » ou « étoile-triangle ».'
  },
  {
    o: 'acc',
    q: '#bkbox',
    t: 'Pense à ta sauvegarde',
    x: 'Ta progression est enregistrée dans ce téléphone, et nulle part ailleurs. Crée un compte ou garde un fichier de sauvegarde : si tu changes de téléphone, tu retrouveras tout.'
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
      ? 'Il y a beaucoup de choses dans ce cahier. Je te montre où elles sont, ça prend une minute.'
      : 'Ici, tu apprends le métier d’électricien en regardant, en câblant et en cherchant des pannes. Je te montre où tout se trouve, ça prend une minute.'
  }</p>${S.nom ? '' : '<label class="vg-n">Ton prénom, si tu veux<input id="vgn" type="text" maxlength="20" autocomplete="given-name" enterkeyhint="done"></label>'}<button class="btn y" id="vg1">Faire la visite</button><button class="vg-l" id="vg0">${nouveau ? 'Plus tard' : 'Fermer'}</button></div>`;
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
    if (VG.o !== V.o || !document.querySelector('.hm')) {
      VG.o = V.o;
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
    'C’est la meilleure façon d’avancer. Tu choisis une compétence, et le parcours te fait passer par les animations, les leçons, les labos et les pannes dans le bon ordre. À la fin de chaque niveau, dix questions : avec huit bonnes réponses, tu passes au suivant.',
    'Voir les parcours',
    () => parcoursHome(emploiHome)
  ],
  [
    'clock',
    'Les séances',
    'Tu dis combien de temps tu as : 10, 20 ou 40 minutes. La séance commence par ce que tu as raté la dernière fois, puis t’apprend quelque chose de nouveau. Si tu t’arrêtes en route, tu la retrouves plus tard au même endroit.',
    '',
    null
  ],
  [
    'lire',
    'Les animations et les films',
    'Touche « Suite » pour avancer. Si tu préfères regarder sans rien toucher, mets « Auto ». Le haut-parleur lit le texte à voix haute. Dans un film de dépannage, on te demande d’où vient la panne avant de te la montrer.',
    'Voir les animations',
    () => animHome(emploiHome)
  ],
  [
    'book',
    'Les mots surlignés en jaune',
    'Un mot surligné en jaune s’ouvre quand tu le touches : ce que c’est, comment ça marche, les valeurs à retenir, les pièges, et les animations ou les films qui en parlent. Quand tu fermes la fiche, tu es toujours au même endroit.',
    'Ouvrir le dictionnaire',
    () => dicoHome(emploiHome)
  ],
  [
    'bolt',
    'Les étoiles et les erreurs',
    'Chaque réponse est corrigée et expliquée. Une question ratée revient quelques jours plus tard, jusqu’à ce que tu la réussisses. Tu peux tout refaire autant de fois que tu veux : seul ton meilleur score compte.',
    '',
    null
  ],
  [
    'calc',
    'Le carnet et la calculette',
    'Ils sont en haut à droite, sur toutes les pages. Le carnet ouvre le bon chapitre du cours et garde tes notes. La calculette fait les calculs du métier : puissance, section de câble, chute de tension.',
    'Ouvrir le carnet',
    () => carnetOpen()
  ],
  [
    'gest',
    'Le carnet d’atelier',
    'Une appli ne remplace pas un tournevis. Le carnet d’atelier liste les gestes à faire en vrai, hors tension, avec ton formateur ou ton tuteur. Tu coches quand c’est fait.',
    'Ouvrir le carnet d’atelier',
    () => vrHome(emploiHome)
  ],
  [
    'phone',
    'Installer l’appli',
    'Sur iPhone : ouvre la page dans Safari, touche Partager, puis « Sur l’écran d’accueil ». Sur Android : ouvre le menu du navigateur, puis « Installer » ou « Ajouter à l’écran d’accueil ». Attention sur iPhone : l’icône et Safari ne partagent pas toujours la même progression. Fais une sauvegarde avant.',
    '',
    null
  ],
  [
    'save',
    'Garder ta progression',
    'Elle est enregistrée dans ton téléphone. Avec un compte, tu la retrouves sur un autre appareil. Sans compte, enregistre un fichier de temps en temps.',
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
    'Avant de le faire en vrai',
    'Les règles données ici viennent de la norme NF C 15-100 et du programme du CAP. Sur un chantier, c’est la norme et ton formateur qui décident. Et on ne travaille jamais sous tension sous prétexte qu’on l’a vu dans une appli.',
    '',
    null
  ]
];
/** Tout ce que contient l'application, onglet par onglet, avec la même description que la page de présentation. */
function emploiListe() {
  const ex = [
      ['x-full', 'CAP blanc complet'],
      ['x-ep1', 'Épreuve EP1'],
      ['x-ep2', 'Épreuve EP2'],
      ['x-ep3', 'Épreuve EP3'],
      ['t-jury', 'Les questions du jury'],
      ['x-pro', 'Tout le programme pro'],
      ...Object.keys(EXW).map(k => ['x-w-' + k, EXW[k][0]])
    ],
    li = (id, n, P, x) =>
      `<li><button data-ou="${id}"><b>${esc(n)}</b><span>${esc(P ? P.x : x)}</span>${P ? `<small>${P.w ? 'Fait travailler : ' + esc(P.w.join(', ')) : 'Juste pour se détendre'}</small>` : ''}</button></li>`;
  return [
    ['lire', 'book', 'Cours'],
    ['rev', 'bolt', 'Réviser'],
    ['exam', 'exam', 'Examens'],
    ...TABS.slice(2)
  ]
    .map(([t, i, n]) => {
      const L =
        t === 'exam'
          ? ex.map(([id, nom]) => li(id, nom, PRES[id]))
          : toolGroups(t === 'lire' ? 'cours' : t).flatMap(([g, T]) => [
              `<li class="em-g">${esc(g)}</li>`,
              ...T.filter(id => id !== 't-tuto').map(id => li(id, TOOLS[id].n, PRES[id], toolD(TOOLS[id])))
            ]);
      return `<details class="em-t"><summary>${ic(i)}<b>${esc(n)}</b><em>${L.filter(x => !x.includes('em-g')).length}</em></summary><ul>${L.join('')}</ul></details>`;
    })
    .join('');
}
function emploiHome(back = home) {
  app.innerHTML = `<div class="wrap pa-b vr-h em"><button class="back" id="bk">${ic('back')} Retour</button><h1>Mode d’emploi</h1><button class="btn y" id="emv">${ic('lire')} Refaire la visite guidée</button><h2>Comment ça marche</h2><div class="em-l">${EMPLOI.map(([i, t, x, b], k) => `<details${k ? '' : ' open'}><summary>${ic(i)}<b>${esc(t)}</b></summary><p>${esc(x)}</p>${b ? `<button class="btn" data-em="${k}">${esc(b)}</button>` : ''}</details>`).join('')}</div><h2>Tout ce qu’il y a dedans</h2><div class="em-l">${emploiListe()}</div></div>`;
  scrollTo(0, 0);
  $('#bk').onclick = () => go(typeof back === 'function' ? back : home);
  $('#emv').onclick = () => visiteGuidee();
  $$('[data-em]').forEach(b => (b.onclick = () => EMPLOI[+b.dataset.em][4]()));
  $$('[data-ou]').forEach(
    b =>
      (b.onclick = () => {
        const id = b.dataset.ou;
        if (TOOLS[id]) return toolOpen(id);
        S.htab = 'exam';
        go(home);
        const x = document.getElementById(id);
        if (x) x.click();
      })
  );
}
