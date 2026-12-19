"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight, Github, Linkedin } from "lucide-react";

const nav = [
  ["Home", "/"], ["About", "/about"], ["IT & Technology", "/it-technology"],
  ["Engineering", "/software-engineering"], ["AI & Data", "/ai-data-science"],
  ["Projects", "/projects"], ["Forex", "/forex"], ["Experience", "/experience"],
  ["Certifications", "/certifications"], ["Contact", "/contact"]
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <div className="nav-wrap container">
          <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">K</span><span>KRANCHEZ<span className="brand-dot">.</span><small>FRANCIS GACHOKI</small></span></Link>
          <nav className={`main-nav ${open ? "nav-open" : ""}`}>
            {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={pathname === href ? "active" : ""}>{label}</Link>)}
          </nav>
          <Link href="/contact" className="nav-cta">Let&apos;s talk <ArrowUpRight size={14} /></Link>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div><Link href="/" className="brand footer-brand"><span className="brand-mark">K</span><span>KRANCHEZ<span className="brand-dot">.</span><small>FRANCIS GACHOKI</small></span></Link><p>Technology, engineered with purpose.</p></div>
          <div className="footer-links"><Link href="/projects">Projects</Link><Link href="/forex">Forex research</Link><Link href="/contact">Contact</Link></div>
          <div className="footer-social"><a href="https://github.com/KRANCHEZJB" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/in/francis-gachoki-323447289/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a></div>
        </div>
        <div className="container copyright">© {new Date().getFullYear()} Francis Gachoki · KRANCHEZ. All rights reserved.</div>
      </footer>
    </>
  );
}
