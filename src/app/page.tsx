import Link from 'next/link';
import { CopyEmailButton } from '@/src/components/ui/CopyEmailButton';
import { getContacts, getFeaturedProjects, getSiteInfo } from '@/src/lib/data';

export default function HomePage() {
  const site = getSiteInfo();
  const contacts = getContacts();
  const featured = getFeaturedProjects();
  return (
    <div className="space-y-12">
      <section className="rounded-2xl border bg-gradient-to-br from-white to-slate-100 p-8 dark:from-slate-900 dark:to-slate-800">
        <p>{site.name} · {site.age} · {site.location}</p>
        <h1 className="mt-2 text-4xl font-bold">{site.headline}</h1>
        <p className="mt-4 max-w-3xl">I build software across desktop, backend, systems and web. My main focus is C++, Go, Linux, architecture, backend systems and practical engineering.</p>
        <div className="mt-6 flex gap-3"><Link href="/projects" className="rounded border px-4 py-2">View projects</Link><Link href="/contacts" className="rounded border px-4 py-2">Contact me</Link><CopyEmailButton email={contacts.email} /></div>
      </section>
      <section><h2 className="mb-4 text-2xl font-semibold">Featured projects</h2><div className="grid gap-4 md:grid-cols-2">{featured.map((p)=><article key={p.slug} className={`rounded-xl border p-5 ${p.highlighted ? 'border-amber-400 bg-amber-50/60 dark:bg-amber-900/10' : ''}`}><h3 className="font-semibold">{p.title}</h3><p className="text-sm">{p.shortDescription}</p></article>)}</div></section>
    </div>
  );
}
