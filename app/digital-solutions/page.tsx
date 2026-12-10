import type { Metadata } from "next";
import PageScrollMotion from "../shared-page-motion";
import SiteMenu from "../site-menu";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "Digital Solutions | Prodcon Tech Services",
  description:
    "Websites, bespoke applications, system integrations, dashboards, Industrial IoT and product-development support shaped around business requirements.",
};

const capabilities = [
  {
    number: "01",
    title: "Website Development",
    copy: "Business websites designed around organisational goals, user needs and scalable digital operations.",
  },
  {
    number: "02",
    title: "Bespoke Application Development",
    copy: "Custom applications tailored to business workflows, operational requirements and the need for connected digital processes.",
  },
  {
    number: "03",
    title: "System Integrations & APIs",
    copy: "Connect tools, platforms and legacy systems to support better information flow and operational continuity.",
  },
  {
    number: "04",
    title: "Data, Analytics & Dashboards",
    copy: "Turn operational data into practical reporting, dashboards and decision-support views.",
  },
  {
    number: "05",
    title: "Industrial IoT (IIoT)",
    copy: "Connect machines, industrial equipment and operational systems through secure Industrial IoT solutions that deliver real-time visibility, predictive insights and improved operational efficiency.",
  },
  {
    number: "06",
    title: "Outsourced Product Development",
    copy: "Access longer-term development support to build, enhance and sustain digital products over time.",
  },
  {
    number: "07",
    title: "UX-Led Engineering",
    copy: "Use an understanding of real user behaviour and business workflows to inform digital solution design.",
  },
];

const iiotCapabilities = [
  "Machine Connectivity",
  "Industrial Sensors & Data Acquisition",
  "Edge Computing",
  "SCADA & PLC Integration",
  "Industrial Dashboards",
  "Real-Time Monitoring",
  "Predictive Maintenance",
  "Asset Performance Management",
  "Energy Monitoring",
  "Operational Analytics",
];

const outcomes = [
  "Establish or improve a business website.",
  "Build an application around a specific workflow.",
  "Connect systems that do not share information effectively.",
  "Create usable visibility from operational data.",
  "Extend capacity for product development, enhancement or ongoing support.",
];

function Arrow() {
  return (
    <svg viewBox="0 0 492 492" aria-hidden="true">
      <path d="M484 227 306 49c-5-5-12-8-19-8s-14 3-19 8l-16 16c-5 5-8 12-8 19s3 14 8 19l104 104H27C12 207 0 219 0 234v23c0 15 12 27 27 27h330L252 389c-5 5-8 12-8 19s3 14 8 19l16 16c5 5 12 8 19 8s14-3 19-8l178-178c5-5 8-12 8-19s-3-14-8-19Z" />
    </svg>
  );
}

