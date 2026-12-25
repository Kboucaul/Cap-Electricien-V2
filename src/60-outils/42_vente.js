/**
 * Version « vente » : découverte gratuite + déblocage par code
 *
 * VENTE est fixé par build.py : false pour l'app normale (tout est ouvert),
 * true pour la version publiée dans vente/ (mode découverte).
 * Un code s'achète hors de l'app (lien VENTE_LIEN) ; l'app ne connaît que
 * l'empreinte des codes valides (PRO_HASHES, généré par outils/codes.py).
 */

// ---------- À personnaliser ----------
const VENTE_PRIX = ''; // ex. '14,90 €' (vide = pas de prix affiché)
const VENTE_LIEN = ''; // ex. lien Stripe, Gumroad, Lydia… (vide = « contacte le vendeur »)
const VENTE_CONTACT = 'le vendeur du Cahier'; // affiché quand il n'y a pas encore de lien d'achat

// Ce qui reste ouvert dans la version découverte
const FREE = {
  modules: 4, // les 4 premiers modules du programme pro
  asc: 50, // les 50 premières questions de l'Ascension
  wiring: 3, // les 3 premiers montages de câblage
  bulLevels: 10, // les 10 premiers niveaux du monde 1 des Bulles
  diagLevel: 1 // le niveau Facile du Diagnostic express
};
// Ateliers fermés en découverte : id du bouton d'accueil → nom affiché
const PRO_TOOLS = {
  't-lab': 'le labo 3D',
  'x-full': 'le CAP blanc complet',
  'x-ep1': 'les épreuves pratiques',
  'x-ep2': 'les épreuves pratiques',
  'x-ep3': 'les épreuves pratiques',
  'x-pro': "l'examen blanc",
  'x-w-pse': 'les écrits blancs',
  'x-w-mat': 'les écrits blancs',
  'x-w-gen': 'les écrits blancs',
  'x-w-tec': 'les écrits blancs',
  't-jury': 'les questions du jury',
  't-xp': 'le niveau Expert',
  't-gest': 'les gestes du métier',
  't-pass': 'les gestes du métier',
  't-rj': 'les gestes du métier',
  't-bac': 'le bac à sable',
  't-tab': "l'atelier tableau",
  't-sim': 'le simulateur de dépannage',
  't-sos': 'SOS Dépannage',
  't-bo': 'le grand jeu Ma boîte',
  't-rf': 'la refonte de tableaux',
  't-rn': "l'atelier rénovation",
  't-jo': 'les journées de terrain',
  't-ce': 'les cas d’école',
  't-norme': "l'atelier NF C 15-100 en 3D",
  't-cons': "l'atelier consignation",
  't-devis': "l'atelier devis"
};

IC.lock = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
const PEPPER = 'cahier-elec-v1:';

const isPro = () => {
  if (!VENTE || (S.pro && PRO_HASHES.has(S.pro.h))) return true;
  try {
    return compteVip(); // version complète liée au compte (44_compte.js)
  } catch (e) {
    return false;
  }
};
const normCode = s =>
  String(s || '')
    .toUpperCase()
    .replace(/^CAP/, '')
    .replace(/[^0-9A-Z]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');

async function codeHash(c12) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(PEPPER + c12));
  return [...new Uint8Array(buf)]
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 16);
}

/** Essaie un code ; renvoie true s'il débloque la version complète. */
async function tryCode(raw) {
  const c = normCode(raw);
  if (c.length !== 12) return false;
  let h;
  try {
    h = await codeHash(c);
  } catch (e) {
    toast('Vérification impossible sur cet appareil.');
    return false;
  }
  if (!PRO_HASHES.has(h)) return false;
  S.pro = { h, at: today() };
  save();
  return true;
}

