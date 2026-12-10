import type { Metadata } from "next";
import PageScrollMotion from "../shared-page-motion";
import SiteMenu from "../site-menu";
import SiteHeader from "../site-header";
import CandidateProfileForm from "./candidate-profile-form";

export const metadata: Metadata = {
  title: "Careers | Prodcon Tech Services",
  description: "Explore a career at Prodcon and share your profile for future opportunities across technology, talent and digital delivery.",
};

const values = [
  ["Meaningful work", "Contribute to technology, workforce and digital initiatives that support how organisations operate, adapt and move forward."],
  ["Continuous learning", "Build knowledge through varied requirements, evolving technologies and exposure to practical business challenges."],
  ["Collaborative culture", "Work with colleagues and stakeholders who value clear communication, shared responsibility and respect for different areas of expertise."],
  ["Professional growth", "Take on work that develops technical, delivery and problem-solving capability over time."],
  ["Customer impact", "See how dependable delivery, relevant skills and thoughtful execution can contribute to delivery work that supports customer priorities and practical business decisions."],
  ["Accountability in practice", "Be part of an organisation that values commitments that can be understood, managed and followed through."],
];

const opportunities = [
  ["Software Engineering", "For professionals who build, enhance and support websites, applications, integrations and other digital experiences around real business workflows."],
  ["IT Infrastructure Management", "For professionals who help organisations maintain productive technology environments through infrastructure, support and operational capability."],
  ["Digital Solutions", "For designers, developers, analysts and digital specialists who turn business requirements into purposeful digital delivery."],
  ["Industrial IoT (IIoT)", "For professionals interested in applying connected technology and data to practical industrial and operational requirements."],
  ["Data & Analytics", "For professionals who help turn operational information into useful reporting, dashboards and decision-support views."],
  ["Project Management", "For delivery professionals who bring structure, communication and accountability to technology and digital initiatives."],
  ["Technical Recruitment", "For recruitment professionals who understand how to connect organisations with relevant technology and specialist talent."],
  ["Business Support", "For professionals who strengthen the teams and business processes that enable dependable customer engagement and delivery."],
];

const steps = [
  ["Application", "Share your resume and a short introduction through the approved candidate channel."],
  ["Initial Discussion", "A relevant team member reviews your experience, interests and potential fit."],
  ["Technical Assessment", "Where applicable, demonstrate the skills relevant to the opportunity."],
  ["Interviews", "Discuss your experience, approach and the requirements of the role in more detail."],
  ["Offer & Onboarding", "If there is a mutual fit, the next steps are confirmed through the appropriate process."],
];

function Arrow() {
  return <svg viewBox="0 0 492 492" aria-hidden="true"><path d="M484 227 306 49c-5-5-12-8-19-8s-14 3-19 8l-16 16c-5 5-8 12-8 19s3 14 8 19l104 104H27C12 207 0 219 0 234v23c0 15 12 27 27 27h330L252 389c-5 5-8 12-8 19s3 14 8 19l16 16c5 5 12 8 19 8s14-3 19-8l178-178c5-5 8-12 8-19s-3-14-8-19Z" /></svg>;
}

function HiringIcon({ step }: { step: number }) {
  const shared = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths = [
    <><path d="M7 3.75h7l4 4v12.5H7z" /><path d="M14 3.75v4h4M9.5 12h5M9.5 15.5h5" /></>,
    <><path d="M5 5.5h13a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" /><path d="M7.5 9.5h8M7.5 12.5h5" /></>,
    <><rect x="5.5" y="5.5" width="13" height="15" rx="2" /><path d="M9 5.5V4h6v1.5M8.5 12l2.2 2.2 4.8-4.8" /></>,
    <><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1z" /><path d="M15 5.4a3 3 0 0 1 0 5.8M17 14a4.5 4.5 0 0 1 3.5 4.4v.6h-3" /></>,
    <><path d="M6 20V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v15" /><path d="M10 20v-5h4v5M4 20h16M13 10h.01" /></>,
  ];
  return <svg viewBox="0 0 24 24" {...shared} aria-hidden="true">{paths[step]}</svg>;
}

