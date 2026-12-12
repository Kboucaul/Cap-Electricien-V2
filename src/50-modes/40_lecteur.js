/**
 * Espace lecteur YouTube
 *
 * Chaîne Les Disjonctés, sélection de vidéos et chaînes ajoutées ; ouverture dans l'appli YouTube.
 */

IC.play = '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>';
const YT_DEF = [
  { n: 'Les Disjonctés', type: 'chan', id: 'UCOC3CmdHAXsgniMpB00YuKQ', h: '@lesdisjonctes', def: true }
];
const YT_PICKS = [
  ['P_tGf308uys', '15 astuces pour électricien et pour travaux d’électricité'],
  ['lXlk30vELhI', 'Dépannage : l’interrupteur différentiel saute sans raison'],
  ['LwJpjjbkJjU', 'Deux dépannages électriques en un'],
  ['k0JO1meRQKQ', 'Remplacement d’un tableau électrique ancien'],
  ['51dXL9_Yr3s', 'Rénovation électrique d’une maison : là où tout commence'],
  ['5FVjfkh-NT0', 'Une VMC vieille de 22 ans (short)']
];
const YT_LISTS = [['PL1Gms1ZwjGP6M500k8QlKl8dOuletqgWV', 'Série : une rénovation électrique de l’enfer']];
function ytParse(s) {
  s = (s || '').trim();
  let m;
  if ((m = s.match(/(UC[\w-]{22})/))) return { type: 'chan', id: m[1] };
  if ((m = s.match(/[?&]list=([\w-]{10,})/))) return { type: 'list', id: m[1] };
  if ((m = s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)))
    return { type: 'vid', id: m[1] };
  if ((m = s.match(/^([\w-]{11})$/))) return { type: 'vid', id: m[1] };
  if ((m = s.match(/@([\w.\-]{3,})/))) return { type: 'handle', id: '@' + m[1] };
  return null;
}
const ytHost = () => 'https://www.youtube.com';
const isIOS = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ytApp = it =>
  isIOS() && it.type !== 'handle' ? ytUrl(it).replace('https://', 'youtube://') : ytUrl(it);
const ytOpen = it => {
  const u = ytApp(it);
  if (u.startsWith('youtube://')) {
    location.href = u;
    setTimeout(() => {
      if (document.visibilityState === 'visible') window.open(ytUrl(it), '_blank', 'noopener');
    }, 1500);
  } else window.open(u, '_blank', 'noopener');
};
const ytSrc = it =>
  it.type === 'chan'
    ? `${ytHost()}/embed/videoseries?list=UU${it.id.slice(2)}`
    : it.type === 'list'
      ? `${ytHost()}/embed/videoseries?list=${it.id}`
      : `${ytHost()}/embed/${it.id}?rel=0`;
const ytUrl = it =>
  it.type === 'chan'
    ? `https://www.youtube.com/channel/${it.id}`
    : it.type === 'list'
      ? `https://www.youtube.com/playlist?list=${it.id}`
      : it.type === 'handle'
        ? `https://www.youtube.com/${it.id}`
        : `https://www.youtube.com/watch?v=${it.id}`;
