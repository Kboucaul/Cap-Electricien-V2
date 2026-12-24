/**
 * Rappel de cours pendant les exercices
 *
 * Dans chaque correction, un bouton « Revoir ce point du cours » ouvre, sans quitter la partie,
 * le passage du cours concerné (la section du chapitre, le paragraphe trouvé surligné).
 * Le passage est choisi par courseFor() (31b_explain.js) ; à défaut, tout le cours du chapitre.
 */

// texte d'un titre tel que l'index du cours le range (voir cIdx)
const crH = ln =>
  ln
    .replace(/^#+\s*/, '')
    .replace(/^\d+\.\s*/, '')
    .replace(/\*/g, '');
// markdown de la section dont le titre est h (jusqu'au titre suivant de même niveau ou plus haut)
function courseSection(m, h) {
  const lines = m.cours.split('\n'),
    i = lines.findIndex(l => l.trim().startsWith('#') && crH(l.trim()) === h);
  if (i < 0) return m.cours;
  const lvl = lines[i].trim().match(/^#+/)[0].length;
  let j = i + 1;
  while (
    j < lines.length &&
    !(lines[j].trim().startsWith('#') && lines[j].trim().match(/^#+/)[0].length <= lvl)
  )
    j++;
  return lines.slice(i, j).join('\n');
}
function openCourse(mid, h, txt) {
  const m = MODS.find(x => x.id === mid);
  if (!m) return;
  let el = document.getElementById('csheet');
  if (!el) {
    el = document.createElement('div');
    el.id = 'csheet';
    el.className = 'csheet';
    document.body.append(el);
  }
  el.innerHTML = `<div class="csheet-in" style="--c:${m.col}" role="dialog" aria-label="Rappel de cours"><div class="csheet-h"><span>${ic('book')}<small>Rappel de cours · ${esc(m.t)}</small></span><button id="csx" aria-label="Fermer">${ic('x')}</button></div><article class="cours">${md(h ? courseSection(m, h) : m.cours, FIGS[m.id])}</article><div class="csheet-f"><button class="btn y" id="csok">J'ai compris, je reprends</button></div></div>`;
  el.hidden = false;
  const close = () => (el.hidden = true);
  el.querySelector('#csx').onclick = close;
  el.querySelector('#csok').onclick = close;
  el.onclick = e => {
    if (e.target === el) close();
  };
  // surligne le paragraphe trouvé
  if (txt) {
    const probe = nrm(txt).replace(/\s+/g, ' ').slice(0, 30);
    const hit = [
      ...el.querySelectorAll('.cours p,.cours li,.cours tr,.cours .key,.cours .warn,.cours .fx')
    ].find(x => nrm(x.textContent).replace(/\s+/g, ' ').includes(probe));
    if (hit) {
      hit.classList.add('found');
      setTimeout(() => hit.scrollIntoView({ block: 'center', behavior: 'smooth' }), 80);
    }
  }
}
// un seul écouteur pour tous les boutons de rappel (les corrections sont recréées à chaque exercice)
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.tocours');
  if (!b || b.dataset.anv) return;
  e.preventDefault();
  openCourse(b.dataset.cm, b.dataset.ch, b.dataset.ct);
});
