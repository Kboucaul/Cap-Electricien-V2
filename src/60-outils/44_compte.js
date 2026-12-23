/**
 * Compte en ligne (facultatif)
 *
 * Connexion par e-mail + mot de passe sur Supabase, par appels HTTP directs (aucune bibliothèque).
 * - progression synchronisée entre appareils (table profils, colonne data) ;
 * - version complète liée au compte (colonne premium, modifiable seulement côté Supabase) ;
 * - mot de passe oublié par e-mail (nécessite un envoi d'e-mails configuré dans Supabase).
 * Tant que COMPTE_URL et COMPTE_CLE sont vides, rien n'apparaît : l'appli reste 100 % locale.
 * Installation côté Supabase : supabase/installation.sql et le README.
 */

// ---------- À personnaliser ----------
const COMPTE_URL = 'https://zrjirhlfhvoojqsuxwcj.supabase.co'; // ex. 'https://abcdefgh.supabase.co'
const COMPTE_CLE = 'sb_publishable_zT3IFEKiVOuIuV9x3Fdy1A_QqSFmYvN'; // clé publique du projet (« publishable » sb_publishable_… ou « anon »)

const CKEY = 'capelec-compte-v1';
const LOCAL_ONLY = ['calc']; // réglages propres à l'appareil, jamais envoyés
// seulement sur le site publié (GitHub Pages) ou en local : pas dans les aperçus (réseau bloqué)
function compteOn() {
  return (
    !!(COMPTE_URL && COMPTE_CLE) && (/github\.io$/.test(location.hostname) || location.protocol === 'file:')
  );
}
var C = {};
try {
  C = JSON.parse(localStorage.getItem(CKEY)) || {};
} catch (e) {}
const cSave = () => {
  try {
    localStorage.setItem(CKEY, JSON.stringify(C));
  } catch (e) {}
};
function compteLinked() {
  return compteOn() && !!C.uid;
}
function compteVip() {
  return compteLinked() && !!C.prem;
}
const cOn = (sel, f) => {
  const el = document.querySelector(sel);
  if (el) el.onclick = f;
};
IC.user = '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>';
IC.cloud = '<path d="M7 18h10a4 4 0 0 0 .6-8 6 6 0 0 0-11.4 1.6A3.2 3.2 0 0 0 7 18z"/>';

