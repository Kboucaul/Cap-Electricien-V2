/**
 * Photo de profil
 *
 * Une simple photo (recadrée en rond, 256 × 256 px en JPEG, gardée dans S.photo) et le prénom (S.nom).
 * Sans photo, une silhouette neutre. avatarSvg() renvoie toujours un <svg> pour que les
 * emplacements existants (barre du haut, couverture, compte) gardent leur mise en forme.
 * Les anciens avatars dessinés sont abandonnés ; seul le prénom est repris.
 */

IC.camera =
  '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>';

// reprise du prénom des anciens avatars
if (S.avatar) {
  if (!S.nom && S.avatar.nom) S.nom = S.avatar.nom;
  delete S.avatar;
  save();
}

/** Photo ronde (ou silhouette) dans un <svg> de la taille demandée. */
function avatarSvg(_ancien, size = 120) {
  if (S.photo)
    return `<svg class="avph" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="Ma photo"><image href="${S.photo}" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice"/></svg>`;
  return `<svg class="avph" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="Pas encore de photo"><rect width="100" height="100" fill="#e9e3d0"/><circle cx="50" cy="40" r="17" fill="#1d2b4f" opacity=".55"/><path d="M18 96c2-19 15-30 32-30s30 11 32 30z" fill="#1d2b4f" opacity=".55"/></svg>`;
}

// ---------- Écran « Ma photo » ----------
function avatarEditor(back = home) {
  app.innerHTML = `<div class="wrap" style="--c:#1d2b4f"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead" style="--on:#fff"><h2>Ma photo</h2><p style="margin:6px 0 0;font-weight:700">Elle s'affiche en haut de l'écran et sur ta page d'accueil.</p></header>
 <div class="card phcard">
  <div class="phbig">${avatarSvg(null, 180)}</div>
  <div class="phacts"><button class="btn y" id="pick">${ic('camera')} ${S.photo ? 'Changer de photo' : 'Choisir une photo'}</button>${S.photo ? '<button class="btn ghost" id="del">Retirer la photo</button>' : ''}</div>
  <label class="mlab" for="nom" style="margin-top:16px;display:block">Mon prénom</label>
  <input id="nom" class="phname" maxlength="20" value="${esc(S.nom || '')}" placeholder="ex. Kévin" autocomplete="given-name">
  <p class="muted" style="margin:10px 0 0">Ta photo reste sur ton appareil, et sur ton compte si tu es connecté. Elle n'est montrée à personne d'autre.</p>
 </div></div>`;
  $('#bk').onclick = () => go(back);
  $('#nom').oninput = e => {
    S.nom = e.target.value.trim().slice(0, 20);
    save();
  };
  $('#pick').onclick = () => {
    const i = document.createElement('input');
    i.type = 'file';
    i.accept = 'image/*';
    i.onchange = () => i.files[0] && photoCrop(i.files[0], back);
    i.click();
  };
  const d = $('#del');
  if (d)
    d.onclick = () => {
      delete S.photo;
      save();
      topbar();
      avatarEditor(back);
    };
}

// ---------- Recadrage : glisser pour placer, pincer (ou curseur) pour zoomer ----------
function photoCrop(file, back) {
  const url = URL.createObjectURL(file),
    img = new Image();
  img.onerror = () => {
    URL.revokeObjectURL(url);
    toast('Cette image ne peut pas être ouverte.');
  };
  img.onload = () => {
    const V = 260; // taille de l'aperçu
    const base = V / Math.min(img.naturalWidth, img.naturalHeight); // zoom 1 = l'image couvre le rond
    let z = 1,
      x = 0,
      y = 0; // décalage du centre, en pixels d'aperçu
    app.innerHTML = `<div class="wrap" style="--c:#1d2b4f"><button class="back" id="bk">${ic('back')} Annuler</button>
 <div class="card phcard"><p class="mlab" style="text-align:center">Place ta photo dans le rond</p>
  <div class="phcrop"><canvas id="cv" width="${V * 2}" height="${V * 2}"></canvas></div>
  <label class="phzoom"><span>Zoom</span><input type="range" id="zr" min="1" max="4" step="0.01" value="1"></label>
  <p class="muted" style="text-align:center;margin:4px 0 12px">Glisse pour déplacer, pince ou utilise le curseur pour zoomer.</p>
  <div class="phacts" style="justify-content:center"><button class="btn ghost" id="no">Annuler</button><button class="btn y" id="ok">Valider</button></div></div></div>`;
    const cv = $('#cv'),
      g = cv.getContext('2d');
    // garde l'image toujours sous le rond (pas de vide)
    const clampXY = () => {
      const w = (img.naturalWidth * base * z) / 2 - V / 2,
        h = (img.naturalHeight * base * z) / 2 - V / 2;
      x = Math.max(-w, Math.min(w, x));
      y = Math.max(-h, Math.min(h, y));
    };
    const drawTo = (ctx, S2) => {
      const k = S2 / V,
        s = base * z * k;
      ctx.drawImage(
        img,
        S2 / 2 + x * k - (img.naturalWidth * s) / 2,
        S2 / 2 + y * k - (img.naturalHeight * s) / 2,
        img.naturalWidth * s,
        img.naturalHeight * s
      );
    };
    const draw = () => {
      clampXY();
      g.clearRect(0, 0, cv.width, cv.height);
      drawTo(g, cv.width);
    };
    draw();
    // gestes
    const pts = new Map();
    let start = null;
    cv.onpointerdown = e => {
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (er) {}
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      start = { pts: new Map(pts), x, y, z };
    };
    cv.onpointermove = e => {
      if (!pts.has(e.pointerId) || !start) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const r = V / cv.getBoundingClientRect().width;
      const now = [...pts.values()],
        was = [...start.pts.values()];
      if (now.length >= 2 && was.length >= 2) {
        const dist = p => Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
        z = Math.max(1, Math.min(4, (start.z * dist(now)) / Math.max(1, dist(was))));
        $('#zr').value = z;
      } else if (now.length === 1 && was.length === 1) {
        x = start.x + (now[0].x - was[0].x) * r;
        y = start.y + (now[0].y - was[0].y) * r;
      }
      draw();
    };
    const up = e => {
      pts.delete(e.pointerId);
      start = { pts: new Map(pts), x, y, z };
    };
    cv.onpointerup = cv.onpointercancel = up;
    cv.onwheel = e => {
      e.preventDefault();
      z = Math.max(1, Math.min(4, z * (e.deltaY < 0 ? 1.08 : 1 / 1.08)));
      $('#zr').value = z;
      draw();
    };
    $('#zr').oninput = e => {
      z = +e.target.value;
      draw();
    };
    const quit = () => {
      URL.revokeObjectURL(url);
      go(() => avatarEditor(back));
    };
    $('#bk').onclick = $('#no').onclick = quit;
    $('#ok').onclick = () => {
      const out = document.createElement('canvas');
      out.width = out.height = 256;
      const o = out.getContext('2d');
      o.fillStyle = '#fff';
      o.fillRect(0, 0, 256, 256);
      drawTo(o, 256);
      try {
        S.photo = out.toDataURL('image/jpeg', 0.85);
      } catch (er) {
        toast('Cette image ne peut pas être utilisée.');
        return;
      }
      save();
      topbar();
      toast('Photo enregistrée');
      quit();
    };
  };
  img.src = url;
}
