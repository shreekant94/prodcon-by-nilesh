import type { Metadata } from "next";
import AboutParallax from "./about-parallax";
import SiteMenu from "../site-menu";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "About Prodcon | Technology, Talent and Digital Solutions",
  description:
    "Get to know Prodcon Tech Services: a partner for enterprise technology, talent and digital solutions, shaped by over 25 years of operating experience.",
};

const capabilities = [
  {
    number: "01",
    title: "Technology",
    copy: "Infrastructure, cloud and enterprise technology support designed around the realities of your operations.",
    href: "/services#it-infrastructure-management",
  },
  {
    number: "02",
    title: "Talent",
    copy: "Skilled professionals and workforce solutions that help teams meet changing business requirements.",
    href: "/services#talent-solutions",
  },
  {
    number: "03",
    title: "Digital solutions",
    copy: "Digital communication and delivery capabilities that help organisations connect with people and move work forward.",
    href: "/digital-solutions",
  },
];

const principles = [
  ["01", "Listen first", "Understand the business context, the people involved and what a good outcome needs to look like."],
  ["02", "Bring the right capability", "Connect the right mix of technology, talent and digital expertise to the requirement."],
  ["03", "Stay accountable", "Keep communication direct and the work focused from the first conversation through delivery."],
];

const sectors = [
  { label: "BFSI", slug: "bfsi", icon: "bfsi" },
  { label: "Airline & Aviation", slug: "airline-aviation", icon: "aviation" },
  { label: "Pharmaceutical & Life Sciences", slug: "pharmaceutical-life-sciences", icon: "life-sciences" },
  { label: "Healthcare & Medical Services", slug: "healthcare-medical-services", icon: "healthcare" },
  { label: "Media, Entertainment & Communications", slug: "media-entertainment-communications", icon: "media" },
  { label: "Research & Development", slug: "research-development", icon: "research" },
];

function Arrow() {
  return (
    <svg viewBox="0 0 492 492" aria-hidden="true">
      <path d="M484 227 306 49c-5-5-12-8-19-8s-14 3-19 8l-16 16c-5 5-8 12-8 19s3 14 8 19l104 104H27C12 207 0 219 0 234v23c0 15 12 27 27 27h330L252 389c-5 5-8 12-8 19s3 14 8 19l16 16c5 5 12 8 19 8s14-3 19-8l178-178c5-5 8-12 8-19s-3-14-8-19Z" />
    </svg>
  );
}

function PrincipleIcon({ title }: { title: string }) {
  if (title === "Listen first") {
    return <svg className="about-principle-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13v-1a9 9 0 0 1 18 0v1" /><rect x="3" y="12" width="4" height="7" rx="2" /><rect x="17" y="12" width="4" height="7" rx="2" /><path d="M17 19a5 5 0 0 1-5 3h-1" /></svg>;
  }
  if (title === "Bring the right capability") {
    return <svg className="about-principle-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.3 10.9 7.4-3.8M8.3 13.1l7.4 3.8" /></svg>;
  }
  return <svg className="about-principle-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.3 2.3 4.8-5" /></svg>;
}

