import type { Metadata } from "next";
import type { CSSProperties } from "react";
import PageScrollMotion from "../shared-page-motion";
import SiteMenu from "../site-menu";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "Services | Prodcon Tech Services",
  description:
    "Explore Prodcon's talent solutions, IT infrastructure management, digital solutions, and consulting and growth services.",
};

const services = [
  {
    number: "01",
    id: "talent-solutions",
    label: "People",
    title: "Talent Solutions",
    headline: "Bring the right people into the work.",
    copy: "Build the capacity your business needs with flexible and permanent talent solutions for IT and non-IT roles. We work to understand the requirement, the team and the outcomes before connecting you with the right people.",
    details: ["Contract staffing", "Permanent recruitment", "Specialist IT and non-IT talent"],
    action: "Request Talent",
    href: "/contact#enquiry-routes",
    image: "service-talent.webp",
    tone: "light",
  },
  {
    number: "02",
    id: "it-infrastructure-management",
    label: "Technology",
    title: "IT Infrastructure Management",
    headline: "Keep the systems behind your work dependable.",
    copy: "Support a secure, reliable and scalable IT environment with infrastructure management and ongoing IT support shaped around your operating needs.",
    details: ["Infrastructure management", "Ongoing IT support", "Vendor-neutral technology guidance"],
    action: "Schedule a Consultation",
    href: "/contact#enquiry-routes",
    image: "service-infrastructure.webp",
    tone: "dark",
  },
  {
    number: "03",
    id: "digital-solutions",
    label: "Digital delivery",
    title: "Digital Solutions",
    headline: "Make digital work better for people.",
    copy: "Plan and deliver digital experiences around your workflows, users and business goals. Prodcon connects practical technology capability with thoughtful delivery.",
    details: ["Websites and digital experiences", "Applications", "Systems and workflow integrations"],
    action: "Discuss a Digital Project",
    href: "/contact#enquiry-routes",
    image: "service-digital.webp",
    tone: "light",
  },
  {
    number: "04",
    id: "consulting-growth-services",
    label: "Business support",
    title: "Consulting & Growth Services",
    headline: "Turn business priorities into practical next steps.",
    copy: "Get clear, hands-on support across technology decisions, digital communications and business requirements, with guidance shaped around your priorities.",
    details: ["Technology consulting", "Digital communications", "Business and delivery support"],
    action: "Talk to Our Team",
    href: "/contact#enquiry-routes",
    image: "service-consulting.webp",
    tone: "dark",
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 492 492" aria-hidden="true">
      <path d="M484 227 306 49c-5-5-12-8-19-8s-14 3-19 8l-16 16c-5 5-8 12-8 19s3 14 8 19l104 104H27C12 207 0 219 0 234v23c0 15 12 27 27 27h330L252 389c-5 5-8 12-8 19s3 14 8 19l16 16c5 5 12 8 19 8s14-3 19-8l178-178c5-5 8-12 8-19s-3-14-8-19Z" />
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <main className="services-page" id="top">
      <SiteMenu />
      <PageScrollMotion page="services" />
      <SiteHeader active="services" />

      <section className="services-hero" aria-labelledby="services-hero-title">
        <div className="services-hero-gridline" aria-hidden="true" />
        <div className="services-hero-copy">
          <p className="services-kicker"><span /> Services</p>
          <h1 id="services-hero-title">The right capability for <em>what comes next.</em></h1>
          <p>From talent and IT operations to digital delivery, Prodcon brings the right expertise around your business priorities.</p>
          <div className="services-hero-actions">
            <a className="services-primary-link" href="#our-services">Explore our services <Arrow /></a>
            <a className="services-secondary-link" href="/contact#enquiry-routes">Talk to our team <span>↗</span></a>
          </div>
        </div>
        <div className="services-hero-aside">
          <span className="services-orbit services-orbit-one" />
          <span className="services-orbit services-orbit-two" />
          <span className="services-hero-mark">P</span>
          <div className="services-hero-caption"><span>Four connected capabilities</span><span>01 — 04</span></div>
        </div>
        <div className="services-hero-footer"><span>Technology · Talent · Digital</span><a href="#our-services">Scroll to explore <span>↓</span></a></div>
      </section>

      <section className="services-intro" id="our-services" aria-labelledby="services-intro-title">
        <div className="services-intro-label"><p className="services-kicker dark"><span /> How Prodcon can help</p><span className="services-small-index">01 / 04</span></div>
        <div className="services-intro-copy">
          <h2 id="services-intro-title">Support that starts with your requirement.</h2>
          <p>Each organisation has different priorities. We listen first, then connect the relevant people, technology and delivery support to help move the work forward.</p>
        </div>
      </section>

      <div className="services-list">
        {services.map((service) => (
          <section
            className={`service-detail ${service.tone}`}
            id={service.id}
            key={service.id}
            aria-labelledby={`${service.id}-title`}
            style={{ "--service-bg": `url('/${service.image}')` } as CSSProperties}
          >
            <div className="service-detail-number"><span>{service.number}</span><i /></div>
            <div className="service-detail-main">
              <p className="service-detail-label">{service.label}</p>
              <h2 id={`${service.id}-title`}>{service.title}</h2>
              <h3>{service.headline}</h3>
              <p className="service-detail-copy">{service.copy}</p>
            </div>
            <div className="service-detail-side">
              <p>How we can help</p>
              <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <a href={service.href}>{service.action}<Arrow /></a>
            </div>
          </section>
        ))}
      </div>

      <section className="services-approach" aria-labelledby="services-approach-title">
        <div className="services-approach-heading">
          <p className="services-kicker"><span /> How we work</p>
          <h2 id="services-approach-title">Understand first.<br /><em>Deliver with purpose.</em></h2>
          <p>Clear communication and direct accountability stay part of the work from the first conversation through delivery.</p>
        </div>
        <div className="services-approach-steps">
          <article><span>01</span><h3>Understand</h3><p>Get clear on your context, requirements and the outcome you need.</p></article>
          <article><span>02</span><h3>Connect</h3><p>Bring the relevant talent, technology and delivery expertise together.</p></article>
          <article><span>03</span><h3>Move forward</h3><p>Stay focused on practical progress and accountable delivery.</p></article>
        </div>
      </section>

      <section className="services-contact" aria-labelledby="services-contact-title">
        <p className="services-kicker dark"><span /> Start with your priority</p>
        <h2 id="services-contact-title">Tell us what you need to move forward.</h2>
        <p>Whether you are building a team, strengthening IT operations or planning a digital initiative, we’ll connect you with the right Prodcon team.</p>
        <a href="/contact#enquiry-routes">Start a conversation <Arrow /></a>
      </section>

      <footer className="site-footer services-footer">
        <div className="footer-main">
          <a className="footer-brand" href="/" aria-label="Prodcon home"><img src="/prodcon-logo.png" alt="Prodcon" /><span>Prodcon Tech Services Pvt. Ltd.</span></a>
          <p>Dependable technology, talent and digital solutions for organisations that need practical capability and accountable delivery.</p>
          <nav aria-label="Footer navigation">
            <a href="/">Home</a><a href="/about">About</a>
            <a href="/digital-solutions">Digital Solutions</a><a href="/industries">Industries</a>
            <a href="/services">Services</a><a href="/insights">Insights</a>
            <a href="/careers">Careers</a><a href="/contact">Contact</a>
          </nav>
        </div>
        <div className="footer-legal">© 2026 Prodcon Tech Services Pvt. Ltd. All rights reserved.</div>
      </footer>
    </main>
  );
}
