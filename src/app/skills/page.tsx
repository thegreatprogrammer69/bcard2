import { getAllSkills } from '@/lib/data';

export default function SkillsPage() {
  const categories = getAllSkills();
  return <div><h1 className="mb-4 text-3xl font-semibold">Skills</h1><div className="grid gap-4 md:grid-cols-2">{categories.map((c) => <section key={c.id} className="rounded-lg border p-4"><h2 className="font-semibold">{c.title}</h2><p className="mt-2 text-sm">{c.skills.join(' · ')}</p></section>)}</div></div>;
}
