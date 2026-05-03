export function markdownToHtml(markdown: string): string {
  return markdown
    .split('\n')
    .map((line) => {
      if (line.startsWith('## ')) return `<h2>${line.replace('## ', '')}</h2>`;
      return line.trim().length ? `<p>${line}</p>` : '';
    })
    .join('');
}
