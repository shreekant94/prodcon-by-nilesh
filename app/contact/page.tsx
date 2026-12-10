import type { Metadata } from "next";
import PageScrollMotion from "../shared-page-motion";
import SiteMenu from "../site-menu";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "Contact | Prodcon Tech Services",
  description: "Tell Prodcon what you need across talent, IT infrastructure, digital delivery or business support.",
};

const routes = [
  ["Talent requirement", "Contract staffing, permanent recruitment, IT staffing, non-IT staffing or specialist hiring."],
  ["IT infrastructure requirement", "Managed infrastructure, IT support, facilities support or vendor-neutral technology guidance."],
  ["Digital project", "Website, application, integration, dashboards or product-development support."],
  ["Consulting or general business enquiry", "Technology consulting, digital communication, digital marketing or another business requirement."],
];

function Arrow() {
  return <svg viewBox="0 0 492 492" aria-hidden="true"><path d="M484 227 306 49c-5-5-12-8-19-8s-14 3-19 8l-16 16c-5 5-8 12-8 19s3 14 8 19l104 104H27C12 207 0 219 0 234v23c0 15 12 27 27 27h330L252 389c-5 5-8 12-8 19s3 14 8 19l16 16c5 5 12 8 19 8s14-3 19-8l178-178c5-5 8-12 8-19s-3-12-8-18Z" /></svg>;
}

function ContactRouteIcon({ index }: { index: number }) {
  const shared = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths = [
    <><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1z" /><path d="M15 5.5a3 3 0 0 1 0 5.7M17 14a4.5 4.5 0 0 1 3.5 4.3v.7h-3" /></>,
    <><rect x="4" y="4" width="16" height="6" rx="1.5" /><rect x="4" y="14" width="16" height="6" rx="1.5" /><path d="M7.5 7h.01M7.5 17h.01M11 7h5M11 17h5" /></>,
    <><rect x="3.5" y="4" width="17" height="16" rx="2" /><path d="M3.5 8.5h17M7 6.3h.01M10 6.3h.01M9 12l-2 2 2 2M15 12l2 2-2 2" /></>,
    <><path d="M4 5.5h16v11H11l-4.5 3v-3H4z" /><path d="M8 10h8M8 13h5" /></>,
  ];
  return <svg viewBox="0 0 24 24" {...shared} aria-hidden="true">{paths[index]}</svg>;
}

export default function ContactPage() {
  return (
    <main className="contact-page" id="top">
      <SiteMenu />
      <PageScrollMotion page="contact" />
      <SiteHeader active="contact" />

      <section className="contact-hero" aria-labelledby="contact-hero-title">
        <div className="contact-hero-copy">
          <p className="contact-kicker"><span /> Contact Prodcon</p>
          <h1 id="contact-hero-title">Start with the requirement. <em>We’ll route you to the right conversation.</em></h1>
          <p>Tell us whether you need talent, IT infrastructure support, a digital solution or broader technology guidance. Our team will direct your enquiry to the relevant next step.</p>
        </div>
        <div className="contact-hero-visual" aria-hidden="true"><span /><i /><i /><i /><b>ONE REQUIREMENT · THE RIGHT ROUTE</b></div>
        <div className="contact-hero-foot"><span>People · Technology · Delivery</span><a href="#enquiry-routes">Scroll to explore <span>↓</span></a></div>
      </section>

      <section className="contact-routes" id="enquiry-routes" aria-labelledby="contact-routes-title">
        <div className="contact-routes-heading"><h2 id="contact-routes-title">What would you like to discuss?</h2></div>
        <div className="contact-route-grid">{routes.map(([title, copy], i) => <article className="contact-route-card" key={title}><span className="contact-route-icon"><ContactRouteIcon index={i} /></span><h3>{title}</h3><p>{copy}</p><i aria-hidden="true">↗</i></article>)}</div>
      </section>

      <section className="contact-form-section" aria-labelledby="contact-form-title">
        <div className="contact-form-intro"><h2 id="contact-form-title">Tell us about your requirement.</h2><p>Provide a short overview and the relevant team will respond through the contact details you share.</p></div>
        <form className="contact-form-panel" action="mailto:info@prodcon.com" method="post" encType="text/plain">
          <div className="contact-field-grid">
            <label>Name<input name="Name" type="text" autoComplete="name" required /></label>
            <label>Work email<input name="Work email" type="email" autoComplete="email" required /></label>
            <label>Company name<input name="Company name" type="text" autoComplete="organization" /></label>
            <label>Job title<input name="Job title" type="text" autoComplete="organization-title" /></label>
            <label>Phone number<input name="Phone number" type="tel" autoComplete="tel" /></label>
            <label>Enquiry type<select name="Enquiry type" defaultValue="" required><option value="" disabled>Select an option</option><option>Talent requirement</option><option>IT infrastructure requirement</option><option>Digital project</option><option>Consulting or general business enquiry</option></select></label>
            <label className="contact-field-wide"><span>Requirement details <small className="contact-char-limit">500</small></span><textarea name="Requirement details" maxLength={500} rows={5} /></label>
            <label>Preferred contact method<select name="Preferred contact method" defaultValue=""><option value="" disabled>Select an option</option><option>Work email</option><option>Phone number</option></select></label>
          </div>
          <label className="contact-consent"><input name="Consent" type="checkbox" required /><span>I agree that Prodcon may use my details to respond to this business enquiry in accordance with its Privacy Policy.</span></label>
          <button type="submit">Submit Enquiry <Arrow /></button>
          <p className="contact-privacy-note">Your details will be used to respond to your enquiry and manage the requested business conversation. Please read our <a href="https://prodcon.com/privacy-policy/" target="_blank" rel="noreferrer">Privacy Policy</a> for further information.</p>
        </form>
      </section>

      <section className="contact-careers" aria-labelledby="contact-careers-title"><div><h2 id="contact-careers-title">Looking for career opportunities?</h2><p>Careers and business enquiries follow different routes. Visit Careers to search current opportunities or submit your resume through an official Prodcon channel.</p></div><a href="/careers">Visit Careers <Arrow /></a></section>

      <footer className="site-footer contact-footer"><div className="footer-main"><a className="footer-brand" href="/" aria-label="Prodcon home"><img src="/prodcon-logo.png" alt="Prodcon" /><span>Prodcon Tech Services Pvt. Ltd.</span></a><p>Dependable technology, talent and digital solutions for organisations that need practical capability and accountable delivery.</p><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/about">About</a><a href="/digital-solutions">Digital Solutions</a><a href="/industries">Industries</a><a href="/services">Services</a><a href="/insights">Insights</a><a href="/careers">Careers</a><a href="/contact">Contact</a></nav></div><div className="footer-legal">© 2026 Prodcon Tech Services Pvt. Ltd. All rights reserved.</div></footer>
    </main>
  );
}
