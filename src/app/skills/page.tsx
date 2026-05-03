import { SkillMatrix } from '@/components/skills/SkillMatrix';
import { getAllSkills } from '@/lib/data';
export default function SkillsPage(){return <section><h1 className="mb-6 text-3xl font-bold">Skills</h1><SkillMatrix categories={getAllSkills()} /></section>}
