import { notFound } from 'next/navigation';
import { getProjectBySlug } from '@/lib/data';

export default async function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return <div className="space-y-6"><h1 className="text-3xl font-semibold">{project.title}</h1>{project.caseStudy?.map((s) => <section key={s.title}><h2 className="text-xl font-semibold">{s.title}</h2>{s.content.map((c) => <p key={c}>{c}</p>)}</section>)}</div>;
}
