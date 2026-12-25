/**
 * Présentations : un écran avant chaque atelier, exercice, épreuve ou jeu lancé seul.
 *
 * À quoi ça ressemble (captures), comment ça se passe, ce que ça fait travailler. Jamais dans un parcours : on y entre directement.
 * « Ne plus me montrer cette page » se garde dans S.pr[id]. Les exercices d'un chapitre ne se présentent qu'une fois.
 */
const preS = () => S.pr || (S.pr = {});
const prImg = (id, n) => `${VENTE ? '../' : ''}img/pres/${id}_${n}.webp`;
/** Présente id, puis lance fn. retour : la page d'où l'on vient. o : { n nom, i icône, une : une seule fois }. */
function presente(id, fn, retour, o = {}) {
  const P = PRES[id];
  if (!P || preS()[id] || paOn()) return fn();
  if (o.une) {
    preS()[id] = 1;
    save();
  }
  const T = TOOLS[id] || {},
    nom = o.n || T.n || '',
    L = Array.from({ length: P.i || 0 }, (_, k) => k + 1);
  app.innerHTML = `<div class="wrap pre"><button class="back" id="bk">${ic('back')} Retour</button>
 <h1>${esc(nom)}</h1><p class="pre-m">${ic('clock')} ${esc(P.m)}</p>
 ${L.length ? `<div class="pre-i${L.length > 1 ? '' : ' un'}">${L.map(k => `<img src="${prImg(id, k)}" alt="Capture d’écran : ${esc(nom)}" width="468" height="816" loading="eager" onerror="this.remove()">`).join('')}</div>` : ''}
 <p class="pre-x">${esc(P.x)}</p>
 <h2>Comment ça se passe</h2><ol>${P.j.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
 <h2>Ce que ça travaille</h2>${P.w ? `<ul class="pre-w">${P.w.map(x => `<li>${ic('check')}${esc(x)}</li>`).join('')}</ul>` : `<p class="pre-0">${ic('coffee')} Rien du tout : c’est juste pour souffler.</p>`}
 ${o.une ? '' : `<label class="pre-c"><input type="checkbox" id="prc"> Ouvrir directement la prochaine fois</label>`}
 <div class="pre-b"><button class="btn y rn-go" id="prg">C’est parti</button></div></div>`;
  $('#bk').onclick = () => go(retour || home);
  $('#prg').onclick = () => {
    const c = $('#prc');
    if (c && c.checked) {
      preS()[id] = 1;
      save();
    }
    fn();
  };
}
