/**
 * Page d'accueil
 *
 * Accueil (« À faire maintenant », ma journée, où aller) puis une page par onglet : Cours et examens (cours, réviser, examens), Pratique, Détente.
 * Le contenu des onglets vient du catalogue (30c_catalogue.js).
 */

const PLAN = [
  [1, 2, "Les bases : tension, courant, loi d'Ohm, puissance et énergie", ['bases', 'puissance']],
  [3, 3, 'Courant alternatif, triphasé et appareils de mesure', ['alternatif', 'mesures']],
  [4, 4, 'Sécurité électrique et habilitation (à maîtriser très tôt)', ['securite']],
  [5, 5, 'Les protections : disjoncteurs, différentiels, terre, IP', ['protections']],
  [6, 6, 'Conducteurs, câbles et canalisations', ['cables']],
  [7, 7, "Montages d'éclairage + schémas et symboles", ['eclairage', 'schemas']],
  [8, 8, 'Le logement : NF C 15-100 générale puis pièce par pièce', ['logement', 'pieces']],
  [9, 9, 'Le tableau électrique module par module + atelier tableau chaque semaine', ['tableau']],
  [
    10,
    10,
    'Moteurs, électricité industrielle, communication, VDI et GTB',
    ['moteurs', 'industriel', 'comm', 'gtb']
  ],
  [
    11,
    11,
    'Mise en service, maintenance, dépannage + simulateur 3 fois par semaine',
    ['maintenance', 'depannage']
  ],
  [
    12,
    12,
    'Réseau, énergies, photovoltaïque et recharge des véhicules (IRVE)',
    ['reseau', 'energie', 'pv', 'irve']
  ],
  [13, 13, 'PSE + maths et sciences', ['pse', 'maths']],
  [14, 14, "Matières générales (si tu n'en es pas dispensé)", ['general']],
  [
    15,
    16,
    "Révision de tout le programme : l'Ascension en bachotage chaque jour, fiches mémo, 2 pannes au simulateur par semaine",
    []
  ],
  [
    17,
    18,
    'Un examen blanc par semaine, un tableau à composer et des pannes au simulateur ; retravaille tes modules les moins étoilés',
    []
  ]
];
function monthIdx() {
  const a = new Date(S.start),
    b = new Date();
  return Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() + 1);
}

// ---------- morceaux de page ----------
function homeModCard(m) {
  const pc = modPct(m),
    n = carnetSecs(m).length,
    lu = luN(m);
  return `<button class="mod" style="--c:${m.col};--on:${onC(m.col)}" data-m="${m.id}"><span class="badge">${ic(m.ic)}</span><span style="flex:1"><h3>${esc(m.t)}</h3><span class="meta">${esc(m.ep)} · ${lu ? `${lu} / ${n} parties lues` : `${n} parties`} · ${m.ex.length} exercices</span><span class="bar"><i style="width:${Math.round(pc * 100)}%"></i></span><span class="meta">${starsH(nStars(pc))} ${Math.round(pc * 100)} % maîtrisé</span></span></button>`;
}
/** Couleur de chaque famille d'outils : on la retrouve sur ses icônes. */
const HG_C = ['#c2561b', '#6a3fb8', '#c2352b', '#23784a'];
const homeGroups = tab =>
  toolGroups(tab)
    .map(([g, ids], i) =>
      ids[0] === 't-bo'
        ? boCarte()
        : ids[0] === 't-par'
          ? `<div class="tools">${ids.map(toolBtn).join('')}</div>`
          : `<h2 class="sec">${g}</h2><div class="tools" style="--gc:${HG_C[i % HG_C.length]}">${ids.map(toolBtn).join('')}</div>`
    )
    .join('');
const homeHead = (t, d) => `<header class="ht"><h1>${t}</h1><p>${d}</p></header>`;

