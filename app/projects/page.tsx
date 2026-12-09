import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Github, ExternalLink, Code2, Leaf, Users } from "lucide-react";

const projects = [
  { no: "01", icon: Users, category: "FULL-STACK · SOCIAL IMPACT", title: "TechLink", desc: "A volunteer and organization-events platform intended to connect people with meaningful opportunities and community initiatives.", stack: ["NestJS", "Next.js", "TypeScript", "Prisma", "PostgreSQL"], status: "Project development", github: "https://github.com/KRANCHEZJB/TechLink" },
  { no: "02", icon: Code2, category: "WEB APPLICATION · SDG", title: "SDG Talent Bridge", desc: "A student–NGO matching platform concept built around skills, portfolios, organizational needs and Sustainable Development Goals.", stack: ["PHP", "PostgreSQL", "HTML", "CSS", "JavaScript"], status: "Project development", github: "https://github.com/KRANCHEZJB" },
  { no: "03", icon: Leaf, category: "COMPUTER VISION · AGRITECH", title: "Crop Disease Detection", desc: "A computer vision project exploring crop-leaf image analysis and ONNX model inference to support disease identification.", stack: ["C++", "OpenCV", "ONNX Runtime"], status: "Prototype / experimentation", github: "https://github.com/KRANCHEZJB" }
];

export default function ProjectsPage() {
  return <><PageHero kicker="SELECTED TECHNICAL WORK" title="Projects, experiments and implementation." intro="A growing collection of practical work across full-stack platforms, data-driven applications and computer vision. Each project will gain deeper documentation as its implementation matures."/><section className="container section-block"><SectionHeading kicker="PROJECT PORTFOLIO" title="Building in public, learning by doing."/><div className="project-list">{projects.map(p => { const Icon = p.icon; return <article className="project-detail" key={p.no}><div className="project-detail-top"><span>{p.no} / {p.category}</span><span className="status-pill">{p.status}</span></div><div className="project-detail-main"><div className="project-icon"><Icon size={25}/></div><div><h2>{p.title}</h2><p>{p.desc}</p><div className="tag-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div><a className="text-link project-github" href={p.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub / project profile <ExternalLink size={13}/></a></div></div></article>; })}</div></section></>;
}