function lecteur(back = home, start) {
  const mine = S.yt || (S.yt = []);
  // la vidéo en cours continue : on reprend celle du lecteur persistant s'il y en a une
  let cur = start || YTD.cur || { n: 'Les Disjonctés · toutes les vidéos', type: 'chan', id: YT_DEF[0].id };
  ytLoad(cur, !!start);
  const draw = () => {
    const all = [...YT_DEF, ...mine];
    const card = (it, i, own) =>
      `<div class="ytc"><button class="ytb" data-p="${own ? 'm' : 'd'}${i}">${it.type === 'vid' ? `<img src="https://i.ytimg.com/vi/${it.id}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` : `<span class="ytic">${ic('play')}</span>`}<span><b>${esc(it.n)}</b><small>${{ chan: 'chaîne : toutes ses vidéos', list: 'playlist', vid: 'vidéo', handle: 'chaîne (s’ouvre sur YouTube)' }[it.type]}</small></span></button>${own ? `<button class="ytx" data-del="${i}" aria-label="Retirer">✕</button>` : ''}</div>`;
    app.innerHTML = `<div class="wrap" style="--c:#c62828;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
  <header class="mhead"><h2>Espace lecteur</h2><p style="margin:6px 0 0;font-weight:700">Des vidéos de chantier pour voir en vrai ce que tu révises. Ajoute tes chaînes YouTube préférées.</p></header>
  <div class="ytplayer"><div class="ytframe" id="ytslot"></div>
   <div class="ytbar"><b>${esc(cur.n)}</b><a class="btn ghost" id="yo" href="${ytUrl(cur)}" target="_blank" rel="noopener">Ouvrir dans l'appli YouTube</a></div></div>
  <label class="note ytacct"><input type="checkbox" id="acct" ${S.ytApp ? 'checked' : ''}><span><b>J'ai YouTube Premium : ouvrir les vidéos dans l'appli YouTube</b><br><small>Le lecteur intégré ne reconnaît ton compte que dans un onglet Safari où tu es connecté à YouTube, avec « Empêcher le suivi sur plusieurs sites » désactivé (Réglages › Apps › Safari). Depuis l'écran d'accueil, ça ne marche jamais. En cochant, chaque vidéo s'ouvre directement dans l'appli YouTube, avec ton compte et sans pub.</small></span></label>
  <p style="font-size:13px;color:var(--ink2);font-weight:700;margin:6px 2px">Tu peux changer de page pendant une vidéo : elle continue dans une petite fenêtre, à déplacer d'un glissé sur sa barre. Pour une chaîne, le lecteur affiche ses vidéos les unes après les autres : utilise la liste en haut à droite de la vidéo pour choisir. Si rien ne s'affiche ici, touche « Ouvrir dans YouTube ».</p>
  <h3 class="sec" style="font-size:24px">Les Disjonctés</h3>
  <div class="ytgrid">${card(YT_DEF[0], 0, false)}${YT_LISTS.map(([id, n], k) => `<div class="ytc"><button class="ytb" data-l="${k}"><span class="ytic">${ic('play')}</span><span><b>${esc(n)}</b><small>playlist</small></span></button></div>`).join('')}${YT_PICKS.map(([id, n], k) => `<div class="ytc"><button class="ytb" data-v="${k}"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span><b>${esc(n)}</b><small>vidéo</small></span></button></div>`).join('')}</div>
  <h3 class="sec" style="font-size:24px">Mes chaînes et vidéos</h3>
  ${mine.length ? `<div class="ytgrid">${mine.map((it, i) => card(it, i, true)).join('')}</div>` : '<p style="font-weight:700;color:var(--ink2)">Rien pour l’instant : ajoute une chaîne, une playlist ou une vidéo ci-dessous.</p>'}
  <div class="note ytadd"><b>Ajouter</b>
   <input id="yn" placeholder="Nom (ex. Mon prof d'élec)" maxlength="40">
   <input id="yu" placeholder="Lien YouTube ou ID de chaîne (UC…)">
   <button class="btn y" id="ya">Ajouter</button>
   <div id="ym"></div>
   <details><summary style="font-weight:800">Comment trouver le lien d'une chaîne ?</summary><ul class="chk">
    <li><b>Une vidéo</b> : bouton Partager → Copier le lien, puis colle-le ici.</li>
    <li><b>Une playlist</b> : ouvre la playlist → Partager → Copier le lien.</li>
    <li><b>Toutes les vidéos d'une chaîne</b> : sur la page de la chaîne, touche la description (« … plus ») → Partager la chaîne → <b>Copier l'ID de la chaîne</b> (il commence par UC).</li>
    <li>Un lien en <b>@nom</b> fonctionne aussi, mais s'ouvrira dans l'appli YouTube.</li></ul></details></div></div>`;
    $('#bk').onclick = () => go(back);
    $('#acct').onchange = e => {
      S.ytApp = e.target.checked;
      save();
      draw();
    };
    $('#yo').onclick = e => {
      e.preventDefault();
      ytOpen(cur);
    };
    const play = it => {
      if (it.type === 'handle' || S.ytApp) {
        ytOpen(it);
        return;
      }
      cur = it;
      ytLoad(it, true);
      draw();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    $$('[data-p]').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.p,
            it = k[0] === 'm' ? mine[+k.slice(1)] : YT_DEF[+k.slice(1)];
          play(it.type === 'chan' && it.def ? { ...it, n: 'Les Disjonctés · toutes les vidéos' } : it);
        })
    );
    $$('[data-v]').forEach(
      b =>
        (b.onclick = () => {
          const [id, n] = YT_PICKS[+b.dataset.v];
          play({ n, type: 'vid', id });
        })
    );
    $$('[data-l]').forEach(
      b =>
        (b.onclick = () => {
          const [id, n] = YT_LISTS[+b.dataset.l];
          play({ n, type: 'list', id });
        })
    );
    $$('[data-del]').forEach(
      b =>
        (b.onclick = () => {
          mine.splice(+b.dataset.del, 1);
          save();
          draw();
        })
    );
    $('#ya').onclick = () => {
      const r = ytParse($('#yu').value),
        n = $('#yn').value.trim();
      if (!r) {
        $('#ym').innerHTML =
          '<p class="why">Je ne reconnais pas ce lien. Colle un lien de vidéo, de playlist, de chaîne (UC…) ou un @nom.</p>';
        return;
      }
      mine.push({
        ...r,
        n:
          n ||
          (r.type === 'handle'
            ? r.id
            : r.type === 'chan'
              ? 'Ma chaîne'
              : r.type === 'list'
                ? 'Ma playlist'
                : 'Ma vidéo')
      });
      save();
      toast('Ajouté !');
      draw();
    };
  };
  draw();
}

