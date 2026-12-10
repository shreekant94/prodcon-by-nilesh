import type { Metadata } from "next";
import type { CSSProperties } from "react";
import PageScrollMotion from "../shared-page-motion";
import SiteMenu from "../site-menu";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "Industries | Prodcon Tech Services",
  description:
    "Prodcon supports organisations across BFSI, aviation, life sciences, healthcare, media and research with talent, technology and digital delivery.",
};

const industries = [
  {
    number: "01",
    id: "bfsi",
    image: "bfsi",
    icon: "bfsi",
    name: "BFSI",
    label: "Financial services",
    heading: "Technology and talent for always-on operations.",
    copy: "Financial organisations depend on reliable systems, clear processes and capable teams. Prodcon can support workforce requirements, IT operations and digital initiatives around the needs of your business.",
    signals: ["Workforce requirements", "IT infrastructure support", "Digital delivery"],
  },
  {
    number: "02",
    id: "airline-aviation",
    image: "aviation",
    icon: "aviation",
    name: "Airline & Aviation",
    label: "Connected operations",
    heading: "Support for complex, connected environments.",
    copy: "Aviation brings people, systems and operations together across a demanding service environment. Prodcon can help organisations connect the right talent and technology capability to their operating priorities.",
    signals: ["Specialist talent", "Technology operations", "Business and digital support"],
  },
  {
    number: "03",
    id: "pharmaceutical-life-sciences",
    image: "life-sciences",
    icon: "life-sciences",
    name: "Pharmaceutical & Life Sciences",
    label: "Life sciences",
    heading: "Capability to support specialised work.",
    copy: "Life sciences organisations work across specialised teams, information and processes. Prodcon can support workforce needs and technology requirements shaped around the work your teams need to deliver.",
    signals: ["Specialist workforce needs", "Dependable IT environments", "Digital and delivery support"],
  },
  {
    number: "04",
    id: "healthcare-medical-services",
    image: "healthcare",
    icon: "healthcare",
    name: "Healthcare & Medical Services",
    label: "Healthcare",
    heading: "Practical support where service continuity matters.",
    copy: "Healthcare settings rely on people and technology working together every day. Prodcon can help strengthen the capability behind operations through talent, infrastructure support and digital solutions.",
    signals: ["Workforce support", "IT infrastructure management", "Digital projects"],
  },
  {
    number: "05",
    id: "media-entertainment-communications",
    image: "research",
    icon: "media",
    name: "Media, Entertainment & Communications",
    label: "Media and communications",
    heading: "Technology that keeps ideas and delivery moving.",
    copy: "Fast-moving media and communications work depends on adaptable teams and connected digital operations. Prodcon can support the people, systems and projects that help your organisation keep moving.",
    signals: ["Flexible and specialist talent", "Technology support", "Digital experiences"],
  },
  {
    number: "06",
    id: "research-development",
    image: "media",
    icon: "research",
    name: "Research & Development",
    label: "Research and innovation",
    heading: "Specialist capability for work still taking shape.",
    copy: "Research and development teams need room to focus, supported by capable people and dependable technology. Prodcon can help align workforce and IT support with evolving project requirements.",
    signals: ["Specialist talent", "Infrastructure support", "Technology consulting"],
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 492 492" aria-hidden="true">
      <path d="M484 227 306 49c-5-5-12-8-19-8s-14 3-19 8l-16 16c-5 5-8 12-8 19s3 14 8 19l104 104H27C12 207 0 219 0 234v23c0 15 12 27 27 27h330L252 389c-5 5-8 12-8 19s3 14 8 19l16 16c5 5 12 8 19 8s14-3 19-8l178-178c5-5 8-12 8-19s-3-14-8-19Z" />
    </svg>
  );
}

