import { getContacts, getSiteInfo } from '@/lib/data';

export function Footer() {
  const site = getSiteInfo();
  const contacts = getContacts();
  return (
    <footer className="mt-16 border-t py-8">
      <div className="mx-auto max-w-6xl px-4 text-sm text-slate-600 dark:text-slate-300">
        <p className="font-medium">{site.name} — {site.headline}</p>
        <p>{contacts.email} · {contacts.telegram}</p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
