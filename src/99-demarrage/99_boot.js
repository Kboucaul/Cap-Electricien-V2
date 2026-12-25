/**
 * Démarrage
 *
 * Premier affichage, une fois tous les fichiers chargés ; mode hors ligne sur GitHub Pages.
 */

topbar();
S.htab = 'acc'; // toujours l'accueil au lancement
S.hseg = 'lire';
home();
compteInit();
visiteDebut();
dicoVeille();
// fin de l'animation d'ouverture (le livre) : au plus tôt 2 s après le début du chargement
(() => {
  const el = document.getElementById('intro');
  if (!el) return;
  // le livre s'ouvre une fois par jour : ensuite, on entre tout de suite
  if (S.livre === today()) return el.remove();
  S.livre = today();
  save();
  const out = () => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 700);
  };
  el.onclick = out;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(out, Math.max(calm ? 0 : 150, (calm ? 300 : 2700) - performance.now()));
})();
// Mode hors ligne : seulement sur le site publié (GitHub Pages), pas dans un aperçu
try {
  if ('serviceWorker' in navigator && location.protocol === 'https:' && /github\.io$/.test(location.hostname))
    navigator.serviceWorker.register((VENTE ? '../' : '') + 'sw.js').catch(() => {});
} catch (e) {}
