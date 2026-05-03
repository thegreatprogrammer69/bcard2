import { getExperienceItems } from '@/lib/data';

export function TimelinePreview() {
  const items = getExperienceItems().slice(0, 5);
  return <section className="mt-14"><h2 className="mb-5 text-2xl font-semibold">Timeline Preview</h2><div className="space-y-3">{items.map((item)=><div key={item.title} className="rounded-lg border p-4"><p className="text-xs text-slate-500">{item.year}</p><p className="font-medium">{item.title}</p></div>)}</div></section>;
}
