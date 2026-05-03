import { getSkillsByCategory } from '@/src/lib/data';
export default function SkillsPage() {
  const groups = getSkillsByCategory();
  return <div><h1 className="text-3xl font-bold">Skills</h1><div className="mt-6 grid gap-4 md:grid-cols-2">{groups.map((g)=><section key={g.slug} className="rounded-lg border p-4"><h2 className="font-semibold">{g.title}</h2><ul className="mt-2 list-inside list-disc">{g.items.map((it)=><li key={it}>{it}</li>)}</ul></section>)}</div></div>;
}
