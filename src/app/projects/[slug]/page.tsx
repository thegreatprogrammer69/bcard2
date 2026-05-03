import { notFound } from 'next/navigation';
import { getProjectBySlug } from '@/src/lib/data';

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return <div><h1 className="text-3xl font-bold">{project.title}</h1><p className="mt-3">{project.longDescription}</p>{project.caseStudy?.map((s)=><section key={s.title} className="mt-6"><h2 className="text-xl font-semibold">{s.title}</h2>{s.content.map((c)=><p key={c}>{c}</p>)}</section>)}</div>;
}
