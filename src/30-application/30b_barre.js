/**
 * Barre du haut
 *
 * En-tête collant : mini-avatar, série de jours, XP ; toast et navigation go().
 */

function topbar() {
  const [l, t] = level();
  $('#stats').innerHTML =
    `<button class="stat avmini" id="avb" aria-label="Ma photo">${avatarSvg(null, 34)}</button><span class="stat" title="Série de jours">${ic('flame')} ${S.streak || 0} j</span><button class="stat xpb" id="xpb" title="${esc(t)} · mes titres" aria-label="${S.xp} XP, ${esc(t)} : voir mes titres">${ic('bolt')} ${S.xp} XP</button><button class="stat lv" id="lvb" title="${esc(t)}" aria-label="Niveau ${l}, ${esc(t)}">${level()[2]} Niv. ${l}</button><button class="stat calcb" id="carb" aria-label="Carnet : le cours et mes notes" title="Carnet : le cours et mes notes">${ic('book')}</button><button class="stat calcb" id="calcb" aria-label="Calculatrice" title="Calculatrice">${ic('calc')}</button>`;
  const ab = $('#avb');
  if (ab) ab.onclick = () => go(() => avatarEditor(home));
  $('#calcb').onclick = () => calcOpen();
  $('#xpb').onclick = $('#lvb').onclick = () => titresOpen();
  $('#carb').onclick = () => carnetOpen();
}
function toast(m) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = m;
  document.body.append(t);
  setTimeout(() => t.remove(), 2200);
}
// chaque changement d'écran incrémente GO_N (le carnet sait ainsi si son contexte est encore à l'écran)
let GO_N = 0;
const go = f => {
  GO_N++;
  window.scrollTo(0, 0);
  f();
};
