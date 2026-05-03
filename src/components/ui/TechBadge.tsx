export function TechBadge({ label }: { label: string }) {
  return <span className="rounded-full border border-slate-300 px-2 py-1 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-200">{label}</span>;
}
