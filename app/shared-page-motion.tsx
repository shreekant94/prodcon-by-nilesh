"use client";

import { useEffect, useState } from "react";

type MotionPage = "services" | "industries" | "insights" | "digital-solutions" | "careers" | "contact";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const progress = clamp(value);
  return progress * progress * (3 - 2 * progress);
};

const revealTargets: Record<MotionPage, Array<[string, string]>> = {
  services: [
    [".services-intro-label", "left"], [".services-intro-copy", "right"],
    [".service-detail-number", "left"], [".service-detail-main", "right"], [".service-detail-side", "up"],
    [".services-approach-heading", "left"], [".services-approach-steps article", "right"],
    [".services-contact > *", "left"],
  ],
  industries: [
    [".industries-intro > div:first-child", "left"], [".industries-intro > div:last-child", "right"],
    [".industry-detail-index", "left"], [".industry-detail-copy", "right"], [".industry-detail-support", "up"],
    [".industries-approach > div:first-child", "left"], [".industries-approach-copy", "right"],
    [".industries-contact > *", "left"],
  ],
  insights: [
    [".insights-feature-top", "left"], [".insights-feature-body > div:first-child", "left"],
    [".insights-feature-body > div:last-child", "right"], [".insights-section-heading", "left"],
    [".insight-card", "up"], [".insights-contact > *", "left"],
  ],
  "digital-solutions": [
    [".digital-intro > *", "left"], [".digital-capabilities-heading", "left"],
    [".digital-capability-card", "up"], [".digital-iiot-copy", "left"],
    [".digital-iiot-image", "right"], [".digital-iiot-capabilities li", "up"],
    [".digital-fit > *", "left"], [".digital-delivery-copy", "left"],
    [".digital-why > *", "right"], [".digital-contact > *", "left"],
  ],
  careers: [
    [".careers-why > *", "left"], [".careers-value-card", "up"],
    [".careers-opportunities-heading", "left"], [".career-opportunity", "right"],
    [".careers-hiring-heading", "left"], [".career-step", "right"],
    [".careers-life > *", "left"], [".careers-current > *", "right"],
    [".careers-contact > *", "left"],
  ],
  contact: [
    [".contact-routes-heading", "left"], [".contact-route-card", "right"],
    [".contact-form-intro", "left"], [".contact-form-panel", "right"],
    [".contact-careers > *", "left"],
  ],
};

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > 180);
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <a className={`page-back-to-top${visible ? " visible" : ""}`} href="#top" aria-label="Back to top">
      <span aria-hidden="true">↑</span>
    </a>
  );
}

export default function PageScrollMotion({ page }: { page: MotionPage }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`.${page}-page`);
    const hero = root?.querySelector<HTMLElement>(`.${page}-hero`);
    if (!root || !hero) return;

    const copy = hero.querySelector<HTMLElement>(`.${page}-hero-copy`);
    const artSelector = page === "services" ? ".services-hero-aside" : page === "industries" ? ".industries-hero-side" : page === "insights" ? ".insights-hero-orbit" : page === "digital-solutions" ? ".digital-hero-art" : page === "careers" ? ".careers-hero-visual" : ".contact-hero-visual";
    const art = hero.querySelector<HTMLElement>(artSelector);
    const footerSelector = page === "services" ? ".services-hero-footer" : page === "industries" ? ".industries-hero-footer" : page === "insights" ? ".insights-hero-foot" : page === "digital-solutions" ? ".digital-hero-foot" : page === "careers" ? ".careers-hero-foot" : ".contact-hero-foot";
    const footer = hero.querySelector<HTMLElement>(footerSelector);
    const items = new Map<HTMLElement, string>();

    revealTargets[page].forEach(([selector, direction]) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        items.set(element, selector.endsWith(" article") || selector === ".insight-card" ? (index % 2 ? "right" : "left") : direction);
      });
    });
    items.forEach((direction, element) => {
      element.dataset.pageReveal = "";
      element.dataset.pageDirection = direction;
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    root.dataset.pageMotionReady = "true";

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const progress = reducedMotion ? 0 : clamp(-hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight * 0.68));
      const opacity = reducedMotion ? 1 : 1 - ease((progress - 0.025) / 0.69);
      if (page === "digital-solutions") {
        hero.style.setProperty("--digital-hero-bg-y", `${(ease(progress) * 52).toFixed(1)}px`);
      }
      if (page === "industries") {
        hero.style.setProperty("--industries-hero-bg-y", `${(ease(progress) * 48).toFixed(1)}px`);
      }
      if (page === "careers" || page === "contact") {
        hero.style.setProperty("--subpage-hero-bg-y", `${(ease(progress) * 48).toFixed(1)}px`);
      }
      const setHeroMotion = (element: HTMLElement | null, direction: "copy" | "art" | "footer") => {
        if (!element) return;
        const sign = direction === "art" ? 1 : -1;
        const distance = direction === "footer" ? 25 : direction === "art" ? 36 : 74;
        element.style.setProperty("--page-hero-opacity", opacity.toFixed(4));
        element.style.setProperty("--page-hero-x", `${(progress * sign * (direction === "copy" ? 20 : 26)).toFixed(1)}px`);
        element.style.setProperty("--page-hero-y", `${(-progress * distance).toFixed(1)}px`);
        element.style.setProperty("--page-hero-scale", (direction === "art" ? 1 - progress * 0.035 : 1).toFixed(4));
      };
      setHeroMotion(copy, "copy");
      setHeroMotion(art, "art");
      setHeroMotion(footer, "footer");

      items.forEach((direction, element) => {
        if (reducedMotion) {
          element.style.setProperty("--page-reveal-opacity", "1");
          element.style.setProperty("--page-reveal-x", "0px");
          element.style.setProperty("--page-reveal-y", "0px");
          return;
        }
        const rect = element.getBoundingClientRect();
        const start = viewportHeight * 0.93;
        const end = viewportHeight * 0.52;
        const reveal = ease((start - rect.top) / (start - end));
        const center = rect.top + rect.height / 2;
        const relativeCenter = Math.max(-1, Math.min(1, (center - viewportHeight / 2) / (viewportHeight / 2)));
        const travel = (1 - reveal) * 72;
        const drift = -relativeCenter * 8;
        element.style.setProperty("--page-reveal-opacity", reveal.toFixed(4));
        element.style.setProperty("--page-reveal-x", `${(direction === "left" ? -travel : direction === "right" ? travel : 0).toFixed(1)}px`);
        element.style.setProperty("--page-reveal-y", `${((direction === "up" ? travel : 0) + drift).toFixed(1)}px`);
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      delete root.dataset.pageMotionReady;
      items.forEach((_, element) => {
        delete element.dataset.pageReveal;
        delete element.dataset.pageDirection;
      });
    };
  }, [page]);

  return <BackToTop />;
}
