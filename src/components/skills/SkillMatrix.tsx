import { Card } from '@/components/ui/Card';
import { TechBadge } from '@/components/ui/TechBadge';
import type { SkillCategory } from '@/types/skill';

export function SkillMatrix({ categories }: { categories: SkillCategory[] }) {
  return <div className="grid gap-4 md:grid-cols-2">{categories.map((category)=><Card key={category.category}><h3 className="mb-3 font-semibold">{category.category}</h3><div className="flex flex-wrap gap-2">{category.items.map((item)=><TechBadge key={item} label={item} />)}</div></Card>)}</div>;
}