/** L'onglet « Cours et examens » : trois parties, une seule à l'écran. */
function homeEtude() {
  const g = SEGS.find(x => x[0] === S.hseg) || SEGS[0];
  return `${homeHead('Cours et examens', g[2])}<div class="hsegs" role="tablist">${SEGS.map(([k, n]) => `<button role="tab" data-seg="${k}" aria-selected="${k === g[0]}">${n}</button>`).join('')}</div>${g[0] === 'exam' ? examTabHtml() : g[0] === 'rev' ? homeGroups('rev') : homeCours()}`;
}
function homeCours() {
  const mi = monthIdx(),
    cur = (nextStep().m || {}).id;
  return `
 <div class="tools">${toolBtn('t-anim')}</div>
 <div class="tools">${toolBtn('t-mots')}</div><div class="tools two">${['t-search', 'flash'].map(toolBtn).join('')}</div>
 <div class="stages">${STAGES.map(([t, ids], i) => {
   const L = ids.map(id => MODS.find(m => m.id === id)),
     p = L.reduce((s, m) => s + modPct(m), 0) / L.length;
   return `<details class="stage"${ids.includes(cur) || (!cur && !i) ? ' open' : ''}><summary><span class="sg-n">${i + 1}</span><span class="sg-t"><b>${t}</b><small>${L.map(m => esc(m.t)).join(', ')}</small><span class="bar"><i style="width:${Math.round(p * 100)}%"></i></span></span><em>${Math.round(p * 100)} %</em></summary><div class="grid">${L.map(homeModCard).join('')}</div></details>`;
 }).join('')}</div>
 <details class="fold"><summary>${ic('clock')} Mon plan sur 18 mois <small>tu es au mois ${Math.min(mi, 18)}</small></summary>
 <div class="plan">${PLAN.map(
   ([a, b, txt, ids]) =>
     `<div class="${mi >= a && mi <= b ? 'now' : ''}"><b>Mois ${a === b ? a : a + '-' + b}</b><span>${esc(txt)}${ids.length ? ' ' + ids.map(i => starsH(nStars(modPct(MODS.find(x => x.id === i))))).join(' ') : ''}</span></div>`
 ).join('')}</div>
 <p class="muted">Rythme conseillé : 20 à 30 minutes par jour, 5 jours sur 7. Lis une partie du cours, puis joue jusqu'à 3 étoiles. La page du jour te fait revoir ce que tu oublies.</p></details>`;
}

