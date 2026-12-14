/**
 * Démarrage
 *
 * Premier affichage, une fois tous les fichiers chargés ; mode hors ligne sur GitHub Pages.
 */

topbar();
home();
compteInit();
// Mode hors ligne : seulement sur le site publié (GitHub Pages), pas dans un aperçu
try {
  if ('serviceWorker' in navigator && location.protocol === 'https:' && /github\.io$/.test(location.hostname))
    navigator.serviceWorker.register((VENTE ? '../' : '') + 'sw.js').catch(() => {});
} catch (e) {}
