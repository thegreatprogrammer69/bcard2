import { getContacts } from '@/lib/data';

export default function ContactsPage() {
  const contacts = getContacts();
  return <div className="space-y-3"><h1 className="text-3xl font-semibold">Contacts</h1><p>Email: {contacts.email}</p><p>Telegram: {contacts.telegram}</p><p>{contacts.note}</p></div>;
}
