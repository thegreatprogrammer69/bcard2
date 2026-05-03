import { SkillMatrix } from '@/components/skills/SkillMatrix';
import type { SkillCategory } from '@/types/skill';

export function TechStackGrid({ categories }: { categories: SkillCategory[] }) {
  return <SkillMatrix categories={categories} />;
}
