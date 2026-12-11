/* Small, deliberately bounded Markdown dialect for portfolio articles. No raw HTML. */
function inline(text, validateLink) {
  const tokens = [];
  const pattern = /`([^`\n]+)`|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\[([^\]\n]+)\]\(([^\s)]+)\)/g;
  let offset = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > offset) tokens.push({ kind: 'text', text: text.slice(offset, match.index) });
    const [, code, bold, italic, label, href] = match;
    if (href) { validateLink(href); tokens.push({ kind: 'link', text: label, href }); }
    else tokens.push({ kind: code ? 'code' : bold ? 'bold' : 'italic', text: code ?? bold ?? italic });
    offset = match.index + match[0].length;
  }
  if (offset < text.length) tokens.push({ kind: 'text', text: text.slice(offset) });
  return tokens;
}

function parseMarkdown(source, { link, image }) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks = [], headings = new Map();
  const inlines = value => inline(value, link);
  const row = line => line.trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim());
  const divider = line => /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line ?? '');
  const isTable = i => lines[i]?.includes('|') && divider(lines[i + 1]);
  const imagePattern = /^!\[([^\]]+)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)\s*$/;
  const listPattern = /^(?:([-+*])|(\d+)\.)\s+(.+)$/;
  const special = i => !lines[i]?.trim() || /^(?:#{1,6}\s|```|>\s|!\[)/.test(lines[i].trim()) || listPattern.test(lines[i].trim()) || isTable(i);
  for (let i = 0; i < lines.length;) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    const fence = line.match(/^```([\w+-]*)\s*$/);
    if (fence) {
      const code = []; i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) code.push(lines[i++]);
      if (i === lines.length) throw new Error('Unclosed Markdown code fence');
      i++; blocks.push({ kind: 'code', language: fence[1], text: code.join('\n') }); continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const title = heading[2].replace(/\s+#+$/, '');
      const base = 'article-' + (title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section');
      const n = (headings.get(base) ?? 0) + 1; headings.set(base, n);
      blocks.push({ kind: 'heading', level: Math.max(2, heading[1].length), id: `${base}-${n}`, text: title }); i++; continue;
    }
    const figure = line.match(imagePattern);
    if (figure) { image(figure[2]); blocks.push({ kind: 'image', alt: figure[1], src: figure[2], caption: figure[3] ?? '' }); i++; continue; }
    if (line.startsWith('![')) throw new Error('Use a standalone image: ![Alt text](/images/file.webp "Optional caption")');
    if (isTable(i)) {
      const header = row(line).map(inlines), rows = []; i += 2;
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        const cells = row(lines[i++]);
        if (cells.length !== header.length) throw new Error('Markdown table row has a different number of columns');
        rows.push(cells.map(inlines));
      }
      blocks.push({ kind: 'table', header, rows }); continue;
    }
    const list = line.match(listPattern);
    if (list) {
      const ordered = !!list[2], items = [], start = ordered ? Number(list[2]) : 1;
      while (i < lines.length) {
        const item = lines[i].trim().match(listPattern);
        if (!item || !!item[2] !== ordered) break;
        items.push(inlines(item[3])); i++;
      }
      blocks.push({ kind: 'list', ordered, start, items }); continue;
    }
    if (/^>\s/.test(line)) {
      const parts = []; while (i < lines.length && /^>\s/.test(lines[i].trim())) parts.push(lines[i++].trim().slice(2));
      blocks.push({ kind: 'quote', content: inlines(parts.join(' ')) }); continue;
    }
    const parts = [line]; i++;
    while (i < lines.length && !special(i)) parts.push(lines[i++].trim());
    blocks.push({ kind: 'paragraph', content: inlines(parts.join(' ')) });
  }
  return blocks;
}
function parseInline(source, validateLink = () => {}) {
  return inline(source, validateLink);
}
module.exports = { parseMarkdown, parseInline };