export default function DigitalSolutionsPage() {
  return (
    <main className="digital-solutions-page" id="top">
      <SiteMenu />
      <PageScrollMotion page="digital-solutions" />
      <SiteHeader active="digital" />

      <section className="digital-solutions-hero" aria-labelledby="digital-hero-title">
        <div className="digital-hero-gridline" aria-hidden="true" />
        <div className="digital-solutions-hero-copy">
          <p className="digital-kicker"><span /> Digital Solutions</p>
          <h1 id="digital-hero-title">Digital solutions shaped around the way <em>your business works.</em></h1>
          <p>From websites and bespoke applications to integrations, dashboards and product-development support, Prodcon helps organisations turn operational requirements into purposeful digital delivery.</p>
          <div className="digital-hero-actions">
            <a className="digital-primary-link" href="/contact#enquiry-routes">Discuss a Digital Project <Arrow /></a>
            <a className="digital-secondary-link" href="#digital-capabilities">Explore Website Development <span>↓</span></a>
          </div>
        </div>
        <div className="digital-hero-art" aria-hidden="true">
          <span className="digital-hero-orbit digital-hero-orbit-one" />
          <span className="digital-hero-orbit digital-hero-orbit-two" />
          <div className="digital-hero-art-label"><span>Technology · Design · Delivery</span><b>01—06</b></div>
        </div>
        <div className="digital-hero-foot"><span>Digital capability, connected to business needs</span><a href="#digital-capabilities">Scroll to explore <span>↓</span></a></div>
      </section>

      <section className="digital-intro" aria-labelledby="digital-intro-title">
        <div><p className="digital-kicker dark"><span /> The right solution starts with the real requirement</p><span className="digital-section-index">01 / BUSINESS CONTEXT</span></div>
        <div className="digital-intro-copy">
          <h2 id="digital-intro-title">Build for the work—not just the specification.</h2>
          <p>Digital initiatives are more useful when they reflect the people, processes and decisions they need to support. Prodcon works with organisations to understand the requirement and identify a practical route to a website, application, integration or data solution.</p>
          <p>The focus is on digital delivery that is aligned to business workflows, user needs and sustainable operation.</p>
        </div>
      </section>

      <section className="digital-capabilities" id="digital-capabilities" aria-labelledby="digital-capabilities-title">
        <div className="digital-capabilities-heading">
          <div><p className="digital-kicker dark"><span /> Digital capability</p><h2 id="digital-capabilities-title">Explore digital <em>solution areas.</em></h2></div>
        </div>
        <div className="digital-capability-grid">
          {capabilities.map((item) => (
            <article className="digital-capability-card" key={item.number}>
              <span className="digital-capability-number">{item.number}</span>
              <span className="digital-capability-mark" aria-hidden="true"><i /><i /></span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="digital-iiot" aria-labelledby="digital-iiot-title">
        <div className="digital-iiot-copy">
          <p className="digital-kicker"><span /> Industrial IoT</p>
          <h2 id="digital-iiot-title">Transform industrial operations through <em>connected intelligence.</em></h2>
          <p>Prodcon helps organisations leverage Industrial Internet of Things (IIoT) technologies to connect equipment, monitor assets, collect operational data and enable data-driven decision-making.</p>
          <p>Our solutions improve operational visibility, reduce downtime and support predictive maintenance across manufacturing and industrial environments.</p>
        </div>
        <div className="digital-iiot-capabilities">
          <h3>IIoT capabilities</h3>
          <ul>{iiotCapabilities.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul>
        </div>
      </section>

      <section className="digital-fit" aria-labelledby="digital-fit-title">
        <div className="digital-fit-heading"><p className="digital-kicker dark"><span /> Who this is for</p><span className="digital-section-index">02 / FROM REQUIREMENT TO EXECUTION</span></div>
        <div className="digital-fit-content">
          <h2 id="digital-fit-title">For organisations moving from requirement to execution.</h2>
          <p>Digital Solutions are relevant when you need to:</p>
          <ul>{outcomes.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul>
        </div>
      </section>

      <section className="digital-delivery" aria-labelledby="digital-delivery-title">
        <div className="digital-delivery-copy">
          <p className="digital-kicker"><span /> A practical delivery conversation</p>
          <h2 id="digital-delivery-title">Start with the outcome you need to achieve.</h2>
          <p>The most useful first step is a clear discussion of your business context, users, existing systems and intended outcome. We can then help identify the most relevant digital-delivery route.</p>
          <a href="/contact#enquiry-routes">Discuss your requirement <Arrow /></a>
        </div>
        <div className="digital-delivery-visual" aria-hidden="true"><span>01</span><i /><span>02</span><i /><span>03</span></div>
      </section>

      <section className="digital-why" aria-labelledby="digital-why-title">
        <div><p className="digital-kicker dark"><span /> Why Prodcon</p><span className="digital-section-index">CONNECTED CAPABILITY</span></div>
        <div className="digital-why-copy">
          <h2 id="digital-why-title">Technology delivery with the wider business context in view.</h2>
          <p>Digital delivery often intersects with infrastructure, workforce and business communication needs. Prodcon’s broader technology and talent capability helps keep the conversation connected to those practical dependencies.</p>
          <a href="/about">Learn Why Prodcon <Arrow /></a>
        </div>
      </section>

      <section className="digital-contact" aria-labelledby="digital-contact-title">
        <p className="digital-kicker dark"><span /> Start with the need in front of you</p>
        <h2 id="digital-contact-title">Have a digital requirement to discuss?</h2>
        <p>Tell us what you are trying to improve, build or connect. We will help direct the conversation to the relevant digital solution area.</p>
        <div><a href="/contact#enquiry-routes">Discuss a Digital Project <Arrow /></a><a className="digital-contact-secondary" href="/contact#enquiry-routes">Talk to Our Team <Arrow /></a></div>
      </section>

      <footer className="site-footer digital-footer">
        <div className="footer-main">
          <a className="footer-brand" href="/" aria-label="Prodcon home"><img src="/prodcon-logo.png" alt="Prodcon" /><span>Prodcon Tech Services Pvt. Ltd.</span></a>
          <p>Dependable technology, talent and digital solutions for organisations that need practical capability and accountable delivery.</p>
          <nav aria-label="Footer navigation">
            <a href="/">Home</a><a href="/about">About</a><a href="/digital-solutions">Digital Solutions</a><a href="/industries">Industries</a>
            <a href="/services">Services</a><a href="/insights">Insights</a><a href="/careers">Careers</a><a href="/contact">Contact</a>
          </nav>
        </div>
        <div className="footer-legal">© 2026 Prodcon Tech Services Pvt. Ltd. All rights reserved.</div>
      </footer>
    </main>
  );
}
