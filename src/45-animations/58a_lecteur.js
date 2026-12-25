/**
 * Le cadre commun des animations et des films
 *
 * Tout tient dans l'écran, sans faire défiler : titre, avancement, image, texte, et un seul gros bouton, « Suite ».
 * On avance à son rythme. Le bouton « Auto » enchaîne tout seul (gardé dans S.an.auto).
 */
const lecCadre = o =>
  `<div class="lec ${o.c}" style="${o.st}"><header class="lec-h"><button class="lec-r" id="${o.x}" aria-label="Fermer">${ic('x')}</button><h2>${esc(o.t)}</h2><button class="lec-r" id="${o.v}" aria-label="Lire le texte à voix haute" aria-pressed="${!!o.voix}">${ic(o.voix ? 'son' : 'muet')}</button></header>${o.p}<div class="lec-c">${o.i}<div class="lec-t">${o.tx}</div></div><footer class="lec-b"><button class="lec-r" id="${o.b[0]}" aria-label="Étape précédente">${ic('back')}</button><button class="btn y" id="${o.b[1]}">Suite</button><button class="lec-r" id="${o.b[2]}" aria-label="Enchaîner tout seul">Auto</button></footer></div>`;
/** Enchaîner tout seul ? Sans argument : le choix gardé, sinon non. */
function lecAuto(v) {
  const s = anS();
  if (v !== undefined) {
    s.auto = v;
    save();
  }
  return !!s.auto;
}
function lecBoutons($, [pre, sui, aut], o) {
  $('#' + pre).disabled = !!o.debut;
  $('#' + sui).textContent = o.mot;
  $('#' + sui).classList.toggle('y', !o.doux);
  const a = $('#' + aut);
  a.setAttribute('aria-pressed', !!o.auto);
  a.setAttribute('aria-label', o.auto ? 'Avancer moi-même' : 'Enchaîner tout seul');
}
/** Le mot du gros bouton, une fois la fin atteinte. */
const lecSortie = (over, t) => (over ? 'Revenir' : paOn() ? 'Continuer' : t);
