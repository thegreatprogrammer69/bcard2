import { Card } from '@/components/ui/Card';
import { TechBadge } from '@/components/ui/TechBadge';
import { Button } from '@/components/ui/Button';
import type { Project } from '@/types/project';

export function ProjectCard({ project }: { project: Project }) {
  return <Card className={project.highlighted ? 'border-amber-400 ring-1 ring-amber-300' : ''}><p className="text-xs text-slate-500">{project.type}</p><h3 className="mt-1 text-lg font-semibold">{project.title}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{project.description}</p><div className="mt-3 flex flex-wrap gap-2">{project.techStack.map((item)=><TechBadge key={item} label={item} />)}</div>{project.hasCaseStudy ? <div className="mt-4"><Button href={`/projects/${project.slug}`}>Read case study</Button></div> : null}</Card>;
}
