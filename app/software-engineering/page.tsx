import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { InfoCard } from "@/components/info-card";
import { Code2, Smartphone, Monitor, Workflow, Database, TestTube2 } from "lucide-react";

const items = [
  [Code2, "Web engineering", "Responsive, accessible web interfaces and full-stack applications.", ["Next.js", "React", "TypeScript", "HTML/CSS"]],
  [Smartphone, "Mobile development", "Mobile application concepts and cross-platform development.", ["Flutter", "Dart", "Mobile UI", "API integration"]],
  [Monitor, "Desktop applications", "Utility and productivity software for desktop environments.", ["C++", "Python", "VB.NET", "GUI concepts"]],
  [Workflow, "Backend & APIs", "Application logic, service boundaries, validation and API design.", ["NestJS", "FastAPI", "PHP", "REST APIs"]],
  [Database, "Data architecture", "Relational modelling, normalization, queries and persistence.", ["PostgreSQL", "MySQL", "Prisma", "SQL"]],
  [TestTube2, "Quality & delivery", "Version control, testing, debugging and maintainable implementation.", ["Git", "GitHub", "Postman", "Docker"]]
] as const;

export default function EngineeringPage() {
  return <><PageHero kicker="SOFTWARE ENGINEERING" title="From problem definition to working software." intro="I work across application layers, combining interface development, backend engineering, databases and practical delivery tools."/><section className="container section-block"><SectionHeading kicker="ENGINEERING PRACTICE" title="Build with structure and intent."/><div className="capability-grid">{items.map(([icon,title,text,tags]) => <InfoCard key={title} icon={icon} title={title} text={text} tags={[...tags]}/>)}</div></section></>;
}
