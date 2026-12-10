const NAV_ITEMS = [
  { label: "Home", href: "/#top", key: "home" },
  { label: "About", href: "/about", key: "about" },
  { label: "Digital Solutions", href: "/digital-solutions", key: "digital" },
  { label: "Industries", href: "/industries", key: "industries" },
  { label: "Services", href: "/services", key: "services" },
  { label: "Insights", href: "/insights", key: "insights" },
  { label: "Careers", href: "/careers", key: "careers" },
  { label: "Contact", href: "/contact", key: "contact" },
];

export default function SiteHeader({ active }: { active: string }) {
  return (
    <header className="site-header subpage-site-header">
      <div className="header-rule">
        <a className="brand" href="/" aria-label="Prodcon home">
          <img src="/prodcon-logo.png" alt="Prodcon" />
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              className={active === item.key ? "active" : undefined}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="talk-action" href="/contact">
            <span>Talk to us</span><span className="talk-arrow" aria-hidden="true">↗</span>
          </a>
          <div className="social-links" aria-label="Prodcon social media">
            <a className="social-link" href="https://x.com/prodcontech" target="_blank" rel="noreferrer" aria-label="Prodcon on X">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-6.4L6.46 22H3.34l7.25-8.29L2.94 2H9.35l4.42 5.84L18.9 2Zm-1.1 17.84h1.72L8.41 4.05H6.56L17.8 19.84Z" /></svg>
            </a>
            <a className="social-link" href="https://www.facebook.com/prodcontech" target="_blank" rel="noreferrer" aria-label="Prodcon on Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-9h3l.45-3.5H13.5V7.27c0-1.01.28-1.7 1.73-1.7H17V2.44c-.77-.1-1.55-.15-2.33-.14-2.31 0-3.89 1.41-3.89 4v2.2H8V12h2.78v10h2.72Z" /></svg>
            </a>
            <a className="social-link" href="https://www.instagram.com/prodcontech/" target="_blank" rel="noreferrer" aria-label="Prodcon on Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4A5.81 5.81 0 0 1 22 7.8v8.4a5.81 5.81 0 0 1-5.8 5.8H7.8A5.81 5.81 0 0 1 2 16.2V7.8A5.81 5.81 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></svg>
            </a>
            <a className="social-link" href="https://www.linkedin.com/company/prodcontechservicespvtltd/about/" target="_blank" rel="noreferrer" aria-label="Prodcon on LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.34 3.5A2.34 2.34 0 1 1 5.34 8.18a2.34 2.34 0 0 1 0-4.68ZM3.32 9.9h4.05V22H3.32V9.9Zm6.46 0h3.88v1.65h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.86 2.7 4.86 6.2V22h-4.04v-5.63c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V22H9.78V9.9Z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
