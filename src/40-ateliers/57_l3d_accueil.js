/**
 * Labo 3D — accueil
 *
 * Liste des ateliers du labo, étoiles et récompense quand tout est à 3 étoiles.
 */

const l3Stars = () => {
  const s = l3S();
  return (
    Object.keys(L3_DEV).reduce((n, k) => n + (s.aut[k] || 0), 0) +
    ['choc', 'tri', 'msv', 'esc', 'ch'].reduce((n, k) => n + (s[k].best || 0), 0)
  );
};
const l3Max = () => (Object.keys(L3_DEV).length + 5) * 3;

function labHome(back = home) {
  const s = l3S(),
    me = () => labHome(back),
    n = l3Stars(),
    mx = l3Max();
  l3Load().catch(() => {});
  const card = (k, i, c, t, d, st, extra = '') =>
    `<button class="l3-card" data-l="${k}" style="--c:${c}"><span class="l3-ci">${ic(i)}</span><span><b>${t}</b><small>${d}</small><em>${starsH(st || 0)}${extra}</em></span></button>`;
  app.innerHTML = `<div class="wrap l3"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="l3-hero"><h2>Labo 3D</h2><p>Ouvre les appareils, suis le courant, contrôle une installation, sauve un fournil en panne. Tout tourne sous ton doigt et tout est calculé.</p><div class="l3-xp"><span class="bar"><i style="width:${Math.max(2, Math.round((n / mx) * 100))}%"></i></span><b>${n} / ${mx} étoiles</b></div>${n === mx ? `<p class="l3-win">${ic('trophy')} Génie de l’atelier : tu as tout décroché.</p>` : ''}</header>
 <h3 class="cab-h">Missions de pro</h3><div class="l3-cards">
 ${card('msv', 'check', '#00695c', 'Mise en service', 'Épreuve EP2 : 12 contrôles, 3 défauts cachés, une note sur 20', s.msv.best, s.msv.note != null ? ` record ${s.msv.note}/20` : '')}
 ${card('esc', 'door', '#263238', 'Black-out au fournil', 'Jeu d’évasion : 6 étapes de dépannage contre la montre', s.esc.best, s.esc.t ? ` record ${Math.floor(s.esc.t / 60)} min ${String(s.esc.t % 60).padStart(2, '0')}` : '')}
 ${card('ch', 'belt', '#ef6c00', 'La chaîne de protection', 'Jeu de réflexes : la bonne section, le bon calibre', s.ch.best, s.ch.sc ? ` record ${s.ch.sc}` : '')}</div>
 <h3 class="cab-h">Dans le ventre des appareils</h3><div class="l3-cards">${Object.entries(L3_DEV)
   .map(([k, d]) => card('a:' + k, d.i, d.c, d.n, d.s, s.aut[k]))
   .join('')}</div>
 <h3 class="cab-h">Voir l’invisible</h3><div class="l3-cards">
 ${card('choc', 'bolt', '#c62828', 'La terre qui sauve', 'Défaut d’isolement, prise de terre et différentiel : qui coupe, et quand ?', s.choc.best)}
 ${card('tri', 'wave', '#4527a0', 'Le triphasé dans l’espace', 'Vecteurs, sinusoïdes, neutre coupé, équilibrage', s.tri.best)}</div>
 <p class="l3-note">Les modèles sont simplifiés pour être lisibles : chaque atelier indique ses hypothèses. Sur un vrai chantier, la norme, la notice du fabricant et ton formateur font foi, et on ne touche à rien sans habilitation.</p></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-l]').forEach(
    b =>
      (b.onclick = () => {
        const k = b.dataset.l;
        go(() =>
          k.startsWith('a:')
            ? autopsie(k.slice(2), me)
            : { msv: msvView, esc: blackView, ch: chaineView, choc: chocView, tri: triView }[k](me)
        );
      })
  );
}
