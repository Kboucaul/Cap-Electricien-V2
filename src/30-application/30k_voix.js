/**
 * Lecture à voix haute (synthèse vocale du téléphone)
 *
 * voix(texte, { bouton, fin, debit, ton }) lit en français et anime le bouton ; un second appui arrête.
 * Précautions pour iPhone : pas de cancel() juste avant speak() (la phrase serait avalée), on garde une référence
 * à la phrase en cours, on lit par morceaux courts, et on prévient si rien ne démarre (mode silencieux).
 */
const VOX = { u: null, n: 0, btn: null };
const voixOk = () => 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
function voixFr() {
  const V = (speechSynthesis.getVoices() || []).filter(v => /^fr/i.test(v.lang));
  const best = v =>
    (/amélie|audrey|thomas|aurélie|premium|enhanced|améliorée|google/i.test(v.name) ? 2 : 0) +
    (/fr[-_]FR/i.test(v.lang) ? 1 : 0);
  return V.sort((a, b) => best(b) - best(a))[0] || null;
}
if (voixOk())
  try {
    speechSynthesis.getVoices(); // iOS et Chrome chargent les voix à la première demande
    speechSynthesis.onvoiceschanged = () => {};
  } catch (e) {}
function voixBtn(b) {
  VOX.btn = b;
  b.dataset.txt = b.innerHTML;
  b.innerHTML = '<span class="vx"><i></i><i></i><i></i></span> Arrêter';
  b.classList.add('parle');
}
function voixStop() {
  audioStop();
  VOX.n++;
  VOX.u = null;
  if (VOX.btn) {
    VOX.btn.classList.remove('parle');
    if (VOX.btn.dataset.txt) VOX.btn.innerHTML = VOX.btn.dataset.txt;
    VOX.btn = null;
  }
  try {
    if (voixOk() && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
  } catch (e) {}
}
/** Ce qui se lit mal : symboles et unités, dits en toutes lettres. */
const voixTxt = t =>
  String(t)
    .replace(/<[^>]+>/g, ' ')
    .replace(/[«»*_]/g, '')
    .replace(/\(client\)/g, '')
    .replace(/(\d)\s*mA\b/g, '$1 milliampères')
    .replace(/(\d)\s*kWh\b/g, '$1 kilowattheures')
    .replace(/(\d)\s*kW\b/g, '$1 kilowatts')
    .replace(/(\d)\s*mm²/g, '$1 millimètres carrés')
    .replace(/(\d)\s*m²/g, '$1 mètres carrés')
    .replace(/(\d)\s*A\b/g, '$1 ampères')
    .replace(/(\d)\s*V\b/g, '$1 volts')
    .replace(/(\d)\s*W\b/g, '$1 watts')
    .replace(/(\d)\s*Hz\b/g, '$1 hertz')
    .replace(/(\d)\s*MΩ/g, '$1 mégohms')
    .replace(/(\d)\s*Ω/g, '$1 ohms')
    .replace(/(\d)\s*°C/g, '$1 degrés')
    .replace(/×/g, ' fois ')
    .replace(/÷/g, ' divisé par ')
    .replace(/=/g, ' égale ')
    .replace(/→/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
function voix(t, o = {}) {
  // une voix enregistrée existe pour ce texte : bien plus naturelle que celle du téléphone
  if (audioHas(t)) {
    const meme = VOX.btn && VOX.btn === o.bouton;
    voixStop();
    if (meme) return false;
    const id = VOX.n;
    if (o.bouton) voixBtn(o.bouton);
    return audioDit(t, ok => {
      if (id !== VOX.n) return;
      voixStop();
      if (!ok) toast('La voix n’a pas pu se charger. Vérifie ta connexion.');
      if (o.fin) o.fin(ok);
    });
  }
  if (!voixOk()) return (toast('Lecture vocale indisponible sur cet appareil.'), false);
  const meme = VOX.btn && VOX.btn === o.bouton,
    parlait = speechSynthesis.speaking || speechSynthesis.pending;
  voixStop();
  if (meme) return false; // second appui : on arrête
  const id = VOX.n,
    // morceaux d'une phrase ou deux : les longues lectures se coupent toutes seules sur mobile
    L = voixTxt(t)
      .match(/[^.!?;:]+[.!?;:]*\s*/g)
      .reduce(
        (a, s) => (a.length && (a[a.length - 1] + s).length < 170 ? (a[a.length - 1] += s) : a.push(s), a),
        []
      ),
    v = voixFr();
  let i = 0,
    parti = false;
  if (o.bouton) voixBtn(o.bouton);
  const fini = ok => {
    if (id !== VOX.n) return;
    voixStop();
    if (o.fin) o.fin(ok);
  };
  const suite = () => {
    if (id !== VOX.n) return;
    if (i >= L.length) return fini(true);
    const u = (VOX.u = new SpeechSynthesisUtterance(L[i++]));
    u.lang = 'fr-FR';
    if (v) u.voice = v;
    u.rate = o.debit || 1;
    u.pitch = o.ton || 1;
    u.onstart = () => (parti = true);
    u.onend = suite;
    u.onerror = e => (e.error === 'interrupted' || e.error === 'canceled' ? null : fini(false));
    speechSynthesis.speak(u);
    if (speechSynthesis.paused) speechSynthesis.resume();
  };
  if (parlait) setTimeout(suite, 180);
  else suite();
  setTimeout(() => {
    if (id !== VOX.n || parti) return;
    // rien n'a démarré : on relance une fois, puis on explique
    try {
      speechSynthesis.cancel();
    } catch (e) {}
    i = 0;
    setTimeout(suite, 120);
    setTimeout(() => {
      if (id !== VOX.n || parti) return;
      toast('Pas de son ? Désactive le mode silencieux et monte le volume.');
      fini(false);
    }, 2200);
  }, 1600);
  return true;
}
// on se tait dès que l'écran change
addEventListener('pagehide', voixStop);
