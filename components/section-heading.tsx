export function SectionHeading({ kicker, title, description }: { kicker: string; title: string; description?: string }) {
  return <div className="section-heading"><div className="eyebrow">{kicker}</div><h2 className="section-title">{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}
