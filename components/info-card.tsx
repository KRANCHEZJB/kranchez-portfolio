import type { LucideIcon } from "lucide-react";

export function InfoCard({ icon: Icon, title, text, tags }: { icon: LucideIcon; title: string; text: string; tags?: string[] }) {
  return <article className="capability-card info-card"><div className="icon-tile"><Icon size={20}/></div><h3>{title}</h3><p>{text}</p>{tags && <div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>}</article>;
}