// ---------- Appels au serveur ----------
class CErr extends Error {
  constructor(m, st, code) {
    super(m);
    this.st = st;
    this.code = code;
  }
}
async function capi(path, { method = 'GET', body, auth = false, headers = {}, keepalive = false } = {}) {
  const h = { apikey: COMPTE_CLE, 'Content-Type': 'application/json', ...headers };
  if (auth) {
    await cToken();
    h.Authorization = 'Bearer ' + C.at;
  }
  const txt = body ? JSON.stringify(body) : undefined;
  let r;
  try {
    r = await fetch(COMPTE_URL.replace(/\/+$/, '') + path, {
      method,
      headers: h,
      body: txt,
      keepalive: keepalive && txt && txt.length < 60000
    });
  } catch (e) {
    throw new CErr('réseau', 0);
  }
  const t = await r.text();
  let j = null;
  try {
    j = t ? JSON.parse(t) : null;
  } catch (e) {}
  if (!r.ok)
    throw new CErr(
      (j && (j.msg || j.message || j.error_description || j.error)) || 'erreur ' + r.status,
      r.status,
      j && (j.error_code || j.code || j.error)
    );
  return j;
}
function cSession(j) {
  C.at = j.access_token;
  C.rt = j.refresh_token;
  C.exp = Date.now() + (+j.expires_in || 3600) * 1000;
  if (j.user) {
    C.uid = j.user.id;
    C.email = j.user.email;
  }
  delete C.lost;
  cSave();
}
let cRefresh = null;
async function cToken() {
  if (!C.rt) throw new CErr('déconnecté', 401);
  if (C.at && C.exp - Date.now() > 60000) return;
  if (!cRefresh)
    cRefresh = capi('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: { refresh_token: C.rt }
    })
      .then(cSession)
      .catch(e => {
        if (e.st >= 400 && e.st < 500) cLost();
        throw e;
      })
      .finally(() => (cRefresh = null));
  return cRefresh;
}
// session expirée ou révoquée : on garde l'e-mail pour reconnecter vite, la progression reste sur l'appareil
function cLost() {
  C = { email: C.email, lost: true };
  cSave();
  cRefreshUI();
}
// message clair pour chaque erreur connue de Supabase
function cMsg(e) {
  const c = String(e.code || ''),
    m = String(e.message || '').toLowerCase();
  if (e.st === 0) return 'Pas de connexion internet. Réessaie quand tu es en ligne.';
  if (c === 'invalid_credentials' || m.includes('invalid login')) return 'E-mail ou mot de passe incorrect.';
  if (c === 'user_already_exists' || c === 'email_exists' || m.includes('already registered'))
    return 'Un compte existe déjà avec cet e-mail : connecte-toi.';
  if (c === 'weak_password' || m.includes('password should'))
    return 'Mot de passe trop faible : au moins 8 caractères, avec des lettres et des chiffres.';
  if (c === 'email_not_confirmed')
    return "Confirme d'abord ton e-mail avec le lien reçu, puis reconnecte-toi.";
  if (c === 'email_address_invalid' || m.includes('invalid format'))
    return "Cette adresse e-mail n'est pas valide.";
  if (c === 'email_address_not_authorized' || m.includes('not authorized'))
    return "L'envoi des e-mails n'est pas encore activé sur le serveur du Cahier. Réessaie plus tard.";
  if (c === 'signup_disabled') return 'Les inscriptions sont fermées pour le moment.';
  if (c === 'same_password') return "C'est déjà ton mot de passe actuel.";
  if (e.st === 429 || c.includes('rate_limit'))
    return "Trop d'essais d'affilée. Réessaie dans quelques minutes.";
  return 'Le serveur a répondu : ' + e.message;
}

// adresse de retour des liens reçus par e-mail (confirmation, mot de passe oublié)
const cRetour = () => '?redirect_to=' + encodeURIComponent(location.origin + location.pathname);
// bouton « Renvoyer l'e-mail de confirmation »
const cResendHTML = email =>
  `<button type="button" class="clink" id="cresend" data-mail="${esc(email)}">Renvoyer l'e-mail de confirmation</button>`;
function cBindResend() {
  cOn('#cresend', async () => {
    const b = $('#cresend');
    b.disabled = true;
    try {
      await capi('/auth/v1/resend' + cRetour(), {
        method: 'POST',
        body: { type: 'signup', email: b.dataset.mail }
      });
      b.outerHTML = '<p class="cline">E-mail renvoyé. Pense à regarder dans les courriers indésirables.</p>';
    } catch (e) {
      b.outerHTML = `<p class="cline warn">${esc(cMsg(e))}</p>`;
    }
  });
}

// après un changement de mot de passe : on coupe les sessions des autres appareils
// (Supabase le fait déjà côté serveur ; l'appel explicite garantit le résultat)
const CPW_OK =
  'Mot de passe changé. Tes autres appareils sont déconnectés : reconnecte-toi dessus avec le nouveau mot de passe.';
async function cOthersOut() {
  try {
    await capi('/auth/v1/logout?scope=others', { method: 'POST', auth: true });
  } catch (e) {}
}

// ---------- Synchronisation ----------
const cData = () => {
  const d = { ...S };
  LOCAL_ONLY.forEach(k => delete d[k]);
  return d;
};
const cSum = d =>
  `<b>${(d.xp || 0).toLocaleString('fr-FR')} XP</b> · ${Object.keys(d.items || {}).length} exercices travaillés${d.last ? ` · dernier jour : ${new Date(d.last).toLocaleDateString('fr-FR')}` : ''}`;
let cTimer = null,
  cBusy = false,
  cVer = 0,
  cApplying = false,
  cRemote = null; // progression du compte en attente de choix (conflit)

