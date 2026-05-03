import { notFound } from 'next/navigation';
import { getBlogPostBySlug } from '@/lib/data';
import { markdownToParagraphs } from '@/lib/markdown';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post || post.status !== 'published') notFound();
  const paragraphs = markdownToParagraphs(post.content);
  return <article className="prose dark:prose-invert"><h1>{post.title}</h1>{paragraphs.map((p) => <p key={p}>{p}</p>)}</article>;
}
