/**
 * Suivre le courant : l'atelier
 *
 * suHome(retour) : la liste. suJoue(i, retour) : un schéma, étape par étape, sur la même page que les postes de chantier.
 */
const SU_LD = ['lampe', 'bob', 'res', 'mot', 'app'],
  suLd = e => e.k === 'c' && SU_LD.includes(e.t),
  suS = () => S.su || (S.su = {});
/** Les liaisons qu'un élément établit dans cet état : [[nœud, nœud]]. Vide : ouvert, ou coupé. */
function suLie(e, st, coupe) {
  if (coupe) return [];
  const n = e.nd,
    v = !!st[e.v];
  if (e.k === 'f' || e.t === 'dj' || suLd(e)) return [n];
  if (['int', 'bp', 'no'].includes(e.t)) return v ? [n] : [];
  if (['bpn', 'nf', 'ther'].includes(e.t)) return v ? [] : [n];
  if (e.t === 'vv' || e.t === 'vvb') return [[n[0], n[v ? 2 : 1]]];
  return v
    ? [
        [n[0], n[3]],
        [n[1], n[2]]
      ]
    : [
        [n[0], n[2]],
        [n[1], n[3]]
      ];
}
/** Un chemin de `ici` au neutre qui traverse le récepteur visé (et le bouton imposé). Renvoie la liste des éléments. */
function suChemin(M, q, ici, faits, passe, via) {
  if (ici === 'N') return passe && (via || !q.via) ? [] : null;
  for (let i = 0; i < M.el.length; i++) {
    const e = M.el[i];
    if (faits.has(i)) continue;
    const c = suLd(e);
    if (c && (passe || e.n !== q.c)) continue;
    for (const [a, b] of suLie(e, q.s, q.k === i)) {
      const o = a === ici ? b : b === ici ? a : null;
      if (o == null || o === 'L') continue;
      const r = suChemin(M, q, o, new Set([...faits, i]), passe || c, via || (!c && e.n === q.via));
      if (r) return [i, ...r];
    }
  }
  return null;
}
/** Les nœuds où l'on mesure 230 V par rapport au neutre du tableau. */
function suVolt(M, q) {
  const va = (dep, ld, non) => {
      const V = new Set([dep]);
      for (let n = -1; n !== V.size;) {
        n = V.size;
        M.el.forEach((e, i) => {
          if (suLd(e) && !ld) return;
          for (const [a, b] of suLie(e, q.s, q.k === i))
            for (const [x, y] of [
              [a, b],
              [b, a]
            ])
              if (V.has(x) && !(non && non.has(y))) V.add(y);
        });
      }
      return V;
    },
    neutre = va('N');
  return va('L', 1, neutre);
}

