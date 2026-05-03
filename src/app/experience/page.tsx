import { getExperienceItems } from '@/lib/data';

export default function ExperiencePage() {
  const items = getExperienceItems();
  return <div><h1 className="mb-4 text-3xl font-semibold">Experience</h1><div className="space-y-3">{items.map((i) => <div key={i.id} className="rounded-lg border p-4"><h2>{i.title}</h2><p>{i.description}</p></div>)}</div></div>;
}