/** Appelée à chaque sauvegarde locale : on envoie quelques secondes plus tard. */
function compteDirty() {
  if (!compteLinked() || cApplying) return;
  cVer++;
  if (!C.dirty) {
    C.dirty = true;
    cSave();
  }
  clearTimeout(cTimer);
  cTimer = setTimeout(() => compteSync(), 4000);
}
async function cPush(keepalive = false) {
  const v = cVer;
  const rows = await capi('/rest/v1/profils?on_conflict=id', {
    method: 'POST',
    auth: true,
    keepalive,
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
    body: { id: C.uid, data: cData() }
  });
  const r = rows && rows[0];
  if (r) {
    C.syncAt = r.maj;
    C.prem = !!r.premium;
  }
  if (cVer === v) C.dirty = false;
  C.last = Date.now();
  cSave();
}
function cApply(r) {
  const keep = {};
  LOCAL_ONLY.forEach(k => S[k] !== undefined && (keep[k] = S[k]));
  S = Object.assign(fresh(), r.data || {}, keep);
  cApplying = true;
  save();
  cApplying = false;
  C.syncAt = r.maj;
  C.dirty = false;
  C.last = Date.now();
  cRemote = null;
  cSave();
  topbar();
}
/** Récupère la progression du compte, l'applique ou envoie celle de l'appareil. */
async function compteSync({ first = false } = {}) {
  if (!compteLinked() || cBusy) return;
  cBusy = true;
  cStatus();
  let applied = false;
  try {
    // la session existe-t-elle encore ? (mot de passe changé ou « déconnecter tous mes appareils » ailleurs)
    try {
      await capi('/auth/v1/user', { auth: true });
    } catch (e) {
      if (e.st === 401 || e.st === 403) {
        cLost();
        return;
      }
      throw e;
    }
    const rows = await capi(`/rest/v1/profils?id=eq.${C.uid}&select=data,maj,premium`, { auth: true });
    const r = rows && rows[0];
    if (r && !!r.premium !== !!C.prem) {
      C.prem = !!r.premium;
      topbar();
    }
    if (!r) await cPush();
    else if (first) {
      const lx = S.xp || 0,
        rx = (r.data && r.data.xp) || 0;
      if (lx < 30 || JSON.stringify(cData()) === JSON.stringify(r.data)) (cApply(r), (applied = lx < rx));
      else if (rx < 30) await cPush();
      else cRemote = r;
    } else if (r.maj === C.syncAt) {
      if (C.dirty) await cPush();
    } else if (!C.dirty) (cApply(r), (applied = true));
    else cRemote = r;
    C.err = null;
  } catch (e) {
    if (C.uid) C.err = e.st === 0 ? 'hors ligne' : cMsg(e);
  } finally {
    cBusy = false;
    cSave();
    cStatus();
  }
  if (applied) toast('Progression récupérée depuis ton compte');
  cRefreshUI(applied);
}
// re-dessine l'accueil ou l'écran du compte s'ils sont affichés (jamais au milieu d'un exercice),
// seulement si ce qu'ils montrent a changé ; sinon on met juste la ligne d'état à jour
function cRefreshUI(full) {
  const changed = () =>
    full ||
    !!C.uid !== !!document.getElementById('cout') ||
    !!cRemote !== !!document.getElementById('cchoose');
  if (document.getElementById('cpage')) {
    if (changed()) compteScreen(cBack);
  } else if (full && document.querySelector('.htabs') && !document.getElementById('cbox')) {
    home();
  } else if (document.querySelector('.htabs') && document.getElementById('cbox')) {
    const linked = !!document.querySelector('#cbox .cstat');
    if (full || linked !== !!C.uid || !!cRemote !== !!document.getElementById('cchoose')) {
      const y = scrollY,
        op = $('#bkbox') && $('#bkbox').open;
      home();
      if (op && $('#bkbox')) $('#bkbox').open = true;
      scrollTo(0, y);
    }
  }
}
function cStatusTxt() {
  if (cRemote) return 'Progression différente sur ton compte : choisis laquelle garder';
  if (cBusy) return 'Synchronisation…';
  if (C.err === 'hors ligne') return C.dirty ? 'Hors ligne : envoi dès le retour du réseau' : 'Hors ligne';
  if (C.err) return 'Synchronisation impossible pour le moment';
  if (C.dirty) return 'Modifications en attente d’envoi';
  if (C.last) {
    const d = new Date(C.last);
    return `Synchronisé ${today(d) === today() ? 'à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : 'le ' + d.toLocaleDateString('fr-FR')}`;
  }
  return 'Pas encore synchronisé';
}
function cStatus() {
  document.querySelectorAll('.cstat').forEach(el => {
    el.textContent = cStatusTxt();
    el.classList.toggle('warn', !!(cRemote || C.err));
  });
}

