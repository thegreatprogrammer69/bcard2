import { getFeaturedProjects } from '@/lib/data';
import { FeaturedProjectCard } from '@/components/projects/FeaturedProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  return <section className="mt-14"><SectionHeading title="Featured Projects" /><div className="grid gap-4 md:grid-cols-2">{projects.map((project)=><FeaturedProjectCard key={project.slug} project={project} />)}</div></section>;
}
