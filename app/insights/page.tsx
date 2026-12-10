import type { Metadata } from "next";
import PageScrollMotion from "../shared-page-motion";
import SiteMenu from "../site-menu";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "Insights | Prodcon Tech Services",
  description:
    "Practical perspectives on workforce planning, IT operations and digital delivery to help business and technology leaders make clearer decisions.",
};

const perspectives = [
  {
    number: "01",
    category: "Workforce planning",
    title: "Build the workforce plan around the work ahead.",
    copy: "Start with the capabilities, timing and responsibilities a project needs. Then decide where permanent roles, contract staffing or specialist expertise make the most sense.",
    question: "What needs to be done, and which skills will move it forward?",
    link: "Explore Talent Solutions",
    href: "/services#talent-solutions",
  },
  {
    number: "02",
    category: "IT operations",
    title: "Make reliability part of the operating plan.",
    copy: "Look beyond individual systems. Consider how support coverage, escalation, ownership and change affect the reliability of the wider environment.",
    question: "Where would disruption affect people or service the most?",
    link: "Explore IT Infrastructure Management",
    href: "/services#it-infrastructure-management",
  },
  {
    number: "03",
    category: "Digital delivery",
    title: "Begin a digital project with the real workflow.",
    copy: "Understand how people work today, where friction appears and what a better experience should enable before settling on features or platforms.",
    question: "What should become easier for the people using it?",
    link: "Explore Digital Solutions",
    href: "/digital-solutions",
  },
  {
    number: "04",
    category: "Technology decisions",
    title: "Ask what the business needs before choosing a solution.",
    copy: "Clarify the outcome, constraints, existing dependencies and future requirements. A vendor-neutral view can help compare options against the need itself.",
    question: "Which requirements are essential, and which are preferences?",
    link: "Explore Consulting & Growth Services",
    href: "/services#consulting-growth-services",
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 492 492" aria-hidden="true">
      <path d="M484 227 306 49c-5-5-12-8-19-8s-14 3-19 8l-16 16c-5 5-8 12-8 19s3 14 8 19l104 104H27C12 207 0 219 0 234v23c0 15 12 27 27 27h330L252 389c-5 5-8 12-8 19s3 14 8 19l16 16c5 5 12 8 19 8s14-3 19-8l178-178c5-5 8-12 8-19s-3-14-8-19Z" />
    </svg>
  );
}

export default function InsightsPage() {
  return (
    <main className="insights-page" id="top">
      <SiteMenu />
      <PageScrollMotion page="insights" />
      <SiteHeader active="insights" />

      <section className="insights-hero" aria-labelledby="insights-hero-title">
        <div className="insights-hero-orbit" aria-hidden="true"><i /><i /><i /></div>
        <div className="insights-hero-copy">
          <p className="insights-kicker"><span /> Insights</p>
          <h1 id="insights-hero-title">Clearer thinking for <em>practical decisions.</em></h1>
          <p>Perspectives on workforce planning, IT operations and digital delivery to help business and technology leaders ask better questions.</p>
          <a className="insights-hero-link" href="#perspectives">Explore perspectives <Arrow /></a>
        </div>
        <div className="insights-hero-foot"><span>People · Technology · Delivery</span><span>Ideas for what comes next</span></div>
      </section>

      <section className="insights-feature" aria-labelledby="insights-feature-title">
        <div className="insights-feature-top"><p className="insights-kicker dark"><span /> A useful place to start</p><span>01 / A BETTER QUESTION</span></div>
        <div className="insights-feature-body">
          <div><h2 id="insights-feature-title">Before choosing a solution, get clear on the outcome.</h2><p>Technology, talent and digital decisions are easier to compare when the business need is clear. Start with what must improve, who is affected and what constraints matter.</p></div>
          <div className="insights-question-list">
            <p><span>01</span>What needs to work better?</p>
            <p><span>02</span>Who needs to be involved?</p>
            <p><span>03</span>How will you know it is working?</p>
          </div>
        </div>
      </section>

      <section className="insights-perspectives" id="perspectives" aria-labelledby="insights-perspectives-title">
        <div className="insights-section-heading">
          <p className="insights-kicker"><span /> Practical perspectives</p>
          <h2 id="insights-perspectives-title">Ideas to take into your next conversation.</h2>
          <p>Use these prompts to frame the requirement, align the right people and make the next step more useful.</p>
        </div>
        <div className="insights-card-grid">
          {perspectives.map((item) => (
            <article className="insight-card" key={item.number}>
              <div className="insight-card-meta"><span>{item.number}</span><span>{item.category}</span></div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="insight-card-question"><span>Consider</span><p>{item.question}</p></div>
              <a href={item.href}>{item.link}<Arrow /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="insights-contact" aria-labelledby="insights-contact-title">
        <p className="insights-kicker dark"><span /> Put the thinking to work</p>
        <h2 id="insights-contact-title">Have a business challenge to work through?</h2>
        <p>Bring us the requirement. We’ll help you identify the right people, technology or digital capability to explore.</p>
        <div><a href="/contact#enquiry-routes">Start a conversation <Arrow /></a><a className="insights-services-link" href="/services">Explore our services <Arrow /></a></div>
      </section>

      <footer className="site-footer insights-footer">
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