export default function IndustriesPage() {
  return (
    <main className="industries-page" id="top">
      <SiteMenu />
      <PageScrollMotion page="industries" />
      <SiteHeader active="industries" />

      <section className="industries-hero" aria-labelledby="industries-hero-title">
        <div className="industries-hero-copy">
          <p className="industries-kicker"><span /> Industries</p>
          <h1 id="industries-hero-title">Relevant support for <em>different realities.</em></h1>
          <p>Every sector brings its own operating needs. Prodcon connects talent, technology and digital delivery to support the work each organisation needs to move forward.</p>
          <a className="industries-hero-link" href="#sectors">Explore the sectors <Arrow /></a>
        </div>
        <div className="industries-hero-side"><span>01—06</span><p>Capability shaped<br />around the environment.</p><i /></div>
        <div className="industries-hero-footer"><span>Technology · Talent · Digital</span><span>India-wide capability</span></div>
      </section>

      <section className="industries-intro" id="sectors" aria-labelledby="industries-intro-title">
        <div><p className="industries-kicker dark"><span /> Sectors we support</p><span className="industries-intro-count">06 / SECTORS</span></div>
        <div><h2 id="industries-intro-title">Understand the environment. Bring the right capability.</h2><p>Our teams work across a range of business environments, helping organisations address workforce requirements, technology operations and digital delivery.</p></div>
      </section>

      <div className="industries-list">
        {industries.map((industry, index) => (
          <section
            className={`industry-detail ${index % 2 ? "dark" : "light"}`}
            id={industry.id}
            key={industry.id}
            aria-labelledby={`${industry.id}-title`}
            style={{ "--industry-bg": `url('/industry-${industry.image}.webp')` } as CSSProperties}
          >
            <div className="industry-detail-index"><span>{industry.number}</span><i /></div>
            <div className="industry-detail-copy">
              <span className="industry-detail-icon" aria-hidden="true"><img src={`/industry-icons/${industry.icon}.svg`} alt="" /></span>
              <p>{industry.label}</p>
              <h2 id={`${industry.id}-title`}>{industry.name}</h2>
              <h3>{industry.heading}</h3>
              <p className="industry-description">{industry.copy}</p>
            </div>
            <div className="industry-detail-support">
              <span>Relevant support</span>
              <ul>{industry.signals.map((signal) => <li key={signal}>{signal}</li>)}</ul>
              <a href="/contact#enquiry-routes">Discuss your requirement <Arrow /></a>
            </div>
          </section>
        ))}
      </div>

      <section className="industries-approach" aria-labelledby="industries-approach-title">
        <div><p className="industries-kicker"><span /> A consistent approach</p><h2 id="industries-approach-title">The context changes.<br /><em>Accountability stays.</em></h2></div>
        <div className="industries-approach-copy"><p>We begin with your operating context and the people involved. Then we bring together the capability that fits, keep communication direct and stay focused on the outcome.</p><a href="/about">More about Prodcon <Arrow /></a></div>
      </section>

      <section className="industries-contact" aria-labelledby="industries-contact-title">
        <p className="industries-kicker dark"><span /> Let’s understand your environment</p>
        <h2 id="industries-contact-title">Tell us what your sector needs next.</h2>
        <p>Start with your priority. We’ll bring the relevant Prodcon team into the conversation.</p>
        <a href="/contact#enquiry-routes">Talk to Prodcon <Arrow /></a>
      </section>

      <footer className="site-footer industries-footer">
        <div className="footer-main">
          <a className="footer-brand" href="/" aria-label="Prodcon home"><img src="/prodcon-logo.png" alt="Prodcon" /><span>Prodcon Tech Services Pvt. Ltd.</span></a>
          <p>Dependable technology, talent and digital solutions for organisations that need practical capability and accountable delivery.</p>
          <nav aria-label="Footer navigation"><a href="/">Home</a><a href="/about">About</a><a href="/digital-solutions">Digital Solutions</a><a href="/industries">Industries</a><a href="/services">Services</a><a href="/insights">Insights</a><a href="/careers">Careers</a><a href="/contact">Contact</a></nav>
        </div>
        <div className="footer-legal">© 2026 Prodcon Tech Services Pvt. Ltd. All rights reserved.</div>
      </footer>
    </main>
  );
}
