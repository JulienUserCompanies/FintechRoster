// Small Markdown renderer for blog and trend bodies (no dependencies).
// Supports: ## / ### headings, paragraphs, - and 1. lists (one level, plus indented
// sub-items), **bold**, *italic*, `code`, [links](url), > quotes, --- rules and
// GitHub-style | tables |. Raw HTML lines starting with "<" are passed through.
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slugify = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function inline(s, site = '') {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, t, u, title) => {
    const ext = /^https?:\/\//.test(u) && !(site && u.startsWith(site));
    return `<a href="${u}"${title ? ` title="${title}"` : ''}${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${t}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`);
}

export function markdown(src, site = '') {
  const lines = src.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  const isList = l => /^\s*([-*+]|\d+[.)])\s+/.test(l);
  const isBlockStart = l => /^(#{1,6}\s|>|\s*([-*+]|\d+[.)])\s|---+\s*$|\||<)/.test(l);
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,6})\s+(.*?)\s*#*$/))) {
      const n = m[1].length, h = inline(m[2], site);
      out.push(`<h${n} id="${slugify(h)}">${h}</h${n}>`); i++; continue;
    }
    if (/^---+\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
    if (l.startsWith('<')) { const b = []; while (i < lines.length && lines[i].trim()) b.push(lines[i++]); out.push(b.join('\n')); continue; }
    if (l.startsWith('>')) {
      const b = []; while (i < lines.length && lines[i].startsWith('>')) b.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${markdown(b.join('\n'), site)}</blockquote>`); continue;
    }
    if (l.startsWith('|') && i + 1 < lines.length && /^\|?\s*:?-+/.test(lines[i + 1])) {
      const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(l); i += 2; const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]));
      out.push(`<table><thead><tr>${head.map(c => `<th>${inline(c, site)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inline(c, site)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      continue;
    }
    if (isList(l)) {
      const ordered = /^\s*\d+[.)]/.test(l);
      const items = [];
      while (i < lines.length && (isList(lines[i]) || (lines[i].trim() && /^\s{2,}/.test(lines[i])) || (!lines[i].trim() && i + 1 < lines.length && isList(lines[i + 1])))) {
        const cur = lines[i];
        if (!cur.trim()) { i++; continue; }
        if (/^\S/.test(cur) && isList(cur)) items.push({ text: cur.replace(/^\s*([-*+]|\d+[.)])\s+/, ''), sub: [] });
        else if (isList(cur)) items[items.length - 1].sub.push(cur.replace(/^\s*([-*+]|\d+[.)])\s+/, ''));
        else items[items.length - 1].text += ' ' + cur.trim();
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map(it => `<li>${inline(it.text, site)}${it.sub.length ? `<ul>${it.sub.map(s => `<li>${inline(s, site)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</${tag}>`);
      continue;
    }
    const p = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) p.push(lines[i++].trim());
    if (!p.length) p.push(lines[i++].trim());
    out.push(`<p>${inline(p.join(' '), site)}</p>`);
  }
  return out.join('\n');
}
