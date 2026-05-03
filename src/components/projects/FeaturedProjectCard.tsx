import { ProjectCard } from '@/components/projects/ProjectCard';
import type { Project } from '@/types/project';

export function FeaturedProjectCard({ project }: { project: Project }) {
  return <ProjectCard project={project} />;
}
