import { CopyEmailButton } from '@/src/components/ui/CopyEmailButton';
import { getContacts } from '@/src/lib/data';
export default function ContactsPage(){const c=getContacts();return <div><h1 className="text-3xl font-bold">Contacts</h1><p className="mt-3">{c.note}</p><div className="mt-6 space-y-3"><p>Email: {c.email}</p><a href={c.telegram}>Telegram</a><div><CopyEmailButton email={c.email} /></div></div></div>}
