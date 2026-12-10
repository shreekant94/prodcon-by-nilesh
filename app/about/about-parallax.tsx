"use client";

import { useEffect } from "react";
import { BackToTop } from "../shared-page-motion";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (start: number, end: number, value: number) => {
  const progress = clamp((value - start) / (end - start));
  return progress * progress * (3 - 2 * progress);
};

export default function AboutParallax() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".about-page");
    const hero = page?.querySelector<HTMLElement>(".about-hero");
    if (!page || !hero) return;

    const reveals = Array.from(page.querySelectorAll<HTMLElement>("[data-about-reveal]"));
    const depthSections = Array.from(page.querySelectorAll<HTMLElement>("[data-about-depth]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    page.dataset.aboutMotionReady = "true";

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const heroProgress = reducedMotion
        ? 0
        : clamp(-hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight * 0.68));
      const heroFade = reducedMotion ? 1 : 1 - smoothstep(0.04, 0.72, heroProgress);

      hero.style.setProperty("--about-hero-progress", heroProgress.toFixed(4));
      hero.style.setProperty("--about-hero-opacity", heroFade.toFixed(4));
      hero.style.setProperty("--about-hero-copy-x", `${(-heroProgress * 22).toFixed(1)}px`);
      hero.style.setProperty("--about-hero-copy-y", `${(-heroProgress * 76).toFixed(1)}px`);
      hero.style.setProperty("--about-hero-media-x", `${(heroProgress * 28).toFixed(1)}px`);
      hero.style.setProperty("--about-hero-media-y", `${(-heroProgress * 36).toFixed(1)}px`);
      hero.style.setProperty("--about-hero-media-scale", (1 - heroProgress * 0.035).toFixed(4));
      hero.style.setProperty("--about-hero-bg-y", `${(heroProgress * 34).toFixed(1)}px`);

      reveals.forEach((element) => {
        if (reducedMotion) {
          element.style.setProperty("--about-reveal-opacity", "1");
          element.style.setProperty("--about-reveal-x", "0px");
          element.style.setProperty("--about-reveal-y", "0px");
          return;
        }

        const rect = element.getBoundingClientRect();
        const start = viewportHeight * 0.93;
        const end = viewportHeight * 0.52;
        const progress = smoothstep(0, 1, clamp((start - rect.top) / (start - end)));
        const direction = element.dataset.aboutDirection ?? "up";
        const distance = (1 - progress) * 72;
        const center = rect.top + rect.height / 2;
        const relativeCenter = Math.max(-1, Math.min(1, (center - viewportHeight / 2) / (viewportHeight / 2)));
        const drift = -relativeCenter * 8;

        element.style.setProperty("--about-reveal-opacity", progress.toFixed(4));
        element.style.setProperty("--about-reveal-x", `${(direction === "left" ? -distance : direction === "right" ? distance : 0).toFixed(1)}px`);
        element.style.setProperty("--about-reveal-y", `${((direction === "up" ? distance : 0) + drift).toFixed(1)}px`);
      });

      depthSections.forEach((section) => {
        if (reducedMotion) {
          section.style.setProperty("--about-depth-y", "0px");
          return;
        }
        const rect = section.getBoundingClientRect();
        const offset = Math.max(-34, Math.min(34, (viewportHeight - rect.top) * 0.035));
        section.style.setProperty("--about-depth-y", `${offset.toFixed(1)}px`);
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
      delete page.dataset.aboutMotionReady;
    };
  }, []);

  return <BackToTop />;
}
