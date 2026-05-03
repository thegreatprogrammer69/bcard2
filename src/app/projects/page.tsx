import Link from 'next/link';
import { getAllProjects } from '@/lib/data';

export default function ProjectsPage() {
  const projects = getAllProjects();
  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold">Projects</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.slug} className={`rounded-xl border p-5 ${project.highlighted ? 'border-amber-400 bg-amber-50/40 dark:bg-amber-950/10' : ''}`}>
            <h2 className="font-semibold">{project.title}</h2>
            <p className="mt-2 text-sm">{project.summary}</p>
            <p className="mt-2 text-xs">{project.type} · {project.status}</p>
            <Link href={`/projects/${project.slug}`} className="mt-3 inline-block text-sm underline">Read case study</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
