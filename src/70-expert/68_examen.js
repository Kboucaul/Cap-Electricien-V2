/**
 * Onglet Examen
 *
 * Tout l'examen au même endroit : CAP blanc complet, épreuves pratiques par sujets numérotés, écrits,
 * questions du jury, jour J, résultats. L'onglet est affiché par home() (30d_accueil.js).
 */

/** Ouvre l'accueil sur « Cours et examens », partie Examens (voir HT_VERS, 30c). */
function examTab() {
  S.htab = 'exam';
  home();
}

// Écrits d'entraînement : [nom, durée ici (min), nombre de questions, précision, exercices]
const EXW = {
  pse: [
    'Prévention, santé, environnement',
    25,
    20,
    'à l’examen : 1 h, comptée dans l’EP1',
    () => MODS.find(m => m.id === 'pse').ex
  ],
  mat: [
    'Mathématiques et physique-chimie',
    40,
    15,
    'à l’examen : 2 h, coefficient 2',
    () => MODS.find(m => m.id === 'maths').ex
  ],
  gen: [
    'Français, histoire-géo, EMC, anglais',
    25,
    20,
    'révision des repères ; les vraies épreuves sont rédigées et orales',
    () => MODS.find(m => m.id === 'general').ex
  ],
  tec: [
    'Technologie du métier',
    35,
    25,
    'sections, protections, mesures, moteurs, chantier',
    () => XPB.flatMap(d => d.ex)
  ]
};
function ecrit(k) {
  const [n, min, nb, , src] = EXW[k];
  let L = shuf(src().filter(e => ['qcm', 'vf', 'trou', 'err', 'num', 'ord'].includes(e.k)));
  if (k === 'mat') {
    // moitié calculs
    const num = L.filter(e => e.k === 'num');
    L = [...num.slice(0, 8), ...L.filter(e => e.k !== 'num')];
  }
  L = shuf(L.slice(0, nb));
  play(L, {
    title: n,
    c: '#1d2b4f',
    timer: min * 60,
    back: examTab,
    onEnd: res => {
      const s = xS(),
        note = rd((res.filter(Boolean).length / L.length) * 20, 1);
      (s.ecr || (s.ecr = [])).push({ k, n: note, d: today() });
      if (s.ecr.length > 40) s.ecr.shift();
      save();
      const ko = L.filter((e, i) => !res[i]);
      app.innerHTML = `<div class="wrap l3 xp"><div class="l3-panel" style="margin-top:20px"><div class="l3-end"><div class="l3-stars">${starsH(note >= 16 ? 3 : note >= 12 ? 2 : note >= 10 ? 1 : 0)}</div><h3>${fr(note, 1)} / 20</h3><p>${n} · ${res.filter(Boolean).length} bonnes réponses sur ${L.length}</p></div>
 ${ko.length ? `<div class="l3-lbl">À revoir</div>${ko.map(e => `<details class="l3-ret"><summary>${esc(exTitle(e))}</summary><div class="fb ko">${explainHTML(e, false, '')}</div></details>`).join('')}` : ''}
 <div class="l3-row"><button class="btn y" id="xa">Recommencer, autres questions</button><button class="btn" id="xb">Examen</button></div></div></div>`;
      $('#xa').onclick = () => go(() => ecrit(k));
      $('#xb').onclick = () => go(examTab);
      scrollTo(0, 0);
    }
  });
}

