import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Compass, GraduationCap, Lightbulb, Target } from "lucide-react";

export default function AboutPage() {
  return <>
    <PageHero kicker="THE PERSON BEHIND THE WORK" title="Curious by nature. Technical by practice." intro="I am Francis Gachoki, known professionally as KRANCHEZ — an IT professional with a broad interest in how technology is designed, built, secured, operated and improved." />
    <section className="container section-block two-column">
      <div><SectionHeading kicker="MY APPROACH" title="Technology is a connected discipline."/><p className="body-copy">I am interested in the full lifecycle of technology: understanding a problem, designing a system, developing the solution, managing its data, deploying it and supporting it reliably. My interests span software engineering, infrastructure, networking, cybersecurity, AI, data science and multimedia systems.</p><p className="body-copy">I also study the gold market (XAUUSD), combining market structure and price action with options context, volatility, sentiment and quantitative analysis. I treat this as a research and risk-management discipline, separate from my IT services.</p></div>
      <div className="profile-panel"><div className="profile-monogram">FG</div><div className="profile-label">PROFESSIONAL PROFILE</div><h3>Francis Gachoki</h3><p>IT Professional · Software Engineer · Technology Specialist</p><div className="profile-divider"/><div className="profile-row"><span>Education</span><strong>BSc Information Technology</strong></div><div className="profile-row"><span>Institution</span><strong>Dedan Kimathi University of Technology</strong></div><div className="profile-row"><span>Diploma</span><strong>ICT · Meru National Polytechnic</strong></div></div>
    </section>
    <section className="muted-band"><div className="container section-block"><SectionHeading kicker="GUIDING PRINCIPLES" title="How I think about the work."/><div className="capability-grid four-grid"><article className="capability-card"><Compass/><h3>Systems thinking</h3><p>Understand how components interact, not just how individual tools work.</p></article><article className="capability-card"><Lightbulb/><h3>Continuous learning</h3><p>Keep exploring new technologies and strengthen fundamentals through practice.</p></article><article className="capability-card"><Target/><h3>Purposeful delivery</h3><p>Build solutions around real needs, usability, reliability and maintainability.</p></article><article className="capability-card"><GraduationCap/><h3>Technical growth</h3><p>Translate study, experimentation and project work into demonstrable capability.</p></article></div></div></section>
  </>;
}
