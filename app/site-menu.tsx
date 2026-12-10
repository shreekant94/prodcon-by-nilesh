"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/about" },
  { label: "Digital Solutions", href: "/digital-solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/services" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function SiteMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <div className="site-menu-shell">
        <button
          className={"menu-trigger" + (open ? " open" : "")}
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="menu-label">{open ? "Close" : "Menu"}</span>
          <span className="burger-lines" aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <div
        className={"menu-backdrop" + (open ? " open" : "")}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />
      <aside id="site-menu" className={"compact-menu" + (open ? " open" : "")} aria-hidden={!open}>
        <button className="compact-menu-close" type="button" aria-label="Close navigation" onClick={() => setOpen(false)}>
          <span>Close</span><i aria-hidden="true">×</i>
        </button>
        <nav aria-label="Site navigation">
          {NAV_ITEMS.map((item, index) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="compact-talk" href="/contact">
          Talk to us <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </>
  );
}