// ---------- CAP blanc complet : EP1 + EP2 + EP3 tirés au sort, moyenne avec les vrais coefficients ----------
function capNew() {
  const s = xS();
  s.full = {
    d: today(),
    num: Object.fromEntries(Object.keys(EPD).map(k => [k, 1 + Math.floor(Math.random() * AN_N[k])])),
    n: {}
  };
  save();
}
const capMoy = f => rd(Object.keys(EPD).reduce((a, k) => a + (f.n[k] || 0) * EPD[k].coef, 0) / 13, 2);
function capBlanc() {
  const s = xS();
  if (!s.full) capNew();
  const f = s.full,
    K = Object.keys(EPD),
    nx = K.find(k => f.n[k] == null),
    moy = capMoy(f);
  if (!nx && !f.ok) {
    f.ok = true;
    (s.caps || (s.caps = [])).push({ d: today(), n: moy, e: f.n });
    if (s.caps.length > 20) s.caps.shift();
    bump(moy >= 10, moy >= 10 ? 100 : 30);
  }
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Examen</button><h2 class="l3-t">CAP blanc complet</h2><p class="l3-sub">Trois sujets tirés au sort, à passer dans l’ordre. Tu peux faire une épreuve par jour : ta progression est gardée.</p>
 ${!nx ? `<div class="l3-end" style="margin-top:14px"><div class="l3-stars">${starsH(moy >= 16 ? 3 : moy >= 12 ? 2 : moy >= 10 ? 1 : 0)}</div><h3>${fr(moy)} / 20</h3><p>${moy >= 10 ? '<b class="ok">Partie professionnelle validée</b> dans cette simulation.' : '<b class="ko">En dessous de 10 : à repasser.</b>'}<br>Il faut 10/20 de moyenne aux épreuves professionnelles, et 10/20 de moyenne générale.</p></div>` : ''}
 <div class="l3-panel">${K.map(k => {
   const v = f.n[k],
     sj = anSujet(k, f.num[k]);
   return `<div class="xp-full ${v != null ? 'fini' : k === nx ? 'now' : ''}" style="--c:${EPD[k].c}"><i>${k.toUpperCase()}</i><span><b>${esc(sj.n)}</b><small>sujet n° ${f.num[k]} · coefficient ${EPD[k].coef} · ${EPD[k].min} min</small></span><em>${v != null ? fr(v, 1) + '/20' : k === nx ? 'à passer' : ''}</em></div>`;
 }).join('')}
 ${nx ? `<button class="btn y" id="cn">${EPC && EPC.full && EPC.k === nx ? 'Reprendre' : 'Commencer'} l’${nx.toUpperCase()}</button>` : ''}<button class="btn ${nx ? 'ghost' : 'y'}" id="cr">${nx ? 'Tirer trois autres sujets' : 'Nouveau CAP blanc'}</button></div></div>`;
  $('#bk').onclick = () => go(examTab);
  if ($('#cn'))
    $('#cn').onclick = () => (EPC && EPC.full && EPC.k === nx ? go(epCopie) : epStart(nx, f.num[nx], true));
  $('#cr').onclick = () => {
    if (EPC && EPC.full) {
      EPC = null;
      epSave();
    }
    capNew();
    go(capBlanc);
  };
}

function examTabHtml() {
  epRestore();
  const s = xS(),
    A = s.ann || {},
    H = s.hist,
    of = k => Object.keys(A).filter(x => x.startsWith(k + '-')),
    best = k => of(k).reduce((m, x) => Math.max(m, A[x]), -1),
    co = {};
  Object.keys(EPD).forEach(k => {
    const l = H.filter(x => x.k === k).slice(-1)[0];
    if (l) Object.assign(co, l.co);
  });
  const lastE = k => (s.ecr || []).filter(x => x.k === k).slice(-1)[0],
    f = s.full,
    nf = f ? Object.keys(f.n).length : 0,
    R = [
      ...H.map(x => ({ d: x.d, t: `${x.k.toUpperCase()}${x.num ? ' n° ' + x.num : ''} · ${x.sj}`, n: x.n })),
      ...(s.ecr || []).map(x => ({ d: x.d, t: 'Écrit · ' + EXW[x.k][0], n: x.n })),
      ...S.exams.map(x => ({ d: x.d, t: 'Écrit · Tout le programme pro', n: x.s })),
      ...(s.caps || []).map(x => ({ d: x.d, t: 'CAP blanc complet', n: x.n }))
    ]
      .sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0))
      .slice(0, 12);
  return `<div class="xp">${EPC ? `<button class="btn y" id="x-rep" style="margin-top:16px">Reprendre ma copie : ${esc(EPD[EPC.k].n)}</button>` : ''}
 <h2 class="sec">Passer l’examen <small>${AN_N.ep1 + AN_N.ep2 + AN_N.ep3} sujets d’entraînement numérotés, notés sur 20</small></h2>
 <div class="tools">
  <button class="tool ep-t" id="x-full">${ic('trophy')}<span>CAP blanc complet<small>${f && nf < 3 ? `en cours : ${nf} épreuve${nf > 1 ? 's' : ''} sur 3 passée${nf > 1 ? 's' : ''}` : 'EP1 + EP2 + EP3 tirés au sort, moyenne avec les vrais coefficients'}</small></span></button>
  ${Object.entries(EPD)
    .map(
      ([k, e]) =>
        `<button class="tool" id="x-${k}">${ic(e.i)}<span>${e.n}<small>${AN_N[k]} sujets · coef. ${e.coef} · ${of(k).length ? `${of(k).length} passé${of(k).length > 1 ? 's' : ''}, meilleure note ${fr(best(k), 1)}/20` : 'aucun passé'}</small></span></button>`
    )
    .join('')}
 </div>
 <h2 class="sec">Les questions du jury <small>à l’oral, pendant la pratique</small></h2>
 <div class="tools"><button class="tool" id="t-jury">${ic('phone')}<span>${JQ.length} questions et leurs réponses<small>oral simulé, réponses modèles, points attendus · ${jOk(JQ)} maîtrisées</small></span></button></div>
 <h2 class="sec">Les écrits <small>chronométrés</small></h2>
 <div class="tools">
  <button class="tool" id="x-pro">${ic('exam')}<span>Tout le programme pro<small>20 questions, 30 minutes${S.exams.length ? ` · dernière note ${fr(S.exams.slice(-1)[0].s, 1)}/20` : ''}</small></span></button>
  ${Object.entries(EXW)
    .map(
      ([k, w]) =>
        `<button class="tool" id="x-w-${k}">${ic('book')}<span>${w[0]}<small>${w[2]} questions, ${w[1]} minutes · ${w[3]}${lastE(k) ? ` · dernière note ${fr(lastE(k).n, 1)}/20` : ''}</small></span></button>`
    )
    .join('')}
 </div>
 ${
   R.length
     ? `<h2 class="sec">Mes résultats</h2><div class="xp-res">${R.map(x => `<div><small>${esc(x.d.split('-').reverse().slice(0, 2).join('/'))}</small><span>${esc(x.t)}</span><b class="${x.n >= 10 ? 'ok' : 'ko'}">${fr(x.n, 1)}/20</b></div>`).join('')}</div>${
         Object.keys(co).length
           ? `<h3 class="cab-h">Mes compétences, aux dernières épreuves</h3><div class="xp-co">${Object.entries(
               co
             )
               .map(
                 ([c, v]) =>
                   `<div><span><b>${c}</b> ${esc(CO_N[c] || 'Prévention, santé, environnement')}</span><span class="bar"><i style="width:${Math.max(2, Math.round(v * 100))}%"></i></span><b>${Math.round(v * 100)} %</b></div>`
               )
               .join('')}</div>`
           : ''
       }`
     : ''
 }
 <h2 class="sec">Le jour J</h2>
 <details class="l3-ret"><summary>Ce que j’apporte</summary><ul><li>Convocation et pièce d’identité.</li><li>Blouse ou tenue en coton et chaussures de sécurité.</li><li>Tournevis isolés 1 000 V (plats et cruciformes), pinces coupante, à bec et à dénuder, couteau d’électricien.</li><li>Mètre, réglet, niveau, pointe à tracer ou crayon.</li><li>Calculatrice autorisée : mode examen ou « collège ».</li></ul><p class="l3-note">D’après une liste de l’académie d’Aix-Marseille (session 2023). <b>Ta convocation fait foi</b> : chaque centre a la sienne.</p></details>
 <details class="l3-ret"><summary>Comment je gère mon temps en EP1</summary><ul><li><b>Première heure :</b> lire tout le dossier, surligner, vérifier le matériel et noter ce qui manque.</li><li><b>Ensuite :</b> tracer l’implantation, puis poser supports, conduits et tableau.</li><li><b>Le cœur de la journée :</b> tirer, raccorder et repérer circuit par circuit.</li><li><b>La dernière heure et demie :</b> autocontrôle hors tension, corrections, rangement, puis essais avec l’accord du jury.</li></ul><p class="l3-note">Repère d’organisation, à adapter à ton sujet.</p></details>
 <details class="l3-ret"><summary>Les erreurs qui coûtent très cher</summary><ul><li>Mettre sous tension sans l’accord de l’examinateur.</li><li>Travailler sans VAT ou sans EPI.</li><li>Oublier ou couper un conducteur de terre.</li><li>Utiliser le vert-jaune ou le bleu pour autre chose.</li><li>Ne pas finir : fais d’abord fonctionner un circuit complet, puis passe au suivant.</li><li>Laisser un poste en désordre et des déchets mélangés.</li></ul></details>
 <details class="l3-ret"><summary>Voir de vrais sujets</summary><p>Pour comparer avec de vrais documents d’examen :</p><ul><li><a href="https://sti.ac-amiens.fr/CAP-ELECTRICIEN.html" target="_blank" rel="noopener">Exemples EP1, EP2 et EP3 d’un lycée</a> (académie d’Amiens)</li><li><a href="https://pedagogie.ac-lille.fr/gelp/wp-content/uploads/sites/54/2023/04/MdS_CAP_EP2.pdf" target="_blank" rel="noopener">Un sujet EP2 « Maison de santé »</a> (académie de Lille, PDF)</li><li><a href="https://capelectricien.fr/annales-sujets-et-corriges" target="_blank" rel="noopener">Annales par matière</a> (site privé, une partie demande une inscription)</li></ul></details>
 <h2 class="sec">L'examen en bref</h2>
 <div class="note">
  <div class="scroll"><table><thead><tr><th>Épreuve</th><th>Coef.</th><th>En candidat libre (ponctuel)</th></tr></thead><tbody>
  <tr><td><b>EP1</b> Réalisation d'une installation (dont PSE)</td><td>7 (dont 1 PSE)</td><td>écrit et pratique, 9 h dont 1 h de PSE</td></tr>
  <tr><td><b>EP2</b> Mise en service d'une installation</td><td>4</td><td>pratique, 2 h</td></tr>
  <tr><td><b>EP3</b> Maintenance d'une installation</td><td>2</td><td>pratique, 2 h</td></tr>
  <tr><td>Français, histoire-géographie, EMC</td><td>3</td><td>écrit et oral, 2 h 15</td></tr>
  <tr><td>Mathématiques - physique-chimie</td><td>2</td><td>écrit, 2 h</td></tr>
  <tr><td>EPS · Langue vivante</td><td>1 · 1</td><td>selon ta situation</td></tr>
  </tbody></table></div>
  <p style="margin:10px 0 0">Pour avoir le CAP : au moins <b>10/20 de moyenne générale</b> et <b>10/20 de moyenne aux épreuves professionnelles</b>. Si tu as déjà un diplôme (CAP, BEP, bac…), tu peux être dispensé des matières générales : vérifie-le au moment de ton inscription. Les modalités exactes figurent sur ta convocation.</p>
 </div>
 <p class="l3-note" style="margin-top:12px">Les ${AN_N.ep1 + AN_N.ep2 + AN_N.ep3} sujets sont des entraînements écrits pour ce cahier d’après le référentiel ; ce ne sont pas des annales officielles. Les durées sont raccourcies et la pratique se fait à l’écran.</p></div>`;
}
function examTabBind(on) {
  on('#x-rep', () => go(epCopie));
  const pre = (id, n, f) => on('#' + id, () => presente(id, () => go(f), home, { n }));
  pre('x-full', 'CAP blanc complet', capBlanc);
  pre('x-ep1', 'Épreuve EP1 : réaliser une installation', () => epSujet('ep1'));
  pre('x-ep2', 'Épreuve EP2 : mettre en service', () => epSujet('ep2'));
  pre('x-ep3', 'Épreuve EP3 : maintenance', () => epSujet('ep3'));
  pre('t-jury', 'Les questions du jury', () => juryHome());
  pre('x-pro', 'Tout le programme pro', examIntro);
  Object.keys(EXW).forEach(k => pre('x-w-' + k, EXW[k][0], () => ecrit(k)));
}
