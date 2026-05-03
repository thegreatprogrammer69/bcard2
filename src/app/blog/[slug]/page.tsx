import { notFound } from 'next/navigation';
import { getBlogPostBySlug } from '@/lib/data';
import { MarkdownContent } from '@/components/blog/MarkdownContent';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post || post.status !== 'published') notFound();
  return <article><h1 className="mb-4 text-3xl font-bold">{post.title}</h1><MarkdownContent markdown={post.content} /></article>;
}
