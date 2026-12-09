import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { InfoCard } from "@/components/info-card";
import { Code2, Network, Server, ShieldCheck, Database, Cloud, BrainCircuit, LineChart, Clapperboard, Wrench } from "lucide-react";

const areas = [
  [Code2, "Software & application development", "Design, build, test and maintain digital applications across platforms.", ["Web applications", "Mobile applications", "Desktop software", "APIs"]],
  [Network, "Networking & communications", "Configure, manage and troubleshoot connected systems and network environments.", ["TCP/IP", "Routing & switching", "LAN/WAN", "Network troubleshooting"]],
  [Server, "Systems administration", "Work with operating systems, services, users, permissions and system reliability.", ["Linux", "Windows", "Server administration", "System maintenance"]],
  [ShieldCheck, "Cybersecurity", "Apply security principles to protect applications, systems, networks and information.", ["Secure coding", "Access control", "Security fundamentals", "Vulnerability awareness"]],
  [Database, "Database engineering", "Design structured data systems and manage reliable persistence and retrieval.", ["PostgreSQL", "MySQL", "SQL", "Normalization"]],
  [Cloud, "Cloud & DevOps", "Support reproducible development, deployment and application operations.", ["Docker", "Git & GitHub", "CI/CD concepts", "Deployment"]],
  [BrainCircuit, "AI & machine learning", "Explore intelligent systems, model integration, automation and computer vision.", ["Python", "OpenCV", "ONNX Runtime", "Model integration"]],
  [LineChart, "Data science & analytics", "Use programming and statistical thinking to explore, transform and communicate data.", ["Pandas", "NumPy", "Statistics", "Visualization"]],
  [Clapperboard, "Multimedia technology", "Work with digital audio, images and video through processing and delivery workflows.", ["Image processing", "Video encoding", "Compression", "Streaming"]],
  [Wrench, "IT support & hardware", "Diagnose technical issues and support users, devices and computing environments.", ["Hardware support", "Software installation", "Troubleshooting", "Maintenance"]]
] as const;

export default function ITPage() {
  return <><PageHero kicker="FULL-SPECTRUM IT" title="Technology from infrastructure to intelligence." intro="A broad IT practice spanning software, networks, systems, security, databases, cloud, AI, data, multimedia and technical support."/><section className="container section-block"><SectionHeading kicker="TECHNICAL DOMAINS" title="Connected areas of expertise." description="These capability areas describe the breadth of my IT interests and practice. Specific tools and proficiency can be expanded with verified project evidence."/><div className="capability-grid">{areas.map(([icon,title,text,tags]) => <InfoCard key={title} icon={icon} title={title} text={text} tags={[...tags]}/>)}</div></section></>;
}
