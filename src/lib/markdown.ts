export function markdownToParagraphs(markdown: string): string[] {
  return markdown
    .split('\n\n')
    .map((chunk) => chunk.replace(/^#+\s?/gm, '').trim())
    .filter(Boolean);
}
