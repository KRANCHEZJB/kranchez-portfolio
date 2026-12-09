import Link from "next/link";
import { ArrowUpRight, Code2, Cpu, Database, Network, ShieldCheck, BarChart3, BriefcaseBusiness, Github, Linkedin, Download } from "lucide-react";
import { TradingViewChart } from "@/components/tradingview-chart";
import { SectionHeading } from "@/components/section-heading";

const capabilities = [
  { icon: Code2, title: "Software engineering", text: "Web, mobile, desktop, APIs and application architecture." },
  { icon: Network, title: "IT infrastructure", text: "Networking, systems administration, hardware and technical support." },
  { icon: ShieldCheck, title: "Security & reliability", text: "Secure development practices, troubleshooting and infrastructure awareness." },
  { icon: Cpu, title: "AI & data science", text: "Python, data processing, computer vision and intelligent automation." },
  { icon: Database, title: "Data engineering", text: "Relational databases, SQL, data modelling and backend systems." },
  { icon: BarChart3, title: "Quantitative markets", text: "XAUUSD research combining options context, volatility, sentiment and price action." }
];

const projects = [
  { tag: "FULL-STACK PLATFORM", name: "TechLink", desc: "A platform connecting volunteers, organizations and community opportunities.", stack: "NestJS · Next.js · Prisma · PostgreSQL", href: "/projects" },
  { tag: "SOCIAL IMPACT TECHNOLOGY", name: "SDG Talent Bridge", desc: "A student-to-NGO talent matching concept built around skills, portfolios and development goals.", stack: "PHP · PostgreSQL · Database design", href: "/projects" },
  { tag: "COMPUTER VISION", name: "Crop Disease Detection", desc: "An image-based crop disease detection project exploring computer vision and model inference.", stack: "C++ · OpenCV · ONNX Runtime", href: "/projects" }
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-chart"><TradingViewChart compact /></div>
        <div className="hero-shade" />
        <div className="hero-content container">
          <div className="eyebrow"><span className="pulse-dot" /> INDEPENDENT IT PROFESSIONAL & TECHNOLOGY BUILDER</div>
          <h1>Engineering technology.<br /><span>Building intelligence.</span></h1>
          <p className="hero-lede">I&apos;m Francis Gachoki — a multidisciplinary IT professional focused on engineering useful software, reliable technology systems and data-informed solutions.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/projects">Explore my work <ArrowUpRight size={17} /></Link>
            <Link className="button button-ghost" href="/contact">Let&apos;s connect</Link>
          </div>
          <div className="hero-meta">
            <span><i className="meta-line" /> SOFTWARE · INFRASTRUCTURE · AI · DATA</span>
            <span className="meta-right">MARKET LENS: XAUUSD</span>
          </div>
        </div>
        <div className="hero-watermark">KRANCHEZ</div>
      </section>

      <section className="container dashboard-section">
        <div className="section-topline">
          <div><div className="eyebrow">MARKET SNAPSHOT</div><h2 className="section-title small-title">Gold market, in focus.</h2></div>
          <Link href="/forex" className="text-link">Explore trading methodology <ArrowUpRight size={15} /></Link>
        </div>
        <div className="market-panel">
          <div className="market-panel-head">
            <div><span className="market-symbol">FOREXCOM:XAUUSD</span><span className="market-subtitle">Gold / U.S. Dollar · TradingView</span></div>
            <span className="live-label"><span className="pulse-dot" /> LIVE FEED</span>
          </div>
          <div className="chart-frame dashboard-chart"><TradingViewChart /></div>
          <div className="market-footnote">Market data and trading availability are provided by TradingView and its selected data provider. Prices may differ across providers.</div>
        </div>
      </section>

      <section className="container section-block">
        <SectionHeading kicker="WHAT I WORK ACROSS" title="A broad view of technology." description="I approach IT as an interconnected discipline — from the devices and networks people depend on to the software and data systems that power modern services." />
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, text }) => <article className="capability-card" key={title}><div className="icon-tile"><Icon size={20} /></div><h3>{title}</h3><p>{text}</p></article>)}
        </div>
        <div className="section-action"><Link href="/it-technology" className="text-link">View full IT capabilities <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="projects-band">
        <div className="container section-block">
          <SectionHeading kicker="SELECTED WORK" title="Ideas translated into systems." description="A selection of projects spanning full-stack development, social impact platforms and computer vision." />
          <div className="project-grid">
            {projects.map((project, i) => <Link href={project.href} className="project-card" key={project.name}>
              <div className="project-index">0{i + 1} <ArrowUpRight size={16} /></div><div className="project-tag">{project.tag}</div><h3>{project.name}</h3><p>{project.desc}</p><div className="project-stack">{project.stack}</div>
            </Link>)}
          </div>
          <div className="section-action"><Link href="/projects" className="text-link">All projects <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>

      <section className="container section-block split-feature">
        <div><div className="eyebrow">QUANTITATIVE MARKET RESEARCH</div><h2 className="section-title">A structured lens on <span className="accent-text">XAUUSD.</span></h2><p className="body-copy">My gold-market process brings together options-market context, volatility and Greeks, sentiment indicators, currency strength, multi-timeframe price action and risk management.</p><Link href="/forex" className="button button-primary">Explore forex analysis <ArrowUpRight size={16} /></Link></div>
        <div className="feature-metrics">
          <div><span>01</span><strong>Options & Greeks</strong><small>Delta · Gamma · Theta · Vega</small></div>
          <div><span>02</span><strong>Volatility & sentiment</strong><small>Implied volatility · Fear & Greed</small></div>
          <div><span>03</span><strong>Price action</strong><small>Structure · Liquidity · POIs</small></div>
          <div><span>04</span><strong>Risk discipline</strong><small>Position sizing · Trade review</small></div>
        </div>
      </section>

      <section className="container cta-section">
        <div><div className="eyebrow">LET&apos;S BUILD SOMETHING USEFUL</div><h2>Have a challenge worth solving?</h2><p>For technology opportunities, projects and professional collaboration, let&apos;s start a conversation.</p></div>
        <Link className="button button-primary" href="/contact">Contact me <ArrowUpRight size={17} /></Link>
      </section>
    </>
  );
}
