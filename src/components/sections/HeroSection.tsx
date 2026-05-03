import { Button } from '@/components/ui/Button';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { getSiteInfo } from '@/lib/data';

export function HeroSection() {
  const site = getSiteInfo();
  return <section className="space-y-6 rounded-2xl border bg-gradient-to-b from-white to-slate-50 p-8 dark:from-slate-900 dark:to-slate-950"><p className="text-sm text-slate-500">{site.age}, {site.location}</p><h1 className="text-4xl font-bold tracking-tight">{site.headline}</h1><p className="max-w-3xl text-slate-700 dark:text-slate-300">I build software across desktop, backend, systems and web. My main focus is C++, Go, Linux, architecture, backend systems and practical engineering.</p><div className="flex flex-wrap gap-3"><Button href="/projects">View projects</Button><Button href="/contacts">Contact me</Button><CopyEmailButton email={site.email} /></div></section>;
}
