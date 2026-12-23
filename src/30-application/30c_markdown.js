/**
 * Mini-markdown des cours
 *
 * Transforme le texte des cours (titres, listes, tableaux, encadrés, exemples « ~ ») en HTML.
 * figs : { titre de section : nom de figure } (19h_figures.js).
 */

function inl(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.+?)\*/g, '<i>$1</i>');
}
function md(src, figs = null) {
  const out = [];
  let ul = false,
    tb = null;
  const close = () => {
    if (ul) {
      out.push('</ul>');
      ul = false;
    }
    if (tb) {
      out.push(
        '<div class="scroll"><table><thead><tr>' +
          tb[0].map(c => `<th>${inl(c)}</th>`).join('') +
          '</tr></thead><tbody>' +
          tb
            .slice(1)
            .map(r => '<tr>' + r.map(c => `<td>${inl(c)}</td>`).join('') + '</tr>')
            .join('') +
          '</tbody></table></div>'
      );
      tb = null;
    }
  };
  for (let ln of src.split('\n')) {
    ln = ln.trim();
    if (ln.startsWith('|')) {
      if (ul) {
        out.push('</ul>');
        ul = false;
      }
      (tb || (tb = [])).push(
        ln
          .replace(/^\||\|$/g, '')
          .split('|')
          .map(c => c.trim())
      );
      continue;
    }
    if (tb) close();
    if (!ln) {
      close();
      continue;
    }
    if (ln.startsWith('- ')) {
      if (!ul) {
        out.push('<ul>');
        ul = true;
      }
      out.push(`<li>${inl(ln.slice(2))}</li>`);
      continue;
    }
    close();
    if (ln.startsWith('## ')) out.push(`<h4>${inl(ln.slice(3))}</h4>`);
    else if (ln.startsWith('# ')) {
      out.push(`<h3>${inl(ln.slice(2))}</h3>`);
      const f =
        figs &&
        figs[
          ln
            .slice(2)
            .replace(/^\d+\.\s*/, '')
            .replace(/\*/g, '')
        ];
      if (f && FIG[f]) out.push(FIG[f]());
    } else if (ln.startsWith('~ '))
      out.push(`<div class="chant"><b>Sur le terrain</b>${inl(ln.slice(2))}</div>`);
    else if (ln.startsWith('> ')) out.push(`<div class="key">${inl(ln.slice(2))}</div>`);
    else if (ln.startsWith('! ')) out.push(`<div class="warn">${inl(ln.slice(2))}</div>`);
    else if (ln.startsWith('= ')) out.push(`<div class="fx">${inl(ln.slice(2))}</div>`);
    else out.push(`<p>${inl(ln)}</p>`);
  }
  close();
  return out.join('');
}
