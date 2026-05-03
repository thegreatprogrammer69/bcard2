import { getAllSkills } from '@/lib/data';
import { SkillMatrix } from '@/components/skills/SkillMatrix';

export function SkillsOverview() {
  return <section className="mt-14"><h2 className="mb-5 text-2xl font-semibold">Skills Overview</h2><SkillMatrix categories={getAllSkills().slice(0, 4)} /></section>;
}
