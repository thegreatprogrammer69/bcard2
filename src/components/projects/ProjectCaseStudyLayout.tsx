import type { Project } from '@/types/project';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ProjectCaseStudyLayout({ project }: { project: Project }) {
  return <article className="space-y-8"><SectionHeading title={project.title} description={project.longDescription} />{project.caseStudySections?.map((section)=><section key={section.title} className="space-y-2"><h3 className="text-xl font-semibold">{section.title}</h3><p className="text-slate-700 dark:text-slate-300">{section.content}</p></section>)}</article>;
}
