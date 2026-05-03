import { getContacts } from '@/lib/data';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';

export function ContactSection() {
  const contacts = getContacts();
  return <section className="mt-14 rounded-xl border p-6"><h2 className="text-2xl font-semibold">Contacts</h2><p className="mt-2 text-slate-600 dark:text-slate-300">Open to interesting engineering projects and technical conversations.</p><div className="mt-4 space-y-2"><a className="block" href={`mailto:${contacts.email}`}>{contacts.email}</a><a className="block" href={contacts.telegram}>Telegram</a><CopyEmailButton email={contacts.email} /></div></section>;
}
