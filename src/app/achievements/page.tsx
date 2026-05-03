import { getAchievements } from '@/src/lib/data';
export default function AchievementsPage(){const achievements=getAchievements();return <div><h1 className="text-3xl font-bold">Achievements</h1><div className="mt-6 space-y-3">{achievements.map((a)=><article className="rounded-lg border p-4" key={a.title}><h2 className="font-semibold">{a.title}</h2><p>{a.description}</p></article>)}</div></div>}
