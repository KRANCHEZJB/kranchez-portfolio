import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function PageHero({ kicker, title, intro, crumb = "KRANCHEZ / EXPLORE" }: { kicker: string; title: string; intro: string; crumb?: string }) {
  return <section className="page-hero"><div className="container"><div className="eyebrow">{crumb}</div><div className="page-hero-grid"><div><div className="eyebrow accent-kicker">{kicker}</div><h1>{title}</h1></div><p>{intro}</p></div></div></section>;
}