// ---------- le dessin ----------
/** Un appareil : traits blancs sur le plan bleu, position des contacts comprise. */
function suApp(e, st, lit) {
  const { x, y, t } = e,
    v = !!st[e.v],
    ln = (d, x2 = '') => `<path d="${d}" ${x2}/>`,
    bout = ln(`M${x} ${y - 26}V${y - 13}M${x} ${y + 13}V${y + 26}`);
  let h = '';
  if (['int', 'bp', 'no', 'dj'].includes(t)) {
    const f = t === 'dj' || v;
    h = `${bout}${ln(f ? `M${x} ${y + 13}V${y - 13}` : `M${x} ${y + 13}L${x - 12} ${y - 11}`)}`;
    if (f)
      h += `<circle cx="${x}" cy="${y - 13}" r="2.8" class="pl"/><circle cx="${x}" cy="${y + 13}" r="2.8" class="pl"/>`;
    if (t === 'dj') h += ln(`M${x - 5} ${y - 18}l10 10m0 -10l-10 10`);
  } else if (['bpn', 'nf', 'ther'].includes(t)) {
    h = `${bout}${ln(`M${x} ${y - 13}h10`)}${ln(v ? `M${x} ${y + 13}L${x + 19} ${y - 6}` : `M${x} ${y + 13}L${x + 9} ${y - 17}`)}`;
  } else if (t === 'vv' || t === 'vvb') {
    const s = t === 'vv' ? 1 : -1,
      g = x + (v ? 26 : -26);
    h = `${ln(`M${x} ${y - 26 * s}V${y - 12 * s}M${x - 26} ${y + 26 * s}V${y + 13 * s}M${x + 26} ${y + 26 * s}V${y + 13 * s}`)}${ln(`M${x} ${y - 12 * s}L${g + (v ? -3 : 3)} ${y + 12 * s}`, 'stroke-width="4"')}<circle cx="${x}" cy="${y - 12 * s}" r="3.4" class="pl"/>`;
  } else if (t === 'perm') {
    h = `${ln(`M${x - 26} ${y - 26}v12M${x + 26} ${y - 26}v12M${x - 26} ${y + 26}v-12M${x + 26} ${y + 26}v-12`)}${ln(v ? `M${x - 26} ${y - 14}L${x + 26} ${y + 14}M${x + 26} ${y - 14}L${x - 26} ${y + 14}` : `M${x - 26} ${y - 14}V${y + 14}M${x + 26} ${y - 14}V${y + 14}`, 'stroke-width="4"')}`;
  } else if (t === 'lampe')
    h = `${bout}<circle cx="${x}" cy="${y}" r="14" class="${lit ? 'br' : 'cr'}"/>${ln(`M${x - 9.5} ${y - 9.5}l19 19m0 -19l-19 19`)}`;
  else if (t === 'mot')
    h = `${bout}<circle cx="${x}" cy="${y}" r="15" class="${lit ? 'br' : 'cr'}"/><text x="${x}" y="${y + 6}" class="m">M</text>`;
  else if (t === 'bob')
    h = `${ln(`M${x} ${y - 26}v17M${x} ${y + 26}v-17`)}<rect x="${x - 18}" y="${y - 9}" width="36" height="18" class="${lit ? 'br' : 'cr'}"/>`;
  else if (t === 'res')
    h = `${ln(`M${x} ${y - 26}v7M${x} ${y + 26}v-7`)}<rect x="${x - 8}" y="${y - 19}" width="16" height="38" class="${lit ? 'br' : 'cr'}"/>`;
  else
    h = `${ln(`M${x} ${y - 26}v11M${x} ${y + 26}v-11`)}<rect x="${x - 18}" y="${y - 15}" width="36" height="30" rx="3" class="${lit ? 'br' : 'cr'}"/>${ln(`M${x - 10} ${y}h20`, 'stroke-width="2"')}`;
  // la commande : un doigt pour les boutons, un relais thermique pour F1
  const bx = t === 'bpn' ? x + 5 : x - (v ? 0 : 6);
  if (t === 'bp' || t === 'bpn')
    h += `${ln(`M${x - 24} ${y - 7}h-4v14h4`)}${ln(`M${x - 27} ${y}H${bx}`, 'stroke-dasharray="4 4" stroke-width="2"')}`;
  if (t === 'int')
    h += `${ln(`M${x - 28} ${y - 7}v14M${x - 28} ${y}h5`)}${ln(`M${x - 22} ${y}H${bx}`, 'stroke-dasharray="4 4" stroke-width="2"')}`;
  if (t === 'ther')
    h += `${ln(`M${x - 34} ${y - 6}h9v5h7v5h-7v5h-9z`, 'stroke-width="2"')}${ln(`M${x - 18} ${y + 1}H${x + 4}`, 'stroke-dasharray="4 4" stroke-width="2"')}`;
  const [n1, n2] = (e.num || '').split('  '),
    lx =
      x +
      (t === 'vv' || t === 'vvb' || t === 'perm' ? 38 : t === 'bpn' || t === 'nf' || t === 'ther' ? 25 : 24);
  return `${h}<text x="${lx}" y="${y + (n2 || !e.num ? 5 : -1)}">${esc(e.n.trim())}</text>${n2 ? `<text x="${x + 6}" y="${y - 19}" class="p">${n1}</text><text x="${x + 6}" y="${y + 25}" class="p">${n2}</text>` : e.num ? `<text x="${lx}" y="${y + 14}" class="p">${e.num}</text>` : ''}`;
}
const suD = p => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
/** Le schéma. o : ch (chemin suivi), pas (rang du récepteur), mk (traits marqués), sol (bonne réponse), mes (tensions), fin. */
function suDessin(M, q, o = {}) {
  const st = q.s || {},
    ch = o.ch || [],
    W = M.el
      .map((e, i) => {
        if (e.k !== 'f') return '';
        const r = ch.indexOf(i),
          cl =
            r >= 0
              ? o.pas != null && r > o.pas
                ? 'ne'
                : 'ph'
              : o.sol
                ? o.sol.has(i)
                  ? o.mk.has(i)
                    ? 'ph'
                    : 'ou'
                  : o.mk.has(i)
                    ? 'fx'
                    : ''
                : o.mk && o.mk.has(i)
                  ? 'mk'
                  : '',
          b = e.p[e.p.length - 1],
          cp = q.k === i && (q.v || o.fin);
        return `<path d="${suD(e.p)}" class="f ${cl}"/>${cp ? `<path d="M${b[0]} ${b[1] - 13}v10" stroke="#10284f" stroke-width="9"/><path d="M${b[0] - 7} ${b[1] - 1}l14 -7M${b[0] - 7} ${b[1] - 8}l14 -7" class="cp"/>` : ''}`;
      })
      .join(''),
    // les traits suivis passent au-dessus des autres
    dessus = ch
      .filter(i => M.el[i].k === 'f')
      .map(
        i =>
          `<path d="${suD(M.el[i].p)}" class="f ${o.pas != null && ch.indexOf(i) > o.pas ? 'ne' : 'ph'}"/>${o.fin ? `<path d="${suD(M.el[i].p)}" class="ec"/>` : ''}`
      )
      .join(''),
    A = M.el
      .map((e, i) => {
        if (e.k !== 'c') return '';
        const r = ch.indexOf(i);
        return `<g class="a${r >= 0 ? (o.pas != null && r > o.pas ? ' ne' : ' ph') : ''}${o.fin && q.k === i ? ' hs' : ''}">${suApp(e, st, o.fin && o.pas != null && ch[o.pas] === i)}</g>`;
      })
      .join(''),
    zone = M.el
      .map((e, i) =>
        q.v && !q.p && e.k !== 'f'
          ? ''
          : e.k === 'f'
            ? `<path d="${suD(e.h)}" class="z" data-e="${i}" role="button" aria-label="Trait ${i + 1}"/>`
            : `<rect x="${e.x - (['vv', 'vvb', 'perm'].includes(e.t) ? 34 : 26)}" y="${e.y - 25}" width="${['vv', 'vvb', 'perm'].includes(e.t) ? 68 : 46}" height="50" class="z r" data-e="${i}" role="button" aria-label="${esc(e.n)}"/>`
      )
      .join('');
  // un point là où trois traits se rejoignent
  const seg = M.el.filter(e => e.k === 'f').flatMap(e => e.p.slice(1).map((q2, i) => [e.p[i], q2])),
    vus = new Set(),
    nds = seg
      .flat()
      .filter(([x, y]) => y !== 34 && y !== M.H - 30 && !vus.has(`${x},${y}`) && vus.add(`${x},${y}`))
      .filter(([x, y]) => {
        const d = new Set();
        for (const [[a, b], [c, e]] of seg)
          if (x >= Math.min(a, c) && x <= Math.max(a, c) && y >= Math.min(b, e) && y <= Math.max(b, e))
            for (const [m, n] of [
              [a, b],
              [c, e]
            ])
              if (m !== x || n !== y) d.add(`${Math.sign(m - x)},${Math.sign(n - y)}`);
        return d.size > 2;
      })
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2" class="pl"/>`)
      .join('');
  let mes = '';
  if (o.mes) {
    const V = o.mes,
      pos = [];
    M.el.forEach(e => {
      if (e.k !== 'c') return;
      const two =
        e.t === 'vv'
          ? [
              [e.x, -26, 0],
              [e.x - 26, 26, 1],
              [e.x + 26, 26, 2]
            ]
          : e.t === 'vvb'
            ? [
                [e.x, 26, 0],
                [e.x - 26, -26, 1],
                [e.x + 26, -26, 2]
              ]
            : [
                [e.x, -26, 0],
                [e.x, 26, 1]
              ];
      for (const [x, dy, k] of two) {
        const on = V.has(e.nd[k]),
          yb = e.y + dy + (dy < 0 ? -1 : 1);
        // deux bornes voisines à la même tension : une seule étiquette
        if (pos.some(p => p[0] === x && Math.abs(p[1] - yb) < 20 && p[2] === on)) continue;
        pos.push([x, yb, on]);
        mes += `<g transform="translate(${x - 19},${yb})"><rect x="-19" y="-9" width="34" height="18" rx="6" fill="${on ? '#ffcf1a' : '#dfe9fb'}"/><text x="-2" y="5" class="v">${on ? '230' : '0'}</text></g>`;
      }
    });
  }
  return `<rect width="360" height="${M.H}" fill="#10284f"/><path d="${Array.from({ length: 17 }, (_, i) => `M${20 * i + 20} 0V${M.H}`).join('')}${Array.from({ length: Math.floor(M.H / 20) }, (_, i) => `M0 ${20 * i + 20}H360`).join('')}" stroke="#1a3768" stroke-width="1"/>
 <path d="M22 34H344" class="rl"/><path d="M22 ${M.H - 30}H344" class="rn"/><text x="8" y="39" class="l">L</text><text x="8" y="${M.H - 25}" class="l n">N</text>
 ${M.lien ? `<path d="M${M.lien[0] + 2} ${M.lien[2]}H${M.lien[1] - 8}" stroke="#dfe9fb" stroke-width="2" stroke-dasharray="7 5"/>` : ''}<g class="su-g">${W}${dessus}${nds}${A}</g>${mes}${zone}`;
}

