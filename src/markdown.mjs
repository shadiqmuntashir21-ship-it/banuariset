import { E, safeUrl } from './utils.mjs';

function inlineMd(escaped) {
  let s = escaped;
  s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, rawUrl) => {
    const u = safeUrl(rawUrl.replace(/&amp;/g, '&'));
    return u ? `<figure class="md-fig"><img src="${E(u)}" alt="${alt}" loading="lazy">${alt ? `<figcaption>${alt}</figcaption>` : ''}</figure>` : '';
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, rawUrl) => {
    const u = safeUrl(rawUrl.replace(/&amp;/g, '&'));
    if (!u) return txt;
    const ext = /^https?:\/\//.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${E(u)}"${ext}>${txt}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^\*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/(^|[^_])_([^_\n]+)_/g, '$1<em>$2</em>');
  return s;
}

export function renderMarkdown(md) {
  const lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^---+$/.test(line.trim())) { out.push('<hr>'); i++; continue; }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const lvl = Math.min(4, Math.max(2, h[1].length));
      out.push(`<h${lvl}>${inlineMd(E(h[2].trim()))}</h${lvl}>`);
      i++; continue;
    }
    if (/^>\s?/.test(line)) {
      const q = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { q.push(inlineMd(E(lines[i].replace(/^>\s?/, '')))); i++; }
      out.push(`<blockquote>${q.join('<br>')}</blockquote>`);
      continue;
    }
    if (/^\|.+\|\s*$/.test(line) && i + 1 < lines.length && /^\|[\s:|\-]+\|\s*$/.test(lines[i + 1])) {
      const parseRow = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => inlineMd(E(c.trim())));
      const head = parseRow(line);
      i += 2;
      const bodyRows = [];
      while (i < lines.length && /^\|.+\|\s*$/.test(lines[i])) { bodyRows.push(parseRow(lines[i])); i++; }
      out.push('<div class="table-wrap"><table><thead><tr>' + head.map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>' + bodyRows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) { items.push(`<li>${inlineMd(E(lines[i].replace(/^[-*]\s+/, '')))}</li>`); i++; }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) { items.push(`<li>${inlineMd(E(lines[i].replace(/^\d+\.\s+/, '')))}</li>`); i++; }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>\s?|[-*]\s|\d+\.\s|\|.+\|\s*$|---+$)/.test(lines[i])) {
      para.push(inlineMd(E(lines[i])));
      i++;
    }
    out.push(`<p>${para.join('<br>')}</p>`);
  }
  return out.join('\n');
}

export function renderReferences(text) {
  const items = String(text || '').split('\n').map(s => s.trim()).filter(Boolean);
  if (!items.length) return '';
  return '<ol class="ref-list">' + items.map(x => `<li>${inlineMd(E(x))}</li>`).join('') + '</ol>';
}

export function estimateReadingTime(text) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
