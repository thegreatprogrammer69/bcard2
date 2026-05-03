export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return <div><h2 className="text-2xl font-semibold">{title}</h2>{description ? <p>{description}</p> : null}</div>;
}