// ---------- Lecteur persistant ----------
// L'iframe YouTube n'est jamais recréée : elle vit dans #ytdock, hors des pages.
// Sur la page du lecteur, elle se place sur l'emplacement #ytslot ; ailleurs, si une vidéo
// a été lancée, elle devient une mini-fenêtre flottante qu'on peut déplacer, agrandir ou fermer.
const YTD = { el: null, cur: null, started: false, corner: 'br' };

function ytDockEl() {
  if (YTD.el) return YTD.el;
  const d = document.createElement('div');
  d.id = 'ytdock';
  d.className = 'ytdock off';
  d.innerHTML = `<div class="ytd-bar"><span class="ytd-t"></span><button data-a="open" aria-label="Agrandir la vidéo">⤢</button><button data-a="close" aria-label="Fermer la vidéo">✕</button></div><div class="ytd-v"><iframe title="Vidéo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
  document.body.append(d);
  YTD.el = d;
  d.querySelector('[data-a="open"]').onclick = () => go(() => lecteur(home));
  d.querySelector('[data-a="close"]').onclick = () => ytStop();
  // écoute l'état du lecteur YouTube (lecture, pause) pour savoir si une vidéo a été lancée
  const fr = d.querySelector('iframe');
  fr.addEventListener('load', () => {
    try {
      fr.contentWindow.postMessage(
        JSON.stringify({ event: 'listening', id: 'cahier', channel: 'widget' }),
        '*'
      );
    } catch (e) {}
  });
  // déplacer la mini-fenêtre : on la glisse, elle se range dans le coin le plus proche
  const bar = d.querySelector('.ytd-bar');
  let drag = null;
  bar.addEventListener('pointerdown', e => {
    if (!d.classList.contains('mini') || e.target.closest('button')) return;
    const r = d.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener('pointermove', e => {
    if (!drag) return;
    d.style.left = e.clientX - drag.dx + 'px';
    d.style.top = e.clientY - drag.dy + 'px';
    d.style.right = d.style.bottom = 'auto';
  });
  bar.addEventListener('pointerup', e => {
    if (!drag) return;
    drag = null;
    YTD.corner = (e.clientY < innerHeight / 2 ? 't' : 'b') + (e.clientX < innerWidth / 2 ? 'l' : 'r');
    d.style.left = d.style.top = d.style.right = d.style.bottom = '';
    ytDockSync();
  });
  return d;
}
addEventListener('message', e => {
  if (!YTD.el || !/youtube/.test(e.origin)) return;
  try {
    const m = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
    const st = m && m.info && m.info.playerState;
    if (st === 1 || st === 3) YTD.started = true;
  } catch (err) {}
});

/** Charge une vidéo dans le lecteur persistant (sans la recharger si c'est déjà elle). */
function ytLoad(it, autoplay) {
  const d = ytDockEl(),
    fr = d.querySelector('iframe');
  const same = YTD.cur && YTD.cur.id === it.id && YTD.cur.type === it.type && fr.getAttribute('src');
  YTD.cur = it;
  d.querySelector('.ytd-t').textContent = it.n;
  if (same) return;
  const src = ytSrc(it);
  fr.src =
    src + (src.includes('?') ? '&' : '?') + 'enablejsapi=1&playsinline=1' + (autoplay ? '&autoplay=1' : '');
  YTD.started = !!autoplay;
}
function ytStop() {
  if (!YTD.el) return;
  YTD.el.querySelector('iframe').removeAttribute('src');
  YTD.cur = null;
  YTD.started = false;
  ytDockSync();
}
/** Place le lecteur : sur la page du lecteur, en mini-fenêtre ailleurs, ou caché. */
function ytDockSync() {
  const d = YTD.el;
  if (!d) return;
  const slot = document.getElementById('ytslot');
  if (slot && YTD.cur) {
    const r = slot.getBoundingClientRect();
    d.className = 'ytdock full';
    Object.assign(d.style, {
      top: r.top + scrollY + 'px',
      left: r.left + scrollX + 'px',
      width: r.width + 'px',
      height: r.height + 'px'
    });
  } else if (YTD.cur && YTD.started) {
    d.className = 'ytdock mini c-' + YTD.corner;
    d.style.top = d.style.left = d.style.width = d.style.height = '';
  } else {
    d.className = 'ytdock off';
    d.style.top = d.style.left = d.style.width = d.style.height = '';
  }
}
// chaque changement de page ou de taille d'écran replace le lecteur
new MutationObserver(() => requestAnimationFrame(ytDockSync)).observe(document.getElementById('app'), {
  childList: true
});
addEventListener('resize', () => requestAnimationFrame(ytDockSync));
