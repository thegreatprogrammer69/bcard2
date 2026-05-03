import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { getFeaturedProjects, getSiteInfo } from '@/lib/data';

export default function HomePage() {
  const site = getSiteInfo();
  const featured = getFeaturedProjects();
  return (
    <div className="space-y-12">
      <section className="rounded-2xl border bg-gradient-to-br from-white to-slate-100 p-8 dark:from-slate-900 dark:to-slate-800">
        <p>{site.age}, {site.location}</p>
        <h1 className="mt-3 text-4xl font-bold">{site.headline}</h1>
        <p className="mt-4 max-w-3xl">{site.subheadline} My main focus is C++, Go, Linux, architecture, backend systems and practical engineering.</p>
        <div className="mt-6 flex gap-3">
          <Button href="/projects">View projects</Button>
          <Button href="/contacts" variant="secondary">Contact me</Button>
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold">Featured Projects</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((project) => (
            <article key={project.slug} className={`rounded-xl border p-5 ${project.highlighted ? 'border-amber-400' : ''}`}>
              <h3 className="font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm">{project.summary}</p>
              <Link href={`/projects/${project.slug}`} className="mt-3 inline-block text-sm underline">Read case study</Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
