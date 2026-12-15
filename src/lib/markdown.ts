const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] || character);

export function renderSafeMarkdown(source: string) {
  const escaped = escapeHtml(source || '').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noreferrer">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return escaped.split(/\n\s*\n/).map((block) => {
    const lines = block.split('\n').filter(Boolean);
    if (lines.every((line) => /^[-*] /.test(line))) return '<ul>' + lines.map((line) => '<li>' + line.slice(2) + '</li>').join('') + '</ul>';
    if (lines.length === 1 && /^### /.test(lines[0])) return '<h3>' + lines[0].slice(4) + '</h3>';
    if (lines.length === 1 && /^## /.test(lines[0])) return '<h2>' + lines[0].slice(3) + '</h2>';
    return '<p>' + lines.join('<br />') + '</p>';
  }).join('');
}
