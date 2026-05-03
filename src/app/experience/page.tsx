import { getExperienceItems } from '@/src/lib/data';
export default function ExperiencePage() {
  const items = getExperienceItems();
  return <div><h1 className="text-3xl font-bold">Experience</h1><div className="mt-6 space-y-4">{items.map((i)=><article key={i.title} className="rounded-lg border p-4"><p className="text-sm">{i.year}</p><h2 className="font-semibold">{i.title}</h2><p>{i.description}</p></article>)}</div></div>;
}