// ---------- Accueil : bloc « Mon compte » ----------
function compteHome() {
  if (!compteOn()) return '';
  if (!C.uid)
    return `<h2 class="sec">Mon compte</h2><div class="note cbox" id="cbox">
 <p style="margin:0 0 10px">${C.lost ? 'Tu as été déconnecté (mot de passe changé ou session expirée) : reconnecte-toi pour reprendre la synchronisation.' : 'Crée un compte gratuit pour retrouver ta progression sur tous tes appareils, sans fichier ni code à copier.'}</p>
 <button class="btn y" id="cacc">${ic('user')} ${C.lost ? 'Me reconnecter' : 'Se connecter ou créer un compte'}</button></div>`;
  return `<h2 class="sec">Mon compte</h2><div class="note cbox" id="cbox"><div class="crow">
 <span class="cav">${ic('cloud')}</span><span class="cinfo"><b>${esc(C.email || '')}</b><small class="cstat">${esc(cStatusTxt())}</small></span>
 <button class="btn ghost" id="cacc">Gérer</button></div>
 ${cRemote ? `<button class="btn y cchoose" id="cchoose">Choisir quelle progression garder</button>` : ''}</div>`;
}
function compteBind() {
  if (!compteOn()) return;
  const b = document.getElementById('cacc');
  if (b) b.onclick = () => go(() => compteScreen(home));
  const c = document.getElementById('cchoose');
  if (c) c.onclick = () => go(() => compteChoix(home));
}

// ---------- Écran du compte ----------
let cBack = home,
  cTab = 'in';