function homeAcc() {
  epRestore();
  const N = EPC
      ? {
          t: `Ta copie ${EPD[EPC.k].n} t’attend`,
          s: 'le chrono tourne toujours',
          b: 'Reprendre ma copie',
          go: () => go(epCopie)
        }
      : nextStep(),
    T = titreNext(),
    p = totPct(),
    J = dayS(),
    ten = ((S.brainS || {}).days || {})[today()] != null,
    [CM, CS] = coursActuel(),
    aLire = CM && luN(CM) < carnetSecs(CM).length,
    todo = [
      ['lire', J.lu, aLire ? 'Lire la suite' : 'Fiches du cours', '2 min'],
      ['page', J.page, 'Exercices', '5 à 10 min'],
      ['ten', ten, 'Prise de tension', '5 min']
    ],
    nd = todo.filter(x => x[1]).length,
    a = withSeed(+today().replace(/-/g, '') + 7, () => ri(0, ANEC.length - 1)),
    R = S.resume && S.resume.n && !(S.resume.k === 'm' && N.m && S.resume.id === N.m.id) ? S.resume : null,
    bk = backupAge(),
    late = S.xp >= 100 && !compteLinked() && (bk == null || bk > 14);
  HOME_N = N;
  return `<section class="hello-c">
  <button class="hc-av" id="avc" aria-label="Ma photo">${avatarSvg(null, 60)}</button>
  <button class="hc-t" id="titc" aria-label="Voir mes titres"><b>${S.nom ? `Salut ${esc(S.nom)} !` : 'Bienvenue !'}</b><span>${T.T[1]} ${esc(T.T[2])}</span><span class="ti-bar"><i style="width:${Math.max(3, Math.round(T.p * 100))}%"></i></span><small>${T.N ? `encore ${dNum(T.need)} XP pour devenir ${esc(T.N[2])}` : 'tu es au sommet du métier'} · ${Math.round(p * 100)} % du programme</small></button>
 </section>
 ${paAccueil()}
 <section class="now-c calme"><small>Côté cours</small><h2>${esc(N.t)}</h2><p>${esc(N.s)}</p><button class="btn main" id="nowgo">${ic('play')} ${N.b}</button>${R ? `<button class="now-r" id="resume">ou reprendre : <b>${esc(R.n)}</b></button>` : ''}</section>
 <section class="jour"><header><h2>Ma journée</h2><small>${nd === 3 ? 'tout est enclenché, bravo !' : `${nd} sur 3`}</small></header>${
   CM
     ? `<button class="jr-c" data-m="${CM.id}" style="--c:${CM.col}"><b><em>${coursNum(CM)}</em>${esc(CM.t)}</b><span class="bar"><i style="width:${Math.max(2, Math.round((modPct(CM) / 0.9) * 100))}%"></i></span><small>${Math.round(modPct(CM) * 100)} % maîtrisé, fini à 90 %${CS ? `. Ensuite : ${coursNum(CS)}. ${esc(CS.t)}` : ''}</small></button>`
     : ''
 }<div class="jr-r">${todo
   .map(
     ([k, ok, t, d]) =>
       `<button data-day="${k}" class="${ok ? 'ok' : ''}"><i aria-hidden="true"></i><b>${t}</b><small>${ok ? 'fait' : d}</small></button>`
   )
   .join('')}</div></section>
 ${prLigne()}
 <button class="find" id="hfind">${ic('search')} <span>Chercher un cours, un atelier, un mot…</span></button>
 <h2 class="sec">Où trouver quoi ?</h2>
 <div class="doors">${TABS.slice(1)
   .map(
     ([k, i, n]) =>
       `<button data-htab="${k}" class="door d-${k}"><span>${ic(i)}</span><span><b>${n}</b><small>${TAB_TXT[k]}</small></span></button>`
   )
   .join('')}</div>
 <button class="em-h" id="hemploi">${ic('bulb')}<span><b>Mode d’emploi et visite guidée</b><small>où tout se trouve, comment ça marche</small></span></button>
 <div class="fun2"><button class="fun" id="surp">${ic('dice')}<span><b>Surprends-moi</b><small>une activité au hasard</small></span></button><details class="fun" id="sav" data-i="${a}"><summary>${ic('bulb')}<span><b>Le savais-tu ?</b><small>${esc(ANEC[a][1])}</small></span></summary><div class="fun-t"></div></details></div>
 ${late ? `<button class="bk-late" id="bkgo">${ic('save')} ${bk == null ? 'Ta progression n’est pas encore sauvegardée' : `Dernière sauvegarde il y a ${bk} jours`} : la mettre à l’abri</button>` : ''}
 <details class="fold" id="bkbox"><summary>${ic('save')} Mon compte et ma sauvegarde</summary>${compteHome()}
 <h2 class="sec">${compteLinked() ? 'Sauvegarde de secours' : 'Ma sauvegarde'}</h2>
 <div class="note"><p style="margin:0 0 10px">${compteLinked() ? 'Ta progression est déjà enregistrée sur ton compte. Tu peux en plus garder un fichier ou un code, par sécurité.' : "Ta progression est gardée dans ce navigateur seulement. Pour la mettre à l'abri ou la transférer sur un autre appareil, enregistre un fichier de sauvegarde (dans Fichiers ou iCloud) ou copie ton code."}</p>
  ${(() => {
    const a = backupAge();
    return S.xp < 100 || compteLinked()
      ? ''
      : `<p class="bkage ${a == null || a > 14 ? 'late' : ''}">${a == null ? "Tu n'as encore jamais sauvegardé ta progression." : a === 0 ? "Dernière sauvegarde : aujourd'hui ✓" : `Dernière sauvegarde : il y a ${a} jour${a > 1 ? 's' : ''}${a > 14 ? ', pense à en refaire une' : ''}.`}</p>`;
  })()}
  <div style="display:flex;flex-wrap:wrap;gap:8px">${canSaveFiles() ? `<button class="btn ghost" id="bkf">${ic('file')} Enregistrer un fichier</button><button class="btn ghost" id="rsf">Ouvrir un fichier</button>` : ''}<button class="btn ghost" id="exp">${ic('save')} Copier mon code</button><button class="btn ghost" id="imp">Coller un code</button></div>
  <div id="impbox"></div>
 </div>
 </details>
 <p class="foot">Contenu basé sur le référentiel du CAP Électricien et la norme NF C 15-100 (version 2024, applicable depuis septembre 2025). En cas de doute sur un point réglementaire, la norme et ton formateur font foi.<br>© 2026 Kévin Boucault · Tous droits réservés.</p>`;
}
let HOME_N = null;