// ---------- la partie ----------
function suJoue(ix, back) {
  const M = SU_N[ix],
    J = { n: M.n, np: M.q.length, ip: 0, quit: () => go(back) };
  let i = 0,
    err = 0;
  const pas = () => {
    if (i >= M.q.length) return bilan();
    J.ip = i;
    const q = M.q[i];
    if (q.r)
      return boQuest(
        J,
        q,
        ok => {
          err += ok ? 0 : 1;
          i++;
          pas();
        },
        {
          t: `Question ${i + 1} sur ${M.q.length}`,
          h: 300,
          sc: boSvg(suDessin(M, { s: q.s || {} }), 360, M.H, 'class="su-s"')
        }
      );
    q.s = q.s || {};
    boCadre(J, { t: q.p ? 'Trouver la panne' : q.v ? 'Où est la phase ?' : 'Suivre le courant', h: M.H });
    const V = suVolt(M, q),
      ch = [],
      mk = new Set(),
      sol = new Set(
        M.el.flatMap((e, k) =>
          e.k === 'f' && e.nd.some(n => V.has(n)) && (q.k === k || V.has(e.nd[0])) ? [k] : []
        )
      );
    let ici = 'L',
      passe = null,
      fini = false,
      bad = 0,
      msg = null;
    const o = () => ({
        ch,
        pas: passe,
        mk: q.v && !q.p ? mk : null,
        sol: fini && q.v && !q.p ? sol : null,
        mes: q.p ? V : null,
        fin: fini
      }),
      svg = () =>
        ($('#bsc').innerHTML = boSvg(suDessin(M, q, o()), 360, M.H, `class="su-s${fini ? ' fin' : ''}"`)),
      pan = () => {
        boPa(
          fini
            ? `<div class="bo-fb ${bad ? '' : 'ok'}"><b>${bad ? 'Voilà.' : 'Exactement.'}</b><p>${boTx(q.x)}</p></div><button class="btn y bo-go" id="bgo">${i + 1 < M.q.length ? 'Étape suivante' : 'Terminer'}</button>`
            : `<h2 class="bo-q">${boTx(q.q)}</h2>${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : `<p class="bo-pt">${q.p ? 'Touche un trait ou un appareil.' : q.v ? 'Touche un trait pour le marquer, encore une fois pour l’enlever.' : 'Touche chaque trait et chaque appareil dans l’ordre, ou glisse ton doigt le long du circuit.'}</p>`}${
                q.p
                  ? ''
                  : q.v
                    ? `<button class="btn y bo-go" id="bve"${mk.size ? '' : ' disabled'}>${mk.size ? `Vérifier ${mk.size} trait${mk.size > 1 ? 's' : ''}` : 'Vérifier'}</button>`
                    : `<button class="btn" id="bai">Montre-moi le prochain</button>`
              }`
        );
        if ($('#bgo')) $('#bgo').onclick = () => (i++, pas());
        if ($('#bai'))
          $('#bai').onclick = () => {
            bad++;
            const r = suChemin(
              M,
              q,
              ici,
              new Set(ch),
              passe != null,
              ch.some(k => M.el[k].n === q.via)
            );
            if (r) avance(r[0]);
          };
        if ($('#bve'))
          $('#bve').onclick = () => {
            const n = [...sol].filter(k => !mk.has(k)).length,
              t = [...mk].filter(k => !sol.has(k)).length;
            bad = n + t;
            termine(!bad);
          };
      },
      termine = ok => {
        fini = true;
        if (bad) err++;
        bump(ok, ok ? 8 : 2);
        fxSound(ok ? 'win' : 'ko');
        svg();
        pan();
        $('#bgo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      },
      avance = k => {
        const e = M.el[k],
          l = suLie(e, q.s).find(p => p.includes(ici));
        ch.push(k);
        ici = l[0] === ici ? l[1] : l[0];
        if (suLd(e)) passe = ch.length - 1;
        msg = null;
        fxSound('tick');
        if (ici === 'N') return termine(!bad);
        svg();
        pan();
      },
      touche = (k, glisse) => {
        if (fini) return;
        const e = M.el[k];
        if (q.p) {
          if (k === q.k) return termine(!bad);
          bad++;
          fxSound('ko');
          fxBuzz(30);
          const n = e.nd.map(z => V.has(z));
          msg =
            n[0] && n[1]
              ? '230 V des deux côtés : la phase traverse cet élément sans problème. Cherche l’endroit où 230 devient 0.'
              : !n[0] && !n[1]
                ? 'Plus de phase d’aucun côté : la panne est *avant*.'
                : suLd(e)
                  ? 'Un récepteur a toujours 230 d’un côté et 0 de l’autre quand il est alimenté. Est-ce lui qui devrait marcher ?'
                  : 'Cet élément est ouvert parce que personne ne le ferme. Relis l’énoncé.';
          return pan();
        }
        if (q.v) {
          mk.has(k) ? mk.delete(k) : mk.add(k);
          fxSound('tick');
          svg();
          return pan();
        }
        if (ch.includes(k)) return;
        const l = suLie(e, q.s, q.k === k).find(p => p.includes(ici));
        if (l && l[0] !== l[1]) {
          const o2 = l[0] === ici ? l[1] : l[0],
            ld = suLd(e);
          if (
            !(ld && (passe != null || e.n !== q.c)) &&
            (o2 === 'N'
              ? passe != null
              : suChemin(
                  M,
                  q,
                  o2,
                  new Set([...ch, k]),
                  passe != null || ld,
                  !q.via || (!ld && e.n === q.via) || ch.some(z => M.el[z].n === q.via && !suLd(M.el[z]))
                ))
          )
            return avance(k);
        }
        if (glisse) return;
        bad++;
        fxSound('ko');
        fxBuzz(30);
        msg = !e.nd.includes(ici)
          ? 'Le courant ne saute pas. Repars du bout du trait rouge.'
          : !l
            ? `${e.n ? `*${e.n.trim()}* est ouvert` : 'C’est ouvert'} : le courant s’arrête là.`
            : suLd(e) && e.n !== q.c
              ? `Par là, tu alimentes *${e.n}*. On cherche ${q.c}.`
              : 'Une impasse : au bout, un contact est ouvert, ou ce n’est pas le bon récepteur.';
        pan();
      };
    svg();
    pan();
    // au doigt : on touche, ou on glisse le long du circuit
    const sc = $('#bsc');
    let der = -1;
    const ou = e => {
      const z = document.elementFromPoint(e.clientX, e.clientY),
        g = z && z.closest('[data-e]');
      return g ? +g.dataset.e : -1;
    };
    sc.style.touchAction = q.v || q.p ? 'manipulation' : 'none';
    sc.onpointerdown = e => {
      const k = ou(e);
      der = k;
      if (k >= 0) touche(k);
    };
    sc.onpointermove = e => {
      if (q.v || q.p || !(e.buttons || e.pointerType === 'touch')) return;
      const k = ou(e);
      if (k >= 0 && k !== der) {
        der = k;
        touche(k, true);
      }
    };
  };
  const bilan = () => {
    const s = suS(),
      et = err === 0 ? 3 : err <= 2 ? 2 : 1;
    s[ix] = Math.max(s[ix] || 0, et);
    prNote('cab', [0, 0.4, 0.75, 1][et], 0.7);
    paNote([0, 0.55, 0.8, 1][et]);
    save();
    app.innerHTML = `<div class="bo-at bo-fact"><div class="bo-sc" style="aspect-ratio:360/${M.H};border-radius:20px">${boSvg(suDessin(M, { s: {} }), 360, M.H, 'class="su-s"')}</div><h2 class="bo-q" style="margin-top:16px">${esc(M.n)} <span class="stars">${starsH(et)}</span></h2><p class="bo-par">${et === 3 ? 'Sans une erreur. Tu lis ce schéma.' : `${err} étape${err > 1 ? 's' : ''} à refaire pour les trois étoiles.`}</p><button class="btn y bo-go pa-nx" id="bgo">${ix + 1 < SU_N.length ? 'Schéma suivant' : 'Terminer'}</button><button class="btn" id="bre">Refaire celui-ci</button><button class="btn pa-nx" id="bli">Tous les schémas</button></div>`;
    scrollTo(0, 0);
    fxSound('win');
    if (et === 3) fxConfetti($('.bo-q'), 50);
    $('#bgo').onclick = () =>
      ix + 1 < SU_N.length && (isPro() || ix + 1 < 2) ? go(() => suJoue(ix + 1, back)) : go(back);
    $('#bre').onclick = () => go(() => suJoue(ix, back));
    $('#bli').onclick = () => go(back);
  };
  pas();
}
function suHome(back = home) {
  const s = suS(),
    nx = SU_N.findIndex((_, i) => !s[i]),
    lib = i => isPro() || i < 2;
  app.innerHTML = `<div class="wrap ec-h"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ec-hero su-hero"><div class="mm-ico">${ic('schema')}</div><div><h2>Suivre le courant</h2><p>Sur le schéma, trait par trait : de la phase au neutre, puis tout seul face à une panne.</p></div></header>
 <button class="btn y rn-go" id="go">${ic('play')} ${nx < 0 ? 'Un schéma au hasard' : nx ? 'Continuer' : 'Commencer'}</button>
 <ol class="ec-l">${SU_N.map((m, i) => `<li><button data-l="${i}" class="${i === nx ? 'on' : ''}"><i>${s[i] ? '✓' : i + 1}</i><span><b>${m.n}</b></span>${lib(i) ? starsH(s[i] || 0) : ic('lock')}</button></li>`).join('')}</ol>
 <p class="note">Tous ces schémas sont dessinés comme au CAP : la phase en haut, le neutre en bas, les contacts au repos, et chaque circuit de haut en bas.</p>${anRow(ANIMS.filter(a => ['developpe', 'contacts', 'contacteur', 'inversion'].includes(a.id)))}</div>`;
  const va = i =>
    go(() =>
      lib(i) ? suJoue(i, () => suHome(back)) : proScreen(() => suHome(back), 'la suite des schémas')
    );
  $('#bk').onclick = () => go(back);
  $('#go').onclick = () => va(nx < 0 ? ri(0, SU_N.length - 1) : nx);
  $$('[data-l]').forEach(b => (b.onclick = () => va(+b.dataset.l)));
}
