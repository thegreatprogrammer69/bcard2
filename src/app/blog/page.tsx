import Link from 'next/link';
import { getPublishedBlogPosts } from '@/src/lib/data';
export default function BlogPage(){const posts=getPublishedBlogPosts();return <div><h1 className="text-3xl font-bold">Blog</h1><div className="mt-6 space-y-4">{posts.map((p)=><article key={p.slug} className="rounded-lg border p-4"><h2 className="font-semibold">{p.title}</h2><p>{p.description}</p><Link href={`/blog/${p.slug}`}>Read article</Link></article>)}</div></div>}
