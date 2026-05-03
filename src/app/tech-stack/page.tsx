import { TechStackGrid } from '@/components/skills/TechStackGrid';
import { getAllSkills } from '@/lib/data';
export default function TechStackPage(){return <section><h1 className="mb-6 text-3xl font-bold">Tech Stack</h1><p className="mb-6 text-slate-600 dark:text-slate-300">Structured technical coverage across core engineering areas.</p><TechStackGrid categories={getAllSkills()} /></section>}
