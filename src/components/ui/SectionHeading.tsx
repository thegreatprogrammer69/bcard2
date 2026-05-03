export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-6 space-y-2">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>
      {description ? <p className="text-slate-600 dark:text-slate-300">{description}</p> : null}
    </div>
  );
}
