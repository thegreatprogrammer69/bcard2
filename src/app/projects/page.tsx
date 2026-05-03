import Link from 'next/link';
import { getAllProjects } from '@/src/lib/data';

export default function ProjectsPage() {
  const projects = getAllProjects();
  return <div><h1 className="mb-6 text-3xl font-bold">Projects</h1><div className="grid gap-4">{projects.map((p)=><article key={p.slug} className={`rounded-xl border p-5 ${p.highlighted ? 'border-amber-400' : ''}`}><h2 className="text-xl font-semibold">{p.title}</h2><p>{p.shortDescription}</p><p className="text-sm">{p.type} · {p.status}</p><Link href={`/projects/${p.slug}`}>Read case study</Link></article>)}</div></div>;
}
