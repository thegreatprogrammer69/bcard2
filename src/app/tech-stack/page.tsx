import { getAllSkills } from '@/lib/data';

export default function TechStackPage() {
  const groups = getAllSkills();
  return <div><h1 className="mb-4 text-3xl font-semibold">Tech Stack</h1><p className="mb-4">Structured view of tools across engineering areas.</p>{groups.map((g) => <div key={g.id} className="mb-3 rounded border p-3"><strong>{g.title}:</strong> {g.skills.slice(0, 6).join(', ')}</div>)}</div>;
}
