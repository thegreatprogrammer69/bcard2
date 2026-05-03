import Link from 'next/link';
import { getContacts, getSiteInfo } from '@/src/lib/data';

export function Footer() {
  const site = getSiteInfo();
  const contacts = getContacts();
  return (
    <footer className="mt-16 border-t py-8">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-3">
        <div><p className="font-semibold">{site.name}</p><p>{site.headline}</p></div>
        <div><p>{contacts.email}</p><a href={contacts.telegram}>Telegram</a></div>
        <div className="space-x-3"><Link href="/projects">Projects</Link><Link href="/blog">Blog</Link></div>
      </div>
    </footer>
  );
}
