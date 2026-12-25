/**
 * Titres
 *
 * Plus tu gagnes d'XP, plus tu montes dans le métier : de stagiaire à artisan électricien.
 */

function titreNext() {
  const [l, , , T] = level(),
    N = TITRES.find(x => x[0] > l) || null,
    a = lvXp(T[0]),
    b = N ? lvXp(N[0]) : a,
    p = N ? Math.min(1, Math.max(0, (S.xp - a) / (b - a))) : 1;
  return { l, T, N, p, need: N ? Math.max(0, b - S.xp) : 0 };
}

// carte de l'accueil : ton titre et la marche suivante
function titreCard() {
  const { l, T, N, p, need } = titreNext();
  return `<button class="titre-c" id="titc"><span class="ti-e">${T[1]}</span><span class="ti-b"><small>Ton titre · niveau ${l}</small><b>${esc(T[2])}</b><span class="ti-bar"><i style="width:${Math.max(3, Math.round(p * 100))}%"></i></span><small>${N ? `Encore ${need.toLocaleString('fr-FR')} XP pour devenir <b>${esc(N[2])}</b> ${N[1]}` : 'Tu as atteint le sommet du métier !'}</small></span></button>`;
}

function titresOpen() {
  const { l, T } = titreNext(),
    box = document.createElement('div');
  box.className = 'ti-sheet';
  box.innerHTML = `<div class="ti-in" role="dialog" aria-label="Mes titres"><button class="dx-x sm" id="tix" aria-label="Fermer">${ic('x')}</button>
  <h3>Mes titres d'électricien</h3><p class="ti-sub">Chaque exercice, atelier et appel te fait gagner de l'XP. Grimpe les échelons du métier !</p>
  <ol class="ti-list">${TITRES.map(x => {
    const got = x[0] <= l,
      cur = x === T;
    return `<li class="${cur ? 'cur' : got ? 'got' : ''}"><span class="ti-e">${got ? x[1] : '🔒'}</span><span><b>${esc(x[2])}</b><small>${cur ? 'Ton titre actuel · ' : ''}${got ? esc(x[3]) : `Niveau ${x[0]} · ${lvXp(x[0]).toLocaleString('fr-FR')} XP`}</small></span>${got && !cur ? '<i>✓</i>' : ''}</li>`;
  }).join('')}</ol></div>`;
  document.body.append(box);
  const close = () => box.remove();
  box.onclick = e => e.target === box && close();
  $('#tix', box).onclick = close;
  const c = $('.ti-list .cur', box);
  if (c) c.scrollIntoView({ block: 'center' });
}

// passage à un nouveau titre : la petite cérémonie
let TI_W = 0;
function titreUp(T) {
  if (RUN && RUN.st && RUN.st !== 'menu' && RUN.st !== 'fin') return void (RUN_T = T);
  // en pleine partie, la cérémonie attend qu'on quitte le jeu
  const jeu = '.cj-g, .hv-v';
  if (document.querySelector(jeu)) {
    clearInterval(TI_W);
    TI_W = setInterval(() => {
      if (document.querySelector(jeu)) return;
      clearInterval(TI_W);
      titreUp(T);
    }, 1200);
    return;
  }
  if (document.querySelector('.ti-up')) return;
  const box = document.createElement('div');
  box.className = 'ti-up';
  box.innerHTML = `<div class="ti-upin"><small>Nouveau titre !</small><div class="ti-big">${T[1]}</div><b>${esc(T[2])}</b><p>${esc(T[3])}</p><button class="btn y" id="tiok">Trop bien !</button></div>`;
  document.body.append(box);
  try {
    fxConfetti(box.firstChild, 80);
    fxSound('win');
    fxBuzz([40, 30, 80]);
  } catch (e) {}
  const close = () => box.remove();
  $('#tiok', box).onclick = close;
  box.onclick = e => e.target === box && close();
}
