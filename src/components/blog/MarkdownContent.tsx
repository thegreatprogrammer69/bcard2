import { renderSimpleMarkdown } from '@/lib/markdown';

export function MarkdownContent({ markdown }: { markdown: string }) {
  return <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: `<p>${renderSimpleMarkdown(markdown)}</p>` }} />;
}
