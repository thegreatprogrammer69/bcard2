import { notFound } from 'next/navigation';
import { markdownToHtml } from '@/src/lib/markdown';
import { getBlogPostBySlug } from '@/src/lib/data';
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const post = getBlogPostBySlug(slug); if (!post || post.status !== 'published') notFound(); return <article><h1 className="text-3xl font-bold">{post.title}</h1><div className="prose mt-6 dark:prose-invert" dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }} /></article>; }
