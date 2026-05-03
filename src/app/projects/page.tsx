import { getAllProjects } from '@/lib/data';
import { ProjectCard } from '@/components/projects/ProjectCard';

export default function ProjectsPage() {
  return <section><h1 className="mb-6 text-3xl font-bold">Projects</h1><div className="grid gap-4 md:grid-cols-2">{getAllProjects().map((project)=><ProjectCard key={project.slug} project={project} />)}</div></section>;
}