function home() {
  paFerme();
  stateFix();
  const vers = HT_VERS[S.htab];
  if (vers) {
    S.htab = vers[0];
    if (vers[1]) S.hseg = vers[1];
  }
  if (!TABS.some(t => t[0] === S.htab)) S.htab = 'acc';
  const tab = S.htab,
    on = (q, f) => {
      const e = $(q);
      if (e) e.onclick = f;
    };
  app.innerHTML = `<div class="wrap hm hm-${tab}"><nav class="htabs" aria-label="Rubriques">${TABS.map(
    ([k, i, n]) =>
      `<button class="${tab === k ? 'on' : ''}" data-htab="${k}"${tab === k ? ' aria-current="page"' : ''}>${ic(i)}<span>${n}</span></button>`
  ).join('')}</nav>
 ${
   tab === 'acc'
     ? homeAcc()
     : tab === 'cours'
       ? homeEtude()
       : tab === 'prat'
         ? homeHead('Pratique', 'Les ateliers, comme sur le chantier. Rien à apprendre par cœur : on fait.') +
           homeGroups('prat')
         : homeHead(
             'Détente',
             'Ta carrière, des jeux qui font travailler les mots du métier, et des jeux pour souffler.'
           ) + homeGroups('relax')
 }
 </div>`;
  $$('[data-m]').forEach(
    b =>
      (b.onclick = () => {
        const m = MODS.find(x => x.id === b.dataset.m);
        S.resume = { k: 'm', id: m.id, n: m.t };
        save();
        go(() => modView(m.id));
      })
  );
  toolBind(app);
  $$('[data-htab]').forEach(
    b =>
      (b.onclick = () => {
        S.htab = b.dataset.htab;
        save();
        go(home);
      })
  );
  $$('[data-seg]').forEach(
    b =>
      (b.onclick = () => {
        S.hseg = b.dataset.seg;
        save();
        go(home);
      })
  );
  if (tab === 'cours' && S.hseg === 'exam') examTabBind(on);
  if (tab === 'acc') homeAccBind(on);
  proDecorateHome();
}

function homeAccBind(on) {
  on('#nowgo', HOME_N.go);
  paAccueilBind();
  on('#resume', () => {
    const L = S.resume;
    if (L.k === 'm') return go(() => modView(L.id));
    if (TOOLS[L.id]) return toolOpen(L.id, true);
    S.htab = 'exam';
    home();
    const b = document.getElementById(L.id);
    if (b) b.click();
  });
  on('#avc', () => go(() => avatarEditor(home)));
  on('#titc', titresOpen);
  on('#hfind', () => go(() => searchView(home)));
  on('#hemploi', () => go(() => emploiHome(home)));
  on('#surp', surprise);
  savaisTu($('#sav'));
  on('#bkgo', () => {
    $('#bkbox').open = true;
    $('#bkbox').scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  $$('[data-day]').forEach(
    b =>
      (b.onclick = () => {
        if (b.dataset.day === 'page') return go(daily);
        if (b.dataset.day === 'ten') return TOOLS['tb-day'].run();
        // la prochaine partie à lire, même si le parcours conseille des exercices
        const m = coursActuel()[0] || MODS[0];
        if (luN(m) < carnetSecs(m).length) return go(() => modView(m.id, 'cours', 'next'));
        // tout est lu : les fiches mémo du même cours
        go(() =>
          flashView(m, () => {
            dayS().lu++;
            save();
            home();
          })
        );
      })
  );
  compteBind();
  on('#bkf', backupFile);
  on('#rsf', restoreFile);
  $('#exp').onclick = () => {
    S.lastBackup = today();
    save();
    const code = backupCode();
    navigator.clipboard.writeText(code).then(
      () => toast('Code copié !'),
      () => {
        $('#impbox').innerHTML =
          `<p style="font-weight:700">Copie ce code à la main :</p><textarea style="width:100%;min-height:90px;font-size:12px" readonly>${code}</textarea>`;
      }
    );
  };
  $('#imp').onclick = () => {
    $('#impbox').innerHTML =
      `<p style="font-weight:700;margin:12px 0 6px">Colle ton code ici :</p><textarea id="code" style="width:100%;min-height:90px;font-size:14px"></textarea><button class="btn y" id="doimp" style="margin-top:8px">Restaurer ma progression</button>`;
    $('#doimp').onclick = () => {
      try {
        restoreCode($('#code').value);
        toast('Progression restaurée !');
        home();
      } catch (e) {
        toast('Code invalide');
      }
    };
  };
}
