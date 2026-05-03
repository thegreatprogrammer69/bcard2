import Link from 'next/link';
import { getSiteInfo } from '@/lib/data';

export function Footer() {
  const site = getSiteInfo();
  return <footer className="mt-20 border-t"><div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-2"><div><p className="font-semibold">{site.name}</p><p className="text-sm text-slate-600 dark:text-slate-300">{site.headline}</p></div><div className="space-y-1 text-sm"><a href={`mailto:${site.email}`}>{site.email}</a><a className="block" href={site.telegram}>Telegram</a><Link href="/projects">Projects</Link></div></div></footer>;
}
