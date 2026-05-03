import { getAchievements } from '@/lib/data';
export default function AchievementsPage(){return <section><h1 className="mb-6 text-3xl font-bold">Achievements</h1><div className="grid gap-4 md:grid-cols-2">{getAchievements().map((item)=><div key={item.title} className="rounded-lg border p-4"><h3 className="font-semibold">{item.title}</h3><p>{item.description}</p></div>)}</div></section>}