export default function AboutPage() {
  return (
    <main className="about-page" id="top">
      <SiteMenu />
      <AboutParallax />
      <SiteHeader active="about" />

      <section className="about-hero" data-about-parallax="hero" aria-labelledby="about-hero-title">
        <div className="about-hero-layout">
          <div className="about-hero-copy" data-about-hero-copy>
            <p className="about-kicker"><span /> About Prodcon</p>
            <h1 id="about-hero-title">People and technology, <em>moving business forward.</em></h1>
            <p className="about-hero-summary">For more than 25 years, we have helped organisations bring together the capability, expertise and support their work depends on.</p>
            <a className="about-scroll-link" href="#scale-and-reach"><span>Discover Prodcon</span><i>↓</i></a>
          </div>
          <div className="about-film-player" data-about-hero-media>
            <div className="about-film-player-top"><span>Prodcon corporate film</span><span>06:11</span></div>
            <div className="about-film-frame">
              <video
                className="about-film-video"
                controls
                autoPlay
                muted
                playsInline
                preload="auto"
                poster="/about-film-poster.jpg"
                aria-label="Watch the full Prodcon corporate film"
              >
                <source src="/about-film.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </div>
            <div className="about-film-caption"><span>Our story, in motion</span><span>Play in this window</span></div>
          </div>
        </div>
        <div className="about-hero-index"><span>01</span><span>Who we are</span></div>
      </section>

      <section className="about-story" data-about-parallax="section" data-about-depth id="scale-and-reach" aria-labelledby="about-story-title">
        <div className="about-story-top">
          <p className="about-kicker dark" data-about-reveal data-about-direction="left"><span /> Who we are</p>
          <div className="about-story-heading" data-about-reveal data-about-direction="right">
            <h2 id="about-story-title">A practical partner for the work that matters.</h2>
            <p>Prodcon Tech Services brings technology, talent and digital capabilities together to help organisations solve real operating challenges. We work alongside our clients to understand what is needed, connect the right expertise and support dependable delivery.</p>
          </div>
        </div>
        <div className="about-stat-row" aria-label="Prodcon at a glance">
          <div data-about-reveal data-about-direction="up"><strong>25<span>+</span></strong><p>Years of operating experience</p></div>
          <div data-about-reveal data-about-direction="up"><strong>125</strong><p>Delivery professionals</p></div>
          <div data-about-reveal data-about-direction="up"><strong>9,000</strong><p>Placements delivered</p></div>
          <div data-about-reveal data-about-direction="up"><strong>India</strong><p>Capability with pan-India reach</p></div>
        </div>
        <div className="about-story-note">
          <span data-about-reveal data-about-direction="left">Our point of view</span>
          <p data-about-reveal data-about-direction="right">Good support starts by understanding the people, systems and priorities behind the requirement.</p>
        </div>
      </section>

      <section className="about-capabilities" data-about-parallax="section" data-about-depth aria-labelledby="about-capabilities-title">
        <div className="about-section-heading" data-about-reveal data-about-direction="left">
          <p className="about-kicker"><span /> What we bring together</p>
          <h2 id="about-capabilities-title">Connected capability.<br /><em>One accountable partner.</em></h2>
          <p>Three areas of expertise, connected to support the way your organisation needs to operate and grow.</p>
        </div>
        <div className="about-capability-list">
          {capabilities.map((item) => (
            <a className="about-capability" data-about-reveal data-about-direction="right" href={item.href} key={item.number}>
              <span className="about-card-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.copy}</p></div>
              <span className="about-card-arrow"><Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="about-approach" data-about-parallax="section" aria-labelledby="about-approach-title">
        <div className="about-approach-heading" data-about-reveal data-about-direction="left">
          <p className="about-kicker dark"><span /> How we work</p>
          <h2 id="about-approach-title">Clear thinking.<br />Direct accountability.</h2>
          <p>Every engagement is shaped around the requirement and the outcome you need.</p>
        </div>
        <div className="about-principles">
          {principles.map(([number, title, copy]) => (
            <article className="about-principle" data-about-reveal data-about-direction="right" key={number}>
              <span>{number}</span>
              <div><h3><PrincipleIcon title={title} />{title}</h3><p>{copy}</p></div>
              <b>↗</b>
            </article>
          ))}
        </div>
      </section>

      <section className="industries-section about-industries-section" data-about-parallax="section" aria-labelledby="about-sectors-title">
        <div className="closing-section-heading" data-about-reveal data-about-direction="left">
          <p>Where we work</p>
          <h2 id="about-sectors-title">Experience across <span className="section-heading-accent">critical sectors.</span></h2>
          <p>Our teams support organisations with different operating needs, regulatory environments and customer expectations.</p>
        </div>
        <div className="industry-links">
          {sectors.map(({ label, slug, icon }) => (
            <a className="industry-link-card" data-about-reveal data-about-direction={icon === "bfsi" || icon === "life-sciences" || icon === "media" ? "left" : "right"} href={`/industries#${slug}`} key={slug}>
              <span className="industry-link-title">
                <span className="industry-card-icon" aria-hidden="true"><img src={`/industry-icons/${icon}.svg`} alt="" /></span>
                <span className="industry-link-label">{label}</span>
                <Arrow />
              </span>
            </a>
          ))}
        </div>
        <a className="industry-explore-link" data-about-reveal data-about-direction="up" href="/industries">Explore Industries <Arrow /></a>
      </section>

      <section className="about-contact" data-about-parallax="section" aria-labelledby="about-contact-title">
        <p className="about-kicker dark" data-about-reveal data-about-direction="left"><span /> Start a conversation</p>
        <h2 data-about-reveal data-about-direction="left" id="about-contact-title">Let’s make the next step clearer.</h2>
        <p data-about-reveal data-about-direction="left">Tell us what your organisation is working through. We’ll bring the right people into the conversation.</p>
        <a data-about-reveal data-about-direction="left" href="/contact#enquiry-routes">Talk to Prodcon <Arrow /></a>
      </section>

      <footer className="site-footer about-footer">
        <div className="footer-main">
          <a className="footer-brand" href="/" aria-label="Prodcon home">
            <img src="/prodcon-logo.png" alt="Prodcon" />
            <span>Prodcon Tech Services Pvt. Ltd.</span>
          </a>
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
