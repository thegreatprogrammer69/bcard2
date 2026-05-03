import { getPublishedBlogPosts } from '@/lib/data';
import { BlogCard } from '@/components/blog/BlogCard';
export default function BlogPage(){return <section><h1 className="mb-6 text-3xl font-bold">Blog</h1><div className="grid gap-4 md:grid-cols-2">{getPublishedBlogPosts().map((post)=><BlogCard key={post.slug} post={post} />)}</div></section>}
