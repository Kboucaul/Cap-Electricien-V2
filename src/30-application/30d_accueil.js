/**
 * Page d'accueil
 *
 * Couverture, onglets Préparation / Prise de tension / Exercices et ateliers / Détente, plan sur 18 mois, sauvegarde.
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
function home() {
  stateFix();
  const tab = S.htab || 'prep',
    on = (q, f) => {
      const e = $(q);
      if (e) e.onclick = f;
    };
  const p = totPct(),
    [l, t] = level(),
    mi = monthIdx();
  const modCard = m => {
    const pc = modPct(m);
    return `<button class="mod" style="--c:${m.col};--on:${onC(m.col)}" data-m="${m.id}"><span class="badge">${ic(m.ic)}</span><span style="flex:1"><h3>${esc(m.t)}</h3><span class="meta">${esc(m.ep)} · ${m.ex.length} exercices</span><span class="bar"><i style="width:${Math.round(pc * 100)}%"></i></span><span class="meta">${starsH(nStars(pc))} ${Math.round(pc * 100)} % maîtrisé</span></span></button>`;
  };
  const pro = MODS.filter(m => !['pse', 'maths', 'general'].includes(m.id)),
    gen = MODS.filter(m => ['pse', 'maths', 'general'].includes(m.id));
  app.innerHTML = `<div class="wrap">
 <section class="cover">
  <button class="cover-av" id="avc" aria-label="Ma photo">${avatarSvg(null, 96)}<span>${S.photo ? 'Modifier' : 'Ajouter ma photo'}</span></button>
  <h1>Mon cahier de l'apprentissage</h1>
  <p class="hello">${S.nom ? `Salut ${esc(S.nom)} !` : 'Bienvenue, futur électricien !'}</p>
  <p>Toute la théorie du CAP Électricien en cours courts et en jeux : textes à trous, mots croisés, symboles à dessiner, câblage virtuel, trouve l'erreur… Un peu chaque jour, et ça rentre.</p>
  ${titreCard()}
  <div class="prog"><span>${Math.round(p * 100)} % du programme</span><span class="bar"><i style="width:${Math.max(2, Math.round(p * 100))}%"></i></span></div>
  <div class="row"><button class="btn main" id="daily">${ic('sun')} Ma page du jour</button><button class="btn xpr-b" id="xpress">⚡ Révision express <small>5 min</small></button><button class="btn" id="exam">${ic('exam')} Examen blanc</button><button class="btn" id="flash">${ic('cards')} Fiches mémo</button></div>
  ${S.resume && S.resume.n ? `<button class="resume" id="resume"><span>${ic('play')}</span><span><small>Reprendre où tu en étais</small><b>${esc(S.resume.n)}</b></span></button>` : ''}
 </section>
 <div class="htabs">${[
   ['prep', 'book', 'Préparation CAP'],
   ['brain', 'bolt', 'Prise de tension'],
   ['work', 'wrench', 'Ateliers'],
   ['games', 'cw', 'Exercices'],
   ['relax', 'coffee', 'Détente']
 ]
   .map(
     ([k, i, n]) =>
       `<button class="${tab === k ? 'on' : ''}" data-htab="${k}">${ic(i)}<span>${n}</span></button>`
   )
   .join('')}</div>
 ${
   tab === 'brain'
     ? (() => {
         const B = S.brainS || {},
           dn = (B.days || {})[today()],
           lastA = (B.hist || []).slice(-1)[0];
         return `<h2 class="sec">Prise de tension <small>ton check-up quotidien d'électricien, quelques minutes par jour</small></h2>
 <div class="tools">
  <button class="tool brain-t" id="tb-day">${ic('sun')}<span>Ta prise de tension du jour${dn != null ? ' · faite ✓ ' + fr(dn) + '/20' : ''}<small>${dayPlan()
    .map(x => ACT[x].n)
    .join(' · ')}</small></span></button>
  <button class="tool" id="tb-age">${ic('fuse')}<span>Quel est ton calibre ?<small>${lastA ? `dernier test : ${calibreDe(calSc(lastA)).a} A · ${calibreDe(calSc(lastA)).t.toLowerCase()}` : '5 épreuves de réflexes, de 2 A à 63 A'}</small></span></button>
  <button class="tool" id="t-brain">${ic('cards')}<span>Séries à la carte<small>choisis tes mini-jeux, historique et records</small></span></button>
 </div>`;
       })()
     : ''
 }
 ${
   tab === 'work'
     ? `<h2 class="sec">Ateliers pratiques <small>câbler, composer, contrôler, chiffrer</small></h2>
 <div class="tools">
  <button class="tool lab-t" id="t-lab">${ic('lab3')}<span>Labo 3D<small>appareils ouverts, mise en service, jeu d'évasion, triphasé · ${l3Stars()} / ${l3Max()} étoiles</small></span></button>
  <button class="tool" id="t-wire">${ic('plug')}<span>Atelier de câblage<small>${Object.keys(S.wiring).filter(k => CIRCUITS[k]).length} / ${Object.keys(CIRCUITS).length} montages · dépannage sur platine</small></span></button>
  <button class="tool" id="t-tab">${ic('tab')}<span>Atelier tableau<small>composer et corriger des tableaux</small></span></button>
  <button class="tool" id="t-norme">${ic('cube')}<span>Atelier NF C 15-100<small>pièces en 3D, volumes de la salle de bains, chasse aux erreurs</small></span></button>
  <button class="tool" id="t-cons">${ic('lock')}<span>Atelier consignation<small>les 6 étapes dans l'ordre, puis la déconsignation</small></span></button>
  <button class="tool" id="t-devis">${ic('euro')}<span>Atelier devis<small>métré, matériel, main-d'œuvre, TVA</small></span></button>
 </div>
 <h2 class="sec">Dépannage <small>trouver la panne comme un pro</small></h2>
 <div class="tools">
  <button class="tool" id="t-sim">${ic('wrench')}<span>Simulateur de dépannage<small>${simCount()} scénarios de panne chez le client</small></span></button>
  <button class="tool" id="t-diag">${ic('phone')}<span>Diagnostic express<small>${DSC.length} appels de clients à diagnostiquer</small></span></button>
 </div>`
     : ''
 }
 ${
   tab === 'games'
     ? `<h2 class="sec">Exercices <small>mots, symboles et calculs, à l'infini</small></h2>
 <div class="tools">
  <button class="tool" id="t-bul">${ic('bubbles')}<span>Bulles de mots<small>regroupe les mots qui vont ensemble · ${BUL_THEMES.length} thèmes du CAP</small></span></button>
  <button class="tool" id="t-cwx">${ic('cw')}<span>Mots croisés<small>3 niveaux, un sujet ou tout mélangé</small></span></button>
  <button class="tool" id="t-sym">${ic('sym')}<span>Symboles<small>Reconnaître, retrouver, dessiner</small></span></button>
  <button class="tool" id="t-calc">${ic('calc')}<span>Calculs à l'infini<small>Ohm, puissance, chute de tension…</small></span></button>
 </div>`
     : ''
 }
 ${
   tab === 'relax'
     ? `<h2 class="sec">Détente <small>pour souffler sans arrêter d'apprendre</small></h2>
 <div class="tools">
  <button class="tool" id="t-zen">${ic('coffee')}<span>Espace détente<small>${ANEC.length} anecdotes sur l'électricité</small></span></button>
  <button class="tool" id="t-yt">${ic('play')}<span>Espace lecteur<small>vidéos des Disjonctés et tes chaînes YouTube</small></span></button>
  <button class="tool" id="t-bac">${ic('sand')}<span>Bac à sable<small>tableau, prises, plaque, radiateurs, VMC, sonnette, piles… tout se câble et tout est simulé</small></span></button>
 </div>`
     : ''
 }
 ${
   tab === 'prep'
     ? `<h2 class="sec">Viser l'excellence <small>examen pratique, expertise, gestes</small></h2>
 <div class="tools">
  <button class="tool ep-t" id="t-ep">${ic('exam')}<span>Épreuves pratiques EP1 · EP2 · EP3<small>un sujet, un chrono, une note sur 20 par compétence${xS().hist.length ? ' · ' + xS().hist.length + ' passée' + (xS().hist.length > 1 ? 's' : '') : ''}</small></span></button>
  <button class="tool" id="t-xp">${ic('trophy')}<span>Niveau Expert<small>${XPALL.length} exercices de terrain, ${XPC.length} études de cas · ${xpDone(XPALL)} maîtrisés</small></span></button>
  <button class="tool" id="t-gest">${ic('wrench')}<span>Gestes du métier<small>${GST.length} modes opératoires, atelier RJ45, passeport</small></span></button>
 </div>
 <h2 class="sec">Bachotage <small>pour ancrer le cours</small></h2>
 <div class="tools">
  <button class="tool asc-t" id="t-asc">${ic('flame')}<span>L'Ascension<small>${ASC_TARGET} questions, du plus simple au plus dur · record ${((S.asc || {}).best || 0).toLocaleString('fr-FR')}</small></span></button>
  <button class="tool" id="t-search">${ic('search')}<span>Chercher dans le cours<small>un mot, une valeur, une règle : retrouve le passage</small></span></button>
  <button class="tool" id="t-bilan">${ic('chart')}<span>Mon bilan<small>régularité, modules à retravailler, examens blancs</small></span></button>
  <button class="tool" id="t-errs">${ic('err')}<span>Mes erreurs<small>${ALL.filter(e => S.items[e.id] && S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok).length} exercices à retravailler</small></span></button>
 </div>

 <h2 class="sec">Le programme pro <small>EP1 · EP2 · EP3</small></h2>
 <div class="grid">${pro.map(modCard).join('')}</div>
 <h2 class="sec">Les matières générales <small>PSE, maths-sciences, français, HG, anglais</small></h2>
 <div class="grid">${gen.map(modCard).join('')}</div>
 <h2 class="sec">Mon plan sur 18 mois <small>tu es au mois ${Math.min(mi, 18)}</small></h2>
 <div class="plan">${PLAN.map(
   ([a, b, txt, ids]) =>
     `<div class="${mi >= a && mi <= b ? 'now' : ''}"><b>Mois ${a === b ? a : a + '-' + b}</b><span>${esc(txt)}${
       ids.length
         ? ' — ' +
           ids
             .map(i => {
               const m = MODS.find(x => x.id === i);
               return starsH(nStars(modPct(m)));
             })
             .join(' ')
         : ''
     }</span></div>`
 ).join('')}</div>
 <p style="color:var(--ink2);font-size:14px;margin-top:8px">Rythme conseillé : 20 à 30 minutes par jour, 5 jours sur 7. Lis le cours d'un module, puis joue jusqu'à 3 étoiles. La page du jour te fait revoir automatiquement ce que tu oublies.</p>
 <h2 class="sec">L'examen en bref</h2>
 <div class="note">
  <div class="scroll"><table><thead><tr><th>Épreuve</th><th>Coef.</th><th>En candidat libre (ponctuel)</th></tr></thead><tbody>
  <tr><td><b>EP1</b> Réalisation d'une installation (dont PSE)</td><td>7 (dont 1 PSE)</td><td>écrit et pratique, 9 h dont 1 h de PSE</td></tr>
  <tr><td><b>EP2</b> Mise en service d'une installation</td><td>4</td><td>pratique, 2 h</td></tr>
  <tr><td><b>EP3</b> Maintenance d'une installation</td><td>2</td><td>pratique, 2 h</td></tr>
  <tr><td>Français, histoire-géographie, EMC</td><td>3</td><td>écrit et oral</td></tr>
  <tr><td>Mathématiques - physique-chimie</td><td>2</td><td>écrit</td></tr>
  <tr><td>EPS · Langue vivante</td><td>1 · 1</td><td>selon ta situation</td></tr>
  </tbody></table></div>
  <p style="margin:10px 0 0">Pour avoir le CAP : au moins <b>10/20 de moyenne générale</b> et <b>10/20 de moyenne aux épreuves professionnelles</b>. Si tu as déjà un diplôme (CAP, BEP, bac…), tu peux être dispensé des matières générales : vérifie-le au moment de ton inscription. Les modalités exactes figurent sur ta convocation.</p>
 </div>
 `
     : ''
 }
 ${compteHome()}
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
 <p class="foot">Contenu basé sur le référentiel du CAP Électricien et la norme NF C 15-100 (version 2024, applicable depuis septembre 2025). En cas de doute sur un point réglementaire, la norme et ton formateur font foi. ${esc(t)} · niveau ${l}.<br>© 2026 Kévin Boucault · Tous droits réservés.</p>
 </div>`;
  $$('[data-m]').forEach(b => (b.onclick = () => go(() => modView(b.dataset.m))));
  // « Reprendre où tu en étais » : on retient le dernier module ou atelier ouvert
  $$('[data-m]').forEach(b =>
    b.addEventListener(
      'click',
      () => {
        const m = MODS.find(x => x.id === b.dataset.m);
        S.resume = { k: 'm', id: b.dataset.m, n: m ? m.t : '' };
        save();
      },
      true
    )
  );
  $$('.tool[id]').forEach(b =>
    b.addEventListener(
      'click',
      () => {
        const sp = b.querySelector('span');
        S.resume = { k: 't', id: b.id, tab, n: sp ? sp.firstChild.textContent.trim() : '' };
        save();
      },
      true
    )
  );
  on('#resume', () => {
    const L = S.resume;
    if (L.k === 'm') return go(() => modView(L.id));
    S.htab = L.tab;
    home();
    const b = $('#' + L.id);
    if (b) b.click();
  });
  $('#avc').onclick = () => go(() => avatarEditor(home));
  compteBind();
  on('#tb-day', () =>
    go(() => runSeries({ acts: dayPlan(), mode: 'day', title: 'Prise de tension du jour' }, home))
  );
  on('#tb-age', () => go(() => runSeries({ acts: BRAIN, mode: 'brain', title: 'Test de calibre' }, home)));
  $$('[data-htab]').forEach(
    b =>
      (b.onclick = () => {
        S.htab = b.dataset.htab;
        save();
        const y = scrollY;
        home();
        scrollTo(0, Math.min(y, document.querySelector('.htabs').offsetTop - 70));
      })
  );
  $('#daily').onclick = () => go(daily);
  $('#xpress').onclick = () => express(home);
  $('#titc').onclick = titresOpen;
  $('#exam').onclick = () => go(examIntro);
  $('#flash').onclick = () => go(() => flashView());
  on('#t-wire', () => go(wireList));
  on('#t-bac', () => go(() => bacHome(home)));
  on('#t-sim', () => go(simHome));
  on('#t-asc', () => go(ascHome));
  on('#t-cwx', () => go(cwxHome));
  on('#t-bul', () => go(() => bulHome(home)));
  on('#t-diag', () => go(diagHome));
  on('#t-norme', () => go(normeHome));
  on('#t-brain', () => go(brainHome));
  on('#t-zen', () => go(zen));
  on('#t-yt', () => go(lecteur));
  on('#t-ep', () => go(() => epHome(home)));
  on('#t-xp', () => go(() => expertHome(home)));
  on('#t-gest', () => go(() => gestesHome(home)));
  on('#t-lab', () => go(() => labHome(home)));
  on('#t-cons', () => go(consHome));
  on('#t-devis', () => go(devis));
  on('#t-tab', () => go(tabHome));
  on('#t-sym', () => go(symView));
  on('#t-calc', () =>
    go(() =>
      play(
        genItems(
          MODS.flatMap(m => allGens(m)),
          10
        ),
        { title: "Calculs à l'infini", c: '#00838f', back: home }
      )
    )
  );
  on('#t-errs', () => {
    if (!workList(ALL).length) return toast("Aucune erreur à retravailler pour l'instant !");
    playWork(ALL, { title: 'Mes erreurs', c: '#d32f2f', back: home });
  });
  on('#bkf', backupFile);
  proDecorateHome();
  on('#rsf', restoreFile);
  on('#t-search', () => go(() => searchView(home)));
  on('#t-bilan', () => go(() => bilan(home)));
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
