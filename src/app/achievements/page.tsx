import { getAchievements } from '@/lib/data';

export default function AchievementsPage() {
  const achievements = getAchievements();
  return <div><h1 className="mb-4 text-3xl font-semibold">Achievements</h1><ul className="space-y-2">{achievements.map((a) => <li key={a.id} className="rounded border p-3">{a.text}</li>)}</ul></div>;
}
