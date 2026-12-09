import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Award, ShieldCheck } from "lucide-react";

export default function CertificationsPage() {
  return <><PageHero kicker="CREDENTIALS & ACHIEVEMENTS" title="A place for verified credentials." intro="Professional certifications, technical training and achievements will be displayed with issuing organizations, dates and verification links."/><section className="container section-block"><SectionHeading kicker="CERTIFICATION RECORD" title="Credentials, clearly documented."/><div className="empty-state"><div className="icon-tile"><Award/></div><h3>Certification details to be added</h3><p>Add each completed certification with its exact title, issuing body, issue date, credential ID (if public) and verification URL. This avoids presenting unverified credentials as completed.</p></div><div className="notice-panel"><ShieldCheck size={18}/><p>Only completed and verifiable certifications should be shown as credentials. Courses in progress can be listed separately as professional development.</p></div></section></>;
}