export default function CareersPage() {
  return (
    <main className="careers-page" id="top">
      <SiteMenu />
      <PageScrollMotion page="careers" />
      <SiteHeader active="careers" />

      <section className="careers-hero" aria-labelledby="careers-hero-title">
        <div className="careers-hero-copy">
          <p className="careers-kicker"><span /> Careers at Prodcon</p>
          <h1 id="careers-hero-title">Build capability that helps organisations move forward.</h1>
          <p>Prodcon brings together technology, talent and digital solutions to help organisations address the requirements that matter to their operations and growth. We welcome professionals who want to apply their skills with purpose, take ownership of their work and keep building what comes next.</p>
          <a className="careers-primary" href="/services">Explore Our Solutions <Arrow /></a>
          <p className="careers-future-link">Interested in future opportunities? Share your profile with our team.</p>
        </div>
        <div className="careers-hero-visual" aria-hidden="true"><span /><i /><i /><i /><b>PEOPLE · TECHNOLOGY · DELIVERY</b></div>
        <div className="careers-hero-foot"><span>Careers at Prodcon</span><a href="#why-prodcon">Scroll to explore <span>↓</span></a></div>
      </section>

      <section className="careers-why" id="why-prodcon" aria-labelledby="careers-why-title">
        <div className="careers-section-lead">
          <p className="careers-kicker dark"><span /> Why build your career with Prodcon</p>
          <span className="careers-section-index">01 / 05</span>
        </div>
        <div className="careers-why-copy"><h2 id="careers-why-title">Work that connects capability to real business needs.</h2><p>A strong career is built through work that asks for sound judgement, practical collaboration and a willingness to keep learning. At Prodcon, professionals can contribute across technology, talent and digital-delivery requirements while staying focused on the outcomes that matter to customers.</p></div>
        <div className="careers-value-grid">{values.map(([title, copy], i) => <article className="careers-value-card" key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <section className="careers-opportunities" aria-labelledby="careers-opportunities-title">
        <div className="careers-opportunities-heading"><p className="careers-kicker"><span /> Opportunities</p><h2 id="careers-opportunities-title">Where your expertise can make a difference.</h2><p>Prodcon’s work spans connected technology and talent requirements. Professionals who are curious, dependable and comfortable working from a clear business requirement to a practical outcome can find relevant opportunities across the following areas.</p></div>
        <div className="careers-opportunity-grid">{opportunities.map(([title, copy], i) => <article className="career-opportunity" key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p><i aria-hidden="true">↗</i></article>)}</div>
      </section>

      <section className="careers-hiring" aria-labelledby="careers-hiring-title">
        <div className="careers-hiring-heading"><p className="careers-kicker"><span /> Our hiring approach</p><h2 id="careers-hiring-title">A clear route from introduction to onboarding.</h2><p>Our hiring conversations are designed to help both sides assess relevance, capability and fit. The exact process may vary by role and requirement.</p></div>
        <div className="careers-step-list">{steps.map(([title, copy], i) => <article className="career-step" key={title}><span className="career-step-icon" aria-hidden="true"><HiringIcon step={i} /></span><div><h3>{title}</h3><p>{copy}</p></div><i aria-hidden="true">↗</i></article>)}</div>
      </section>

      <section className="careers-life" aria-labelledby="careers-life-title">
        <p className="careers-kicker dark"><span /> Life at Prodcon</p><div><h2 id="careers-life-title">Build your career with professionalism and purpose.</h2><p>Prodcon aims to create a working environment where people can do thoughtful work, ask informed questions and take responsibility for the quality of their contribution. We value practical collaboration across disciplines, clear communication with colleagues and customers, and a willingness to improve how work gets done.</p><p>The focus is not on workplace slogans. It is on building a professional environment where capable people can contribute, develop and be trusted with meaningful responsibilities.</p></div>
      </section>

      <section className="careers-current" id="current-opportunities" aria-labelledby="careers-current-title">
        <p className="careers-kicker"><span /> Current opportunities</p><div><h2 id="careers-current-title">Share your profile for future opportunities.</h2><p>We do not publish a vacancy list on this page. If your experience aligns with Prodcon’s technology, digital, infrastructure, talent or business-support capability, share your profile for consideration when a relevant opportunity becomes available.</p><p>Submit candidate information only through an approved Prodcon channel. Candidate details should be handled in accordance with the approved Privacy Policy.</p><CandidateProfileForm /></div>
      </section>

      <section className="careers-contact" aria-labelledby="careers-contact-title">
        <p className="careers-kicker dark"><span /> Start a conversation</p><h2 id="careers-contact-title">Ready to bring your capability to the next requirement?</h2><p>If you are looking to contribute to purposeful technology, talent or digital delivery, we would like to hear about your experience and the work you want to do next.</p><a href="/contact#enquiry-routes">Talk to Our Team <Arrow /></a>
      </section>

      <footer className="site-footer careers-footer"><div className="footer-main"><a className="footer-brand" href="/" aria-label="Prodcon home"><img src="/prodcon-logo.png" alt="Prodcon" /><span>Prodcon Tech Services Pvt. Ltd.</span></a><p>Dependable technology, talent and digital solutions for organisations that need practical capability and accountable delivery.</p><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/about">About</a><a href="/digital-solutions">Digital Solutions</a><a href="/industries">Industries</a><a href="/services">Services</a><a href="/insights">Insights</a><a href="/careers">Careers</a><a href="/contact">Contact</a></nav></div><div className="footer-legal">© 2026 Prodcon Tech Services Pvt. Ltd. All rights reserved.</div></footer>
    </main>
  );
}