// ---------- Écran de déblocage ----------
function proScreen(back = home, what = '') {
  const n = MODS.length,
    nDiag = DCASES.length;
  app.innerHTML = `<div class="wrap" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead pro-h"><h2>${ic('lock')} Version complète</h2><p style="margin:6px 0 0;font-weight:700">${what ? `Pour ouvrir ${esc(what)}, débloque la version complète du Cahier.` : 'Tu utilises la version découverte du Cahier.'}${VENTE_PRIX ? ` Une seule fois ${esc(VENTE_PRIX)}, pour toujours.` : ''}</p></header>
 <div class="note pro-list"><b>Ce que débloque ton code</b><ul class="chk">
  <li>Les ${n} modules du programme, avec cours et exercices corrigés</li>
  <li>L'Ascension complète : ${ASC_TARGET} questions</li>
  <li>L'examen blanc noté sur 20</li>
  <li>Tous les montages de l'atelier de câblage et le dépannage sur platine</li>
  <li>Les ${nDiag} pannes du Diagnostic express, du niveau Facile à Expert</li>
  <li>Les 400 niveaux de Bulles de mots</li>
  <li>Les ateliers tableau, simulateur de dépannage, NF C 15-100 en 3D, consignation et devis</li>
  <li>« Ma boîte », la carrière complète de salarié à patron, et ${FILMS.length} interventions filmées</li>
  <li>La partie Examens : 100 sujets EP1, EP2, EP3, écrits et questions du jury, le niveau Expert et les gestes du métier</li>
  <li>Le labo 3D : appareils ouverts, mise en service, jeu d'évasion</li></ul></div>
 <div class="card pro-code"><label class="mlab" for="pcode">J'ai un code</label>
  <input id="pcode" placeholder="CAP-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false">
  <button class="btn y" id="pgo">Débloquer</button><div id="pmsg"></div></div>
 ${VENTE_LIEN ? `<a class="btn main pro-buy" href="${esc(VENTE_LIEN)}" target="_blank" rel="noopener">Acheter un code${VENTE_PRIX ? ' · ' + esc(VENTE_PRIX) : ''}</a>` : `<p class="muted" style="margin-top:10px">Pour obtenir un code, contacte ${esc(VENTE_CONTACT)}.</p>`}
 <p class="muted" style="margin-top:10px">Ta progression est gardée : rien n'est perdu en débloquant.</p>
 ${compteOn() && !C.uid ? `<p class="muted">Version complète déjà liée à ton compte ? <button class="clink" id="plog">Connecte-toi</button></p>` : ''}</div>`;
  $('#bk').onclick = () => go(back);
  cOn('#plog', () => go(() => compteScreen(() => proScreen(back, what))));
  const run = async () => {
    const ok = await tryCode($('#pcode').value);
    if (ok) {
      topbar();
      $('#pmsg').innerHTML = `<div class="fb ok">Version complète débloquée. Bonnes révisions !</div>`;
      setTimeout(() => go(back), 1200);
    } else
      $('#pmsg').innerHTML =
        `<div class="fb ko">Ce code n'est pas valide. Vérifie les caractères (le 0 et le O, le 1 et le I sont acceptés indifféremment).</div>`;
  };
  $('#pgo').onclick = run;
  $('#pcode').onkeydown = e => e.key === 'Enter' && run();
}

/** Remplace l'action d'un bouton par l'écran de déblocage et ajoute un cadenas. */
function lockBtn(b, what, back = home) {
  if (!b) return;
  b.classList.add('locked');
  if (!b.querySelector('.lk'))
    b.insertAdjacentHTML('beforeend', `<span class="lk" aria-label="Version complète">${ic('lock')}</span>`);
  b.disabled = false;
  b.onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    go(() => proScreen(back, what));
  };
}

// ---------- Accueil : bandeau et verrous ----------
function proDecorateHome() {
  if (isPro()) return;
  const tabs = $('.htabs');
  if (tabs && !$('.pro-band'))
    tabs.insertAdjacentHTML(
      'afterend',
      `<button class="pro-band" id="pband">${ic('lock')}<span><b>Version découverte</b><small>4 modules, les premiers niveaux de chaque jeu. Touche pour débloquer tout le Cahier.</small></span></button>`
    );
  const pb = $('#pband');
  if (pb) pb.onclick = () => go(() => proScreen(home));
  for (const id in PRO_TOOLS) lockBtn($('#' + id), PRO_TOOLS[id]);
  const free = ORDER.slice(0, FREE.modules);
  $$('[data-m]').forEach(b => {
    if (!free.includes(b.dataset.m)) lockBtn(b, 'ce module');
  });
}

// ---------- Verrous à l'entrée des pages (aucun chemin ne les contourne) ----------
if (VENTE) {
  const gate = (name, what, ok = () => false) => {
    const f = window[name];
    if (typeof f !== 'function') return;
    window[name] = function (...a) {
      if (isPro() || ok(...a)) return f.apply(this, a);
      proScreen(home, what);
    };
  };
  gate('examIntro', "l'examen blanc");
  gate('tabHome', "l'atelier tableau");
  gate('bacHome', 'le bac à sable');
  gate('boiteHome', 'le grand jeu Ma boîte');
  gate('rfHome', 'la refonte de tableaux');
  gate('rnHome', "l'atelier rénovation");
  gate('joHome', 'les journées de terrain');
  gate('paSeance', 'les parcours guidés');
  gate('paTest', 'les parcours guidés');
  gate('gfEpreuve', 'la grande épreuve');
  gate('paRang', 'les parcours guidés');
  gate('simHome', 'le simulateur de dépannage');
  gate('normeHome', "l'atelier NF C 15-100 en 3D");
  gate('labHome', 'le labo 3D');
  gate('epSujet', 'les épreuves pratiques');
  gate('epCopie', 'les épreuves pratiques');
  gate('capBlanc', 'le CAP blanc complet');
  gate('ecrit', 'les écrits blancs');
  gate('juryHome', 'les questions du jury');
  gate('expertHome', 'le niveau Expert');
  gate('gestesHome', 'les gestes du métier');
  gate('passView', 'les gestes du métier');
  gate('rjView', 'les gestes du métier');
  gate('consHome', "l'atelier consignation");
  gate('devis', "l'atelier devis");
  gate('platine', 'le dépannage sur platine');
  gate('modView', 'ce module', id => ORDER.slice(0, FREE.modules).includes(id));
}
