import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import type { BlogPost } from '@/types/blog';

export function BlogCard({ post }: { post: BlogPost }) {
  return <Card><p className="text-xs text-slate-500">{post.date}</p><h3 className="text-lg font-semibold">{post.title}</h3><p className="text-sm text-slate-600 dark:text-slate-300">{post.excerpt}</p><Link className="mt-3 inline-block text-sm underline" href={`/blog/${post.slug}`}>Read article</Link></Card>;
}