function compteScreen(back = home, msg = '') {
  cBack = back;
  const vente = VENTE
    ? `<p class="cline">${ic('lock')} ${C.prem ? '<b>Version complète liée à ton compte.</b> Elle s’ouvre sur tous tes appareils.' : isPro() ? 'Version complète débloquée sur cet appareil (par code).' : 'Version découverte.'}</p>`
    : '';
  const prive = `<details class="cpriv"><summary>Ce qui est enregistré</summary><p>Ton adresse e-mail, ton mot de passe (chiffré, personne ne peut le lire) et ta progression dans le Cahier. Rien n'est revendu ni partagé. Tu peux supprimer ton compte à tout moment depuis cet écran : tout est effacé du serveur, ta progression reste seulement sur ton appareil.</p></details>`;
  let body;
  if (C.uid) {
    body = `<div class="card cpanel"><div class="crow"><span class="cav big">${avatarSvg(null, 52)}</span><span class="cinfo"><small>Connecté avec</small><b>${esc(C.email || '')}</b></span></div>
  <p class="cline">${ic('cloud')} <span class="cstat">${esc(cStatusTxt())}</span></p>${vente}
  ${cRemote ? `<button class="btn y" id="cchoose">Choisir quelle progression garder</button>` : `<button class="btn ghost" id="csync">Synchroniser maintenant</button>`}</div>
  <p class="muted">Ta progression s'enregistre toute seule sur ton compte dès que tu as du réseau. Connecte-toi avec le même e-mail sur ton autre téléphone, ta tablette ou un ordinateur pour la retrouver.</p>
  <div class="card cpanel"><b>Mot de passe</b><div id="cpwbox"><button class="btn ghost" id="cpw">Changer mon mot de passe</button></div></div>
  <div class="cacts"><button class="btn ghost" id="cout">Se déconnecter</button><button class="btn ghost" id="call">Déconnecter tous mes appareils</button><button class="btn ghost cdel" id="cdel">Supprimer mon compte</button></div>
  <div id="cmsg">${msg}</div>${prive}`;
  } else {
    const up = cTab === 'up';
    body = `<div class="ctabs"><button class="${up ? '' : 'on'}" data-ct="in">Se connecter</button><button class="${up ? 'on' : ''}" data-ct="up">Créer un compte</button></div>
  <form class="card cpanel cform" id="cform" novalidate>
   ${C.lost && !up ? '<p class="cline warn">Tu as été déconnecté de ce compte : mot de passe changé ou session expirée. Reconnecte-toi, ta progression est toujours sur cet appareil.</p>' : ''}
   <label class="mlab" for="cmail">Adresse e-mail</label><input id="cmail" type="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" value="${esc(C.email || '')}">
   <label class="mlab" for="cpass">Mot de passe${up ? ' <small>(8 caractères minimum)</small>' : ''}</label>
   <div class="cpwrow"><input id="cpass" type="password" autocomplete="${up ? 'new-password' : 'current-password'}"><button type="button" class="btn ghost" id="ceye">Afficher</button></div>
   <button class="btn y" id="cgo" type="submit">${up ? 'Créer mon compte' : 'Me connecter'}</button>
   ${up ? '' : '<button type="button" class="clink" id="cforgot">Mot de passe oublié ?</button>'}
   <div id="cmsg">${msg}</div></form>
  ${up ? `<p class="muted">Le compte est gratuit. Ta progression actuelle sur cet appareil est gardée et envoyée sur ton compte. Si tu as moins de 15 ans, demande l'accord d'un parent avant de créer un compte.</p>` : `<p class="muted">Pas encore de compte ? Touche « Créer un compte » : c'est gratuit et ta progression actuelle est gardée.</p>`}
  ${prive}`;
  }
  app.innerHTML = `<div class="wrap" id="cpage" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>${ic('user')} Mon compte</h2><p style="margin:6px 0 0;font-weight:700">Ta progression à l'abri et sur tous tes appareils.</p></header>${body}</div>`;
  $('#bk').onclick = () => go(back);
  const say = (h, ok) => {
    $('#cmsg').innerHTML = `<div class="fb ${ok ? 'ok' : 'ko'}">${h}</div>`;
    cBindResend();
  };
  cBindResend();
  if (msg)
    setTimeout(() => $('#cmsg') && $('#cmsg').scrollIntoView({ block: 'center', behavior: 'smooth' }), 60);
  if (!C.uid) {
    $$('[data-ct]').forEach(b => (b.onclick = () => ((cTab = b.dataset.ct), compteScreen(back))));
    $('#ceye').onclick = () => {
      const p = $('#cpass');
      p.type = p.type === 'password' ? 'text' : 'password';
      $('#ceye').textContent = p.type === 'password' ? 'Afficher' : 'Masquer';
    };
    $('#cform').onsubmit = async e => {
      e.preventDefault();
      const email = $('#cmail').value.trim().toLowerCase(),
        password = $('#cpass').value,
        up = cTab === 'up';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say("Cette adresse e-mail n'est pas valide.");
      if (up && password.length < 8) return say('Choisis un mot de passe d’au moins 8 caractères.');
      if (!password) return say('Écris ton mot de passe.');
      const g = $('#cgo');
      g.disabled = true;
      g.textContent = up ? 'Création…' : 'Connexion…';
      try {
        const j = up
          ? await capi('/auth/v1/signup' + cRetour(), { method: 'POST', body: { email, password } })
          : await capi('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } });
        if (!j || !j.access_token) {
          C.email = email;
          cSave();
          cTab = 'in';
          return compteScreen(
            back,
            `<div class="fb ok"><b>Compte créé, plus qu'une étape.</b> Un e-mail de confirmation vient de partir vers ${esc(email)}. Ouvre-le et touche le lien qu'il contient, puis reviens ici et connecte-toi. Rien reçu ? Regarde dans les courriers indésirables. ${cResendHTML(email)}</div>`
          );
        }
        const keepEmail = C.email;
        C = {};
        cSession(j);
        if (!C.email) C.email = keepEmail || email;
        cSave();
        compteScreen(back);
        toast(up ? 'Compte créé' : 'Connecté');
        await compteSync({ first: true });
        if (cRemote) go(() => compteChoix(back));
      } catch (er) {
        g.disabled = false;
        g.textContent = up ? 'Créer mon compte' : 'Me connecter';
        say(cMsg(er) + (er.code === 'email_not_confirmed' ? ' ' + cResendHTML(email) : ''));
      }
    };
    cOn('#cforgot', async () => {
      const email = $('#cmail').value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return say('Écris d’abord ton adresse e-mail ci-dessus.');
      try {
        await capi('/auth/v1/recover' + cRetour(), {
          method: 'POST',
          body: { email }
        });
        say(
          `Si un compte existe avec cette adresse, un e-mail vient de partir. Touche le lien qu'il contient : tu pourras choisir un nouveau mot de passe.`,
          true
        );
      } catch (er) {
        say(
          er.st === 0 || er.st === 429
            ? cMsg(er)
            : `La réinitialisation par e-mail n'est pas encore disponible. Contacte ${esc(VENTE_CONTACT)} pour retrouver l'accès à ton compte.`
        );
      }
    });
    return;
  }
  cOn('#csync', async () => {
    await compteSync();
    if (!C.err) toast('Synchronisé');
  });
  cOn('#cchoose', () => go(() => compteChoix(() => compteScreen(back))));
  $('#cpw').onclick = () => {
    $('#cpwbox').innerHTML =
      `<div class="cpwrow"><input id="cnp" type="password" autocomplete="new-password" placeholder="Nouveau mot de passe"><button class="btn y" id="cnpgo">Valider</button></div>`;
    $('#cnp').focus();
    $('#cnpgo').onclick = async () => {
      const p = $('#cnp').value;
      if (p.length < 8) return say('Choisis un mot de passe d’au moins 8 caractères.');
      try {
        await capi('/auth/v1/user', { method: 'PUT', auth: true, body: { password: p } });
        await cOthersOut();
        compteScreen(back, `<div class="fb ok">${CPW_OK}</div>`);
      } catch (er) {
        say(cMsg(er));
      }
    };
  };
  const out = async scope => {
    try {
      if (C.dirty) await cPush();
    } catch (e) {}
    try {
      await capi('/auth/v1/logout' + (scope ? '?scope=' + scope : ''), { method: 'POST', auth: true });
    } catch (e) {}
    C = { email: C.email };
    cRemote = null;
    cSave();
    topbar();
    cTab = 'in';
    compteScreen(
      back,
      `<div class="fb ok">${scope ? 'Tous tes appareils sont déconnectés.' : 'Déconnecté.'} Ta progression reste sur cet appareil.</div>`
    );
  };
  $('#cout').onclick = () => out();
  $('#call').onclick = () => out('global');
  $('#cdel').onclick = () => {
    const b = $('#cdel');
    if (!b.classList.contains('arm')) {
      b.classList.add('arm');
      b.textContent = 'Toucher encore pour tout effacer';
      say(
        'La suppression efface ton compte et la progression enregistrée sur le serveur. Elle reste seulement sur cet appareil. On ne peut pas revenir en arrière.'
      );
      return;
    }
    (async () => {
      try {
        await capi('/rest/v1/rpc/supprimer_mon_compte', { method: 'POST', auth: true, body: {} });
        C = {};
        cRemote = null;
        cSave();
        topbar();
        cTab = 'in';
        compteScreen(
          back,
          '<div class="fb ok">Compte supprimé. Ta progression reste sur cet appareil.</div>'
        );
      } catch (er) {
        say(cMsg(er));
      }
    })();
  };
}

// ---------- Choix en cas de progression différente ----------
function compteChoix(back = home) {
  const r = cRemote;
  if (!r) return go(back);
  const quand = r.maj
    ? new Date(r.maj).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
    : '';
  app.innerHTML = `<div class="wrap" id="cchoix" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Plus tard</button>
 <header class="mhead"><h2>${ic('cloud')} Quelle progression garder ?</h2><p style="margin:6px 0 0;font-weight:700">Cet appareil et ton compte n'ont pas la même progression. Choisis celle que tu veux continuer : l'autre sera remplacée.</p></header>
 <button class="card cpick" id="ckeep"><b>Celle de cet appareil</b><span>${cSum(S)}</span></button>
 <button class="card cpick" id="ctake"><b>Celle de ton compte</b><span>${cSum(r.data || {})}</span>${quand ? `<small>Enregistrée le ${quand}</small>` : ''}</button>
 <p class="muted">En cas de doute, garde celle qui a le plus d'XP. Tu peux aussi enregistrer d'abord un fichier de sauvegarde depuis l'accueil.</p></div>`;
  $('#bk').onclick = () => go(back);
  $('#ckeep').onclick = async () => {
    cRemote = null;
    try {
      await cPush();
      toast('Ta progression a été envoyée sur ton compte');
    } catch (e) {
      toast(cMsg(e));
    }
    go(back);
  };
  $('#ctake').onclick = () => {
    cApply(r);
    toast('Progression du compte récupérée');
    go(back);
  };
}

// ---------- Nouveau mot de passe (retour du lien reçu par e-mail) ----------
function compteNewPass() {
  app.innerHTML = `<div class="wrap" id="cnew" style="--c:#1d2b4f;--on:#fff">
 <header class="mhead"><h2>${ic('user')} Nouveau mot de passe</h2><p style="margin:6px 0 0;font-weight:700">${esc(C.email || '')}</p></header>
 <div class="card cpanel"><label class="mlab" for="cnp">Choisis ton nouveau mot de passe (8 caractères minimum)</label>
 <div class="cpwrow"><input id="cnp" type="password" autocomplete="new-password"><button class="btn y" id="cnpgo">Valider</button></div><div id="cmsg"></div></div></div>`;
  $('#cnpgo').onclick = async () => {
    const p = $('#cnp').value;
    const say = h => ($('#cmsg').innerHTML = `<div class="fb ko">${h}</div>`);
    if (p.length < 8) return say('Choisis un mot de passe d’au moins 8 caractères.');
    try {
      await capi('/auth/v1/user', { method: 'PUT', auth: true, body: { password: p } });
      await cOthersOut();
      toast('Mot de passe changé, autres appareils déconnectés');
      go(() => compteScreen(home));
      compteSync({ first: true }).then(() => cRemote && go(() => compteChoix(home)));
    } catch (er) {
      say(cMsg(er));
    }
  };
}

// ---------- Démarrage ----------
function compteInit() {
  if (!compteOn()) return;
  // retour d'un lien reçu par e-mail (#access_token=…&type=recovery|signup ou #error=…)
  const h = new URLSearchParams(location.hash.replace(/^#/, ''));
  if (h.get('access_token') || h.get('error')) {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {}
    if (h.get('error'))
      toast(
        /expired/.test(h.get('error_code') || '')
          ? 'Ce lien a expiré : redemande un e-mail.'
          : 'Lien invalide.'
      );
    else {
      C = {};
      cSession({
        access_token: h.get('access_token'),
        refresh_token: h.get('refresh_token'),
        expires_in: h.get('expires_in')
      });
      capi('/auth/v1/user', { auth: true })
        .then(u => {
          C.uid = u.id;
          C.email = u.email;
          cSave();
          if (h.get('type') === 'recovery') go(compteNewPass);
          else {
            toast('E-mail confirmé : tu es connecté');
            go(() => compteScreen(home));
            compteSync({ first: true }).then(() => cRemote && go(() => compteChoix(home)));
          }
        })
        .catch(() => {
          C = {};
          cSave();
          toast('Lien invalide ou expiré.');
        });
      return;
    }
  }
  if (C.uid) compteSync();
  document.addEventListener('visibilitychange', () => {
    if (!compteLinked()) return;
    if (document.visibilityState === 'visible') compteSync();
    else if (C.dirty && !cBusy) {
      clearTimeout(cTimer);
      cPush(true).catch(() => {});
    }
  });
  addEventListener('online', () => compteLinked() && compteSync());
}
