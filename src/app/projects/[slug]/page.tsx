import { notFound } from 'next/navigation';
import { getProjectBySlug } from '@/lib/data';
import { ProjectCaseStudyLayout } from '@/components/projects/ProjectCaseStudyLayout';

export default async function ProjectCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.hasCaseStudy) notFound();
  return <ProjectCaseStudyLayout project={project} />;
}
