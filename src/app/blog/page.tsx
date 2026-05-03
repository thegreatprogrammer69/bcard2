import Link from 'next/link';
import { getPublishedBlogPosts } from '@/lib/data';

export default function BlogPage() {
  const posts = getPublishedBlogPosts();
  return <div className="space-y-4"><h1 className="text-3xl font-semibold">Blog</h1>{posts.map((post) => <article key={post.slug} className="rounded-xl border p-4"><h2>{post.title}</h2><p>{post.description}</p><Link href={`/blog/${post.slug}`}>Read article</Link></article>)}</div>;
}
