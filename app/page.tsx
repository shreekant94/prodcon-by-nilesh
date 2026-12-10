"use client";

import { useEffect, useRef, useState } from "react";

type Chapter = {
  index: string;
  eyebrow: string;
  lines: string[];
  accent: number;
  support: string;
  cta: string;
  ctaHref?: string;
  src: string;
  poster: string;
  weight: number;
};

type Metric = {
  value: string;
  label: string;
  icon: "experience" | "people" | "placements" | "reach";
};

const CHAPTERS: Chapter[] = [
  {
    index: "01",
    eyebrow: "Prodcon Tech Services Pvt. Ltd.",
    lines: ["Dependable", "Technology", "and talent for", "What matters next"],
    accent: 3,
    support:
      "Helping organisations strengthen operations through enterprise technology, skilled talent and digital solutions delivered with accountability.",
    cta: "Explore our solutions",
    ctaHref: "/services",
    src: "/banner-01.mp4",
    poster: "/banner-01-poster.jpg",
    weight: 1,
  },
  {
    index: "02",
    eyebrow: "Infrastructure",
    lines: ["Systems that stay ready", "when everything around them", "keeps moving"],
    accent: 2,
    support:
      "Enterprise infrastructure that keeps critical operations resilient, secure and ready for change.",
    cta: "Explore IT Infrastructure",
    ctaHref: "/services#it-infrastructure-management",
    src: "/banner-02.mp4",
    poster: "/banner-02-poster.jpg",
    weight: 0.85,
  },
  {
    index: "03",
    eyebrow: "Digital + Talent",
    lines: ["The right expertise", "turns complex challenges", "into forward motion"],
    accent: 2,
    support:
      "Specialists, digital systems and delivery discipline working together to move difficult work forward.",
    cta: "Explore our expertise",
    ctaHref: "/digital-solutions",
    src: "/banner-03.mp4",
    poster: "/banner-03-poster.jpg",
    weight: 1.35,
  },
  {
    index: "04",
    eyebrow: "Consulting + Growth",
    lines: ["From today’s priorities", "to tomorrow’s possibilities,", "we keep you moving."],
    accent: 2,
    support:
      "One accountable partner for technology consulting, digital communications and business growth.",
    cta: "Start a conversation",
    ctaHref: "/contact#enquiry-routes",
    src: "/banner-04.mp4",
    poster: "/banner-04-poster.jpg",
    weight: 1.5,
  },
];

const TOTAL_WEIGHT = CHAPTERS.reduce((total, chapter) => total + chapter.weight, 0);

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "/about" },
  { label: "Digital Solutions", href: "/digital-solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/services" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const METRICS: Metric[] = [
  { value: "25+", label: "Years of operating experience", icon: "experience" },
  { value: "125", label: "Delivery professionals", icon: "people" },
  { value: "9,000", label: "Placements delivered", icon: "placements" },
  { value: "India", label: "Capability with pan-India reach", icon: "reach" },
];

function ServiceArrow() {
  return (
    <svg viewBox="0 0 492.004 492.004" aria-hidden="true">
      <path d="M484.14 226.886 306.46 49.202c-5.072-5.072-11.832-7.856-19.04-7.856-7.216 0-13.972 2.788-19.044 7.856l-16.132 16.136c-5.068 5.064-7.86 11.828-7.86 19.04 0 7.208 2.792 14.2 7.86 19.264L355.9 207.526H26.58C11.732 207.526 0 219.15 0 234.002v22.812c0 14.852 11.732 27.648 26.58 27.648h330.496L252.248 388.926c-5.068 5.072-7.86 11.652-7.86 18.864 0 7.204 2.792 13.88 7.86 18.948l16.132 16.084c5.072 5.072 11.828 7.836 19.044 7.836 7.208 0 13.968-2.8 19.04-7.872l177.68-177.68c5.084-5.088 7.88-11.88 7.86-19.1-.02-7.236-2.812-14.032-7.9-19.112Z" />
    </svg>
  );
}

function RouteIcon({ type }: { type: "talent" | "infrastructure" | "digital" }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      {type === "talent" && (
        <>
          <circle cx="22" cy="17" r="6" />
          <circle cx="38" cy="20" r="4.5" />
          <path d="M9 44c0-8 5.8-14 13-14s13 6 13 14M32 32c6.5-.3 12 4.8 13 11" />
          <path d="M45 8v10M40 13h10" />
        </>
      )}
      {type === "infrastructure" && (
        <>
          <rect x="9" y="9" width="29" height="12" rx="2" />
          <rect x="9" y="25" width="29" height="12" rx="2" />
          <path d="M15 15h.1M21 15h10M15 31h.1M21 31h10M42 27l6 2.5v6c0 5-3.5 8.8-8 11-4.5-2.2-8-6-8-11v-6l6-2.5" />
          <path d="m37 35 2 2 4-4" />
        </>
      )}
      {type === "digital" && (
        <>
          <rect x="8" y="10" width="40" height="36" rx="3" />
          <path d="M8 19h40M15 14.5h.1M20 14.5h.1M25 14.5h.1M23 27l-6 5 6 5M33 27l6 5-6 5M30 26l-4 12" />
        </>
      )}
    </svg>
  );
}

function MetricIcon({ type }: { type: Metric["icon"] }) {
  if (type === "experience") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="39" r="10" />
        <path d="m27.5 39 3 3 6-7M16 18l2.2 4.4 4.8.7-3.5 3.4.8 4.8-4.3-2.2-4.3 2.2.8-4.8L9 23.1l4.8-.7L16 18Zm16-8 2.2 4.4 4.8.7-3.5 3.4.8 4.8-4.3-2.2-4.3 2.2.8-4.8-3.5-3.4 4.8-.7L32 10Zm16 8 2.2 4.4 4.8.7-3.5 3.4.8 4.8-4.3-2.2-4.3 2.2.8-4.8-3.5-3.4 4.8-.7L48 18Z" />
      </svg>
    );
  }

  if (type === "people") {
    return (
      <img src="/icon-delivery-professionals.svg" alt="" aria-hidden="true" />
    );
  }

  if (type === "placements") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="12" y="20" width="40" height="29" rx="3" />
        <path d="M25 20v-5h14v5M12 31h40M27 29v5h10v-5" />
      </svg>
    );
  }

  return (
    <img src="/icon-india-capability.svg" alt="" aria-hidden="true" />
  );
}

function smoothstep(start: number, end: number, value: number) {
  const position = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return position * position * (3 - 2 * position);
}

function locateChapter(progress: number) {
  let cursor = 0;

  for (let index = 0; index < CHAPTERS.length; index += 1) {
    const size = CHAPTERS[index].weight / TOTAL_WEIGHT;
    const end = cursor + size;

    if (progress <= end || index === CHAPTERS.length - 1) {
      return {
        index,
        local: Math.min(1, Math.max(0, (progress - cursor) / size)),
      };
    }

    cursor = end;
  }

  return { index: CHAPTERS.length - 1, local: 1 };
}

export default function Home() {
  const storyRef = useRef<HTMLElement>(null);
  const glanceRef = useRef<HTMLElement>(null);
  const prioritiesRef = useRef<HTMLElement>(null);
  const serviceGridRef = useRef<HTMLDivElement>(null);
  const businessRouteRef = useRef<HTMLElement>(null);
  const partnershipRef = useRef<HTMLElement>(null);
  const industriesRef = useRef<HTMLElement>(null);
  const metricRefs = useRef<Array<HTMLElement | null>>([]);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const copyRefs = useRef<Array<HTMLElement | null>>([]);
  const activeRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [compactNavVisible, setCompactNavVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;

    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      frame = 0;
      const rect = story.getBoundingClientRect();
      const distance = Math.max(1, story.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      const current = locateChapter(progress);

      story.style.setProperty("--story-progress", progress.toFixed(4));
      story.style.setProperty("--progress-width", `${(progress * 100).toFixed(2)}%`);
      story.style.setProperty("--progress-translate", `${(-100 + progress * 100).toFixed(2)}%`);
      story.style.setProperty("--depth-one-x", `${(-progress * 28).toFixed(1)}px`);
      story.style.setProperty("--depth-one-y", `${(progress * 18).toFixed(1)}px`);
      story.style.setProperty("--depth-two-x", `${(progress * 42).toFixed(1)}px`);
      story.style.setProperty("--depth-two-y", `${(-progress * 16).toFixed(1)}px`);

      videoRefs.current.forEach((video, index) => {
        if (!video) return;

        let opacity = index === current.index ? 1 : 0;
        let local = index === current.index ? current.local : 0;

        if (current.index < CHAPTERS.length - 1 && current.local > 0.86) {
          const crossfade = smoothstep(0.86, 1, current.local);
          if (index === current.index) opacity = 1 - crossfade;
          if (index === current.index + 1) {
            opacity = crossfade;
            local = crossfade * 0.035;
          }
        }

        video.style.opacity = opacity.toFixed(3);
        video.style.transform = `translate3d(0, ${(-local * 18).toFixed(1)}px, 0) scale(${(1.035 + local * 0.055).toFixed(4)})`;

        if (!reducedMotion && opacity > 0 && video.readyState >= 1 && Number.isFinite(video.duration)) {
          const target = Math.min(video.duration - 0.04, Math.max(0, local * video.duration));
          const seekable = video.seekable;
          const canSeek = Array.from({ length: seekable.length }, (_, range) =>
            seekable.end(range) - seekable.start(range) > 0.05 &&
              target >= seekable.start(range) - 0.04 &&
              target <= seekable.end(range) + 0.04,
          ).some(Boolean);

          if (canSeek) {
            if (!video.paused) video.pause();
            if (Math.abs(video.currentTime - target) > 0.035) video.currentTime = target;
          } else if (video.paused) {
            // Some static hosts stream MP4s without byte-range seeking. Keep the
            // active banner moving instead of leaving its first frame frozen.
            void video.play().catch(() => undefined);
          }
        } else if (!video.paused) {
          video.pause();
        }
      });

      copyRefs.current.forEach((copy, index) => {
        if (!copy) return;
        const local = index === current.index ? current.local : index < current.index ? 1 : 0;
        const label = smoothstep(0.02, 0.14, local);
        const body = smoothstep(0.45, 0.62, local);
        const exit = smoothstep(0.82, 0.98, local);

        copy.style.setProperty("--label-in", label.toFixed(4));
        copy.style.setProperty("--label-x", `${((1 - label) * -90).toFixed(1)}px`);
        copy.style.setProperty("--body-in", body.toFixed(4));
        copy.style.setProperty("--copy-out", exit.toFixed(4));
        copy.style.setProperty("--copy-opacity", (1 - exit).toFixed(4));
        copy.style.setProperty("--detail-opacity", (body * (1 - exit)).toFixed(4));
        copy.style.setProperty("--detail-y", `${((1 - body) * 36).toFixed(1)}px`);
        copy.style.setProperty("--parallax-y", `${(-exit * 88).toFixed(1)}px`);

        const lines = copy.querySelectorAll<HTMLElement>(".headline-line-inner");
        lines.forEach((line, lineIndex) => {
          const reveal = smoothstep(0.12 + lineIndex * 0.055, 0.29 + lineIndex * 0.055, local);
          line.style.setProperty("--line-in", reveal.toFixed(4));
          line.style.setProperty("--line-y", `${((1 - reveal) * 112).toFixed(1)}%`);
        });
      });

      if (current.index !== activeRef.current) {
        activeRef.current = current.index;
        setActiveChapter(current.index);
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const videos = videoRefs.current.filter(Boolean) as HTMLVideoElement[];
    videos.forEach((video) => video.addEventListener("loadedmetadata", requestUpdate));
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      videos.forEach((video) => video.removeEventListener("loadedmetadata", requestUpdate));
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = story.offsetTop + story.offsetHeight - window.innerHeight * 0.72;
      const visible = window.scrollY >= threshold;
      setCompactNavVisible(visible);
      if (!visible) setMenuOpen(false);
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

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    const section = glanceRef.current;
    if (!section) return;

    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = reducedMotion ? 1 : Math.min(1, Math.max(0, -rect.top / distance));
      const intro = smoothstep(0.03, 0.25, progress);

      section.style.setProperty("--glance-intro", intro.toFixed(4));
      section.style.setProperty("--glance-left-x", `${((1 - intro) * -190).toFixed(1)}px`);
      section.style.setProperty("--glance-right-x", `${((1 - intro) * 220).toFixed(1)}px`);

      metricRefs.current.forEach((metric, index) => {
        if (!metric) return;
        const start = 0.27 + index * 0.12;
        const reveal = smoothstep(start, start + 0.18, progress);
        const drift = Math.sin(reveal * Math.PI) * (index % 2 === 0 ? -14 : 14);
        metric.style.setProperty("--metric-in", reveal.toFixed(4));
        metric.style.setProperty("--metric-y", `${((1 - reveal) * 110 + drift).toFixed(1)}px`);
        metric.style.setProperty("--metric-icon-scale", (0.62 + reveal * 0.38).toFixed(4));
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
    };
  }, []);

  useEffect(() => {
    const section = prioritiesRef.current;
    if (!section) return;

    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = reducedMotion ? 1 : Math.min(1, Math.max(0, -rect.top / distance));
      const kicker = smoothstep(0.04, 0.27, progress);
      const headline = smoothstep(0.12, 0.43, progress);
      const rule = smoothstep(0.35, 0.58, progress);
      const body = smoothstep(0.48, 0.76, progress);

      section.style.setProperty("--priorities-kicker-in", kicker.toFixed(4));
      section.style.setProperty("--priorities-kicker-x", `${((1 - kicker) * -190).toFixed(1)}px`);
      section.style.setProperty("--priorities-headline-in", headline.toFixed(4));
      section.style.setProperty("--priorities-headline-x", `${((1 - headline) * -96).toFixed(1)}px`);
      section.style.setProperty("--priorities-rule", rule.toFixed(4));
      section.style.setProperty("--priorities-body-in", body.toFixed(4));
      section.style.setProperty("--priorities-body-x", `${((1 - body) * -105).toFixed(1)}px`);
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

  useEffect(() => {
    const grid = serviceGridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".service-card"));
    const heading = grid.parentElement?.querySelector<HTMLElement>(".service-grid-intro h2");
    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      frame = 0;
      if (heading) {
        if (reducedMotion) {
          heading.style.setProperty("--service-heading-x", "0px");
          heading.style.setProperty("--service-heading-opacity", "1");
        } else {
          const rect = heading.getBoundingClientRect();
          const start = window.innerHeight * 0.92;
          const end = window.innerHeight * 0.54;
          const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
          const eased = progress * progress * (3 - 2 * progress);
          heading.style.setProperty("--service-heading-x", `${(-(1 - eased) * 96).toFixed(1)}px`);
          heading.style.setProperty("--service-heading-opacity", eased.toFixed(4));
        }
      }

      cards.forEach((card, index) => {
        if (reducedMotion) {
          card.style.setProperty("--service-x", "0px");
          card.style.setProperty("--service-opacity", "1");
          card.style.setProperty("--service-image-y", "0px");
          return;
        }

        const rect = card.getBoundingClientRect();
        const start = window.innerHeight * 0.92;
        const end = window.innerHeight * 0.38;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const eased = progress * progress * (3 - 2 * progress);
        const direction = index % 2 === 0 ? -1 : 1;
        const center = rect.top + rect.height / 2;
        const relativeCenter = Math.min(1, Math.max(-1, (center - window.innerHeight / 2) / (window.innerHeight / 2)));

        card.style.setProperty("--service-x", `${(direction * (1 - eased) * 82).toFixed(1)}px`);
        card.style.setProperty("--service-opacity", eased.toFixed(4));
        card.style.setProperty("--service-image-y", `${(-relativeCenter * 10).toFixed(1)}px`);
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
    };
  }, []);

  useEffect(() => {
    const section = businessRouteRef.current;
    if (!section) return;

    const eyebrow = section.querySelector<HTMLElement>(".business-route-intro > p:first-child");
    const heading = section.querySelector<HTMLElement>(".business-route-intro h2");
    const summary = section.querySelector<HTMLElement>(".business-route-summary");
    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      frame = 0;
      if (reducedMotion) {
        [eyebrow, heading, summary].forEach((element) => {
          element?.style.setProperty("--route-in", "1");
          element?.style.setProperty("--route-x", "0px");
        });
        return;
      }

      const rect = heading?.getBoundingClientRect();
      if (!rect) return;
      const start = window.innerHeight * 0.94;
      const end = window.innerHeight * 0.48;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const ease = (value: number) => value * value * (3 - 2 * value);
      const kickerIn = ease(Math.min(1, Math.max(0, progress / 0.64)));
      const headingIn = ease(Math.min(1, Math.max(0, (progress - 0.08) / 0.76)));
      const summaryIn = ease(Math.min(1, Math.max(0, (progress - 0.28) / 0.72)));

      eyebrow?.style.setProperty("--route-in", kickerIn.toFixed(4));
      eyebrow?.style.setProperty("--route-x", `${(-(1 - kickerIn) * 72).toFixed(1)}px`);
      heading?.style.setProperty("--route-in", headingIn.toFixed(4));
      heading?.style.setProperty("--route-x", `${(-(1 - headingIn) * 96).toFixed(1)}px`);
      summary?.style.setProperty("--route-in", summaryIn.toFixed(4));
      summary?.style.setProperty("--route-x", `${(-(1 - summaryIn) * 72).toFixed(1)}px`);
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

  useEffect(() => {
    const section = partnershipRef.current;
    if (!section) return;

    const heading = section.querySelector<HTMLElement>(".partnership-intro h2");
    const introItems = Array.from(section.querySelectorAll<HTMLElement>(
      ".partnership-intro > p:first-child, .partnership-intro h2, .partnership-intro > p:not(:first-child), .partnership-intro > a",
    ));
    const cards = Array.from(section.querySelectorAll<HTMLElement>(".partnership-point-card"));
    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      frame = 0;
      if (reducedMotion) {
        introItems.forEach((item) => {
          item.style.setProperty("--partnership-in", "1");
          item.style.setProperty("--partnership-x", "0px");
        });
        cards.forEach((card) => {
          card.style.setProperty("--partnership-card-x", "0px");
          card.style.setProperty("--partnership-card-opacity", "1");
          card.style.setProperty("--partnership-image-y", "0px");
        });
        return;
      }

      const headingRect = heading?.getBoundingClientRect();
      if (headingRect) {
        const start = window.innerHeight * 0.92;
        const end = window.innerHeight * 0.46;
        const progress = Math.min(1, Math.max(0, (start - headingRect.top) / (start - end)));
        introItems.forEach((item, index) => {
          const reveal = smoothstep(0.04 + index * 0.1, 0.58 + index * 0.1, progress);
          item.style.setProperty("--partnership-in", reveal.toFixed(4));
          item.style.setProperty("--partnership-x", `${(-(1 - reveal) * 88).toFixed(1)}px`);
        });
      }

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const start = window.innerHeight * 0.92;
        const end = window.innerHeight * 0.38;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const eased = progress * progress * (3 - 2 * progress);
        const direction = index % 2 === 0 ? -1 : 1;
        const center = rect.top + rect.height / 2;
        const relativeCenter = Math.min(1, Math.max(-1, (center - window.innerHeight / 2) / (window.innerHeight / 2)));

        card.style.setProperty("--partnership-card-x", `${(direction * (1 - eased) * 82).toFixed(1)}px`);
        card.style.setProperty("--partnership-card-opacity", eased.toFixed(4));
        card.style.setProperty("--partnership-image-y", `${(-relativeCenter * 10).toFixed(1)}px`);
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
    };
  }, []);

  useEffect(() => {
    const section = industriesRef.current;
    if (!section) return;

    const heading = section.querySelector<HTMLElement>(".closing-section-heading h2");
    const introItems = Array.from(section.querySelectorAll<HTMLElement>(
      ".closing-section-heading > p:first-child, .closing-section-heading h2, .closing-section-heading > p:last-child",
    ));
    const cards = Array.from(section.querySelectorAll<HTMLElement>(".industry-link-card"));
    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => {
      frame = 0;
      if (reducedMotion) {
        introItems.forEach((item) => {
          item.style.setProperty("--industry-in", "1");
          item.style.setProperty("--industry-x", "0px");
        });
        cards.forEach((card) => {
          card.style.setProperty("--industry-card-x", "0px");
          card.style.setProperty("--industry-card-opacity", "1");
          card.style.setProperty("--industry-art-y", "0px");
        });
        return;
      }

      const headingRect = heading?.getBoundingClientRect();
      if (headingRect) {
        const start = window.innerHeight * .92;
        const end = window.innerHeight * .46;
        const progress = Math.min(1, Math.max(0, (start - headingRect.top) / (start - end)));
        introItems.forEach((item, index) => {
          const reveal = smoothstep(.04 + index * .1, .58 + index * .1, progress);
          item.style.setProperty("--industry-in", reveal.toFixed(4));
          item.style.setProperty("--industry-x", `${(-(1 - reveal) * 88).toFixed(1)}px`);
        });
      }

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const start = window.innerHeight * .94;
        const end = window.innerHeight * .4;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const eased = progress * progress * (3 - 2 * progress);
        const fromLeft = index % 2 === 0;
        const center = rect.top + rect.height / 2;
        const relativeCenter = Math.min(1, Math.max(-1, (center - window.innerHeight / 2) / (window.innerHeight / 2)));
        card.style.setProperty("--industry-card-x", `${((fromLeft ? -1 : 1) * (1 - eased) * 78).toFixed(1)}px`);
        card.style.setProperty("--industry-card-opacity", eased.toFixed(4));
        card.style.setProperty("--industry-art-y", `${(-relativeCenter * 8).toFixed(1)}px`);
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
    };
  }, []);

  return (
    <main>
      <section ref={storyRef} id="top" className="cinematic-story" aria-label="Prodcon cinematic banners">
        <div className="cinematic-frame">
          <header className="site-header">
            <div className="header-rule">
              <a className="brand" href="#top" aria-label="Prodcon home">
                <img src="/prodcon-logo.png" alt="Prodcon" />
              </a>

              <nav className="main-nav" aria-label="Main navigation">
                {NAV_ITEMS.map((item, index) => (
                  <a key={item.label} className={index === 0 ? "active" : ""} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="header-actions">
                <a className="talk-action" href="/contact">
                  <span>Talk to us</span>
                  <span className="talk-arrow" aria-hidden="true">↗</span>
                </a>

                <div className="social-links" aria-label="Prodcon social media">
                  <a className="social-link" href="#top" aria-label="Prodcon on X">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-6.4L6.46 22H3.34l7.25-8.29L2.94 2H9.35l4.42 5.84L18.9 2Zm-1.1 17.84h1.72L8.41 4.05H6.56L17.8 19.84Z" />
                    </svg>
                  </a>
                  <a
                    className="social-link"
                    href="https://www.facebook.com/prodcontech"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Prodcon on Facebook"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M13.5 22v-9h3l.45-3.5H13.5V7.27c0-1.01.28-1.7 1.73-1.7H17V2.44c-.77-.1-1.55-.15-2.33-.14-2.31 0-3.89 1.41-3.89 4v2.2H8V12h2.78v10h2.72Z" />
                    </svg>
                  </a>
                  <a className="social-link" href="#top" aria-label="Prodcon on Instagram">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7.8 2h8.4A5.81 5.81 0 0 1 22 7.8v8.4a5.81 5.81 0 0 1-5.8 5.8H7.8A5.81 5.81 0 0 1 2 16.2V7.8A5.81 5.81 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                    </svg>
                  </a>
                  <a
                    className="social-link"
                    href="https://www.linkedin.com/company/prodcontechservicespvtltd/about/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Prodcon on LinkedIn"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5.34 3.5A2.34 2.34 0 1 1 5.34 8.18a2.34 2.34 0 0 1 0-4.68ZM3.32 9.9h4.05V22H3.32V9.9Zm6.46 0h3.88v1.65h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.86 2.7 4.86 6.2V22h-4.04v-5.63c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V22H9.78V9.9Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </header>

          <div className="film-stage">
            <div className="video-stack" aria-hidden="true">
              {CHAPTERS.map((chapter, index) => (
                <video
                  key={chapter.index}
                  ref={(node) => {
                    videoRefs.current[index] = node;
                  }}
                  className="chapter-film"
                  src={chapter.src}
                  poster={chapter.poster}
                  muted
                  playsInline
                  preload="auto"
                />
              ))}
            </div>

            <div className="film-shade" aria-hidden="true" />
            <div className="film-depth film-depth-one" aria-hidden="true" />
            <div className="film-depth film-depth-two" aria-hidden="true" />
            <div className="film-grain" aria-hidden="true" />

            <div className="copy-stage">
              {CHAPTERS.map((chapter, chapterIndex) => (
                <article
                  key={chapter.index}
                  ref={(node) => {
                    copyRefs.current[chapterIndex] = node;
                  }}
                  className={`chapter-copy ${chapterIndex === activeChapter ? "active" : ""}`}
                  aria-hidden={chapterIndex !== activeChapter}
                >
                  <p className="chapter-eyebrow">
                    <span>{chapter.index}/04</span>
                    <strong>{chapter.eyebrow}</strong>
                  </p>

                  <h1>
                    {chapter.lines.map((line, lineIndex) => (
                      <span className="headline-line" key={line}>
                        <span
                          className={`headline-line-inner ${lineIndex === chapter.accent ? "accent" : ""}`}
                        >
                          {line}
                        </span>
                      </span>
                    ))}
                  </h1>

                  <div className="chapter-detail">
                    <p>{chapter.support}</p>
                    <a className="chapter-cta" href={chapter.ctaHref ?? "#top"}>
                      {chapter.cta}
                      <span aria-hidden="true">{chapter.ctaHref ? "→" : "↗"}</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="chapter-status" aria-hidden="true">
              <span>{String(activeChapter + 1).padStart(2, "0")}</span>
              <i />
              <span>04</span>
            </div>

            <div className="scroll-instruction" aria-hidden="true">
              <span>Scroll to experience</span>
              <i />
            </div>

            <div className="progress-track" aria-hidden="true">
              <span className="progress-fill" />
            </div>
          </div>
        </div>
      </section>

      <section ref={glanceRef} id="glance" className="glance-story" aria-labelledby="glance-heading">
        <div className="glance-frame">
          <div className="glance-intro">
            <p className="glance-kicker">
              Prodcon at a glance
            </p>

            <h2 id="glance-heading">
              <span>Experience behind</span>
              <span>every</span>
              <em>business-critical</em>
              <em>move.</em>
            </h2>
          </div>

          <div className="metric-grid" aria-label="Prodcon company statistics">
            {METRICS.map((metric, index) => (
              <article
                className="metric-card"
                key={metric.value}
                ref={(node) => {
                  metricRefs.current[index] = node;
                }}
              >
                <div className="metric-icon">
                  <MetricIcon type={metric.icon} />
                </div>
                <strong>{metric.value}</strong>
                <p>{metric.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={prioritiesRef}
        id="priorities"
        className="priorities-story"
        aria-labelledby="priorities-heading"
      >
        <div className="priorities-frame">
          <div className="priorities-content">
            <p className="priorities-kicker">
              Technology and talent, aligned to your priorities
            </p>

            <h2 id="priorities-heading">
              <span>One partner.</span>
              <span>Four ways to</span>
              <em>move forward.</em>
            </h2>

            <div className="priorities-copy">
              <p>
                Business needs rarely arrive in neat categories. A workforce requirement can affect delivery.
                An infrastructure decision can affect productivity. A digital project can depend on both
                technology capability and the right people.
              </p>
              <p>
                Prodcon brings technology, talent and practical business support together so organisations
                can address immediate needs while building for what comes next.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="service-grid-section" aria-labelledby="service-grid-heading">
        <div className="service-grid-intro">
          <p>How Prodcon can help</p>
          <h2 id="service-grid-heading">The right support for <span className="section-heading-accent">what comes next.</span></h2>
        </div>
        <div ref={serviceGridRef} className="service-grid">
          <a className="service-card" href="/services#talent-solutions">
            <div className="service-card-image">
              <img src="/service-talent.webp" alt="A recruiter and professional discussing a role in a modern office" loading="lazy" decoding="async" />
              <div className="service-card-image-overlay">
                <span className="service-card-index">01</span>
                <h3>Talent Solutions</h3>
              </div>
            </div>
            <div className="service-card-content">
              <p>Find the people you need to support projects and day-to-day operations.</p>
              <span className="service-card-link">Explore Talent Solutions <ServiceArrow /></span>
            </div>
          </a>
          <a className="service-card" href="/services#it-infrastructure-management">
            <div className="service-card-image">
              <img src="/service-infrastructure.webp" alt="An infrastructure engineer monitoring server racks in a data centre" loading="lazy" decoding="async" />
              <div className="service-card-image-overlay">
                <span className="service-card-index">02</span>
                <h3>IT Infrastructure Management</h3>
              </div>
            </div>
            <div className="service-card-content">
              <p>Keep critical IT systems secure, reliable and ready to scale.</p>
              <span className="service-card-link">Explore IT Infrastructure <ServiceArrow /></span>
            </div>
          </a>
          <a className="service-card" href="/services#digital-solutions">
            <div className="service-card-image">
              <img src="/service-digital.webp" alt="A digital product team reviewing an interface together" loading="lazy" decoding="async" />
              <div className="service-card-image-overlay">
                <span className="service-card-index">03</span>
                <h3>Digital Solutions</h3>
              </div>
            </div>
            <div className="service-card-content">
              <p>Improve how your teams work and customers interact with your business.</p>
              <span className="service-card-link">Explore Digital Solutions <ServiceArrow /></span>
            </div>
          </a>
          <a className="service-card" href="/services#consulting-growth-services">
            <div className="service-card-image">
              <img src="/service-consulting.webp" alt="A consultant and client leaders reviewing a business roadmap" loading="lazy" decoding="async" />
              <div className="service-card-image-overlay">
                <span className="service-card-index">04</span>
                <h3>Consulting &amp; Growth Services</h3>
              </div>
            </div>
            <div className="service-card-content">
              <p>Get practical support for technology and digital communications.</p>
              <span className="service-card-link">Explore Consulting Services <ServiceArrow /></span>
            </div>
          </a>
        </div>
      </section>

      <section ref={businessRouteRef} className="business-route-section" aria-labelledby="business-route-heading">
        <div className="business-route-hero">
          <div className="business-route-intro">
            <p>Start with the requirement in front of you</p>
            <h2 id="business-route-heading">
              <span>Find the right route</span>
              <span className="section-heading-accent">for your business needs.</span>
            </h2>
            <p className="business-route-summary">
              Whether you need to strengthen a team, improve day-to-day IT operations or deliver a digital initiative,
              start with the outcome you need to achieve.
            </p>
          </div>
        </div>
        <div className="business-route-list">
          <article className="business-route-card">
            <div className="business-route-card-top">
              <span className="business-route-icon"><RouteIcon type="talent" /></span>
              <span className="business-route-index">01</span>
            </div>
            <h3>Need flexible or permanent talent?</h3>
            <p>Access contract staffing, permanent recruitment and specialist talent across IT and non-IT roles.</p>
            <a href="/contact#enquiry-routes">Request Talent <ServiceArrow /></a>
          </article>
          <article className="business-route-card">
            <div className="business-route-card-top">
              <span className="business-route-icon"><RouteIcon type="infrastructure" /></span>
              <span className="business-route-index">02</span>
            </div>
            <h3>Need a more dependable IT environment?</h3>
            <p>Discuss infrastructure management, ongoing IT support or vendor-neutral technology guidance.</p>
            <a href="/contact#enquiry-routes">Schedule an Infrastructure Consultation <ServiceArrow /></a>
          </article>
          <article className="business-route-card">
            <div className="business-route-card-top">
              <span className="business-route-icon"><RouteIcon type="digital" /></span>
              <span className="business-route-index">03</span>
            </div>
            <h3>Planning a website, application or integration?</h3>
            <p>Explore digital solutions shaped around your workflows, users and long-term needs.</p>
            <a href="/contact#enquiry-routes">Discuss a Digital Project <ServiceArrow /></a>
          </article>
        </div>
      </section>

      <section ref={partnershipRef} className="partnership-section" aria-labelledby="partnership-heading">
        <div className="partnership-intro">
          <p>Why Prodcon</p>
          <h2 id="partnership-heading">Built for accountability, <span className="section-heading-accent">long-term partnership.</span></h2>
          <p>
            Choosing a partner for technology or workforce delivery takes confidence in their responsiveness,
            transparency and continued support. Prodcon brings established experience and direct, relationship-led
            engagement to every requirement.
          </p>
          <a href="/about#scale-and-reach">Learn Why Prodcon <ServiceArrow /></a>
        </div>
        <div className="partnership-points">
          <article className="partnership-point-card">
            <div className="partnership-point-image">
              <img src="/partnership-experience.webp" alt="An experienced leader guiding colleagues through an operating plan" loading="lazy" decoding="async" />
              <div className="partnership-point-overlay">
                <span>01</span>
                <h3>Experience that supports better decisions</h3>
              </div>
            </div>
            <div className="partnership-point-copy">
              <p>More than 25 years of operating experience across technology, talent and business support.</p>
            </div>
          </article>
          <article className="partnership-point-card">
            <div className="partnership-point-image">
              <img src="/partnership-capability.webp" alt="Talent and technology colleagues working together in one office" loading="lazy" decoding="async" />
              <div className="partnership-point-overlay">
                <span>02</span>
                <h3>Technology and talent under one roof</h3>
              </div>
            </div>
            <div className="partnership-point-copy">
              <p>Connected capability for workforce needs and technology delivery.</p>
            </div>
          </article>
          <article className="partnership-point-card">
            <div className="partnership-point-image">
              <img src="/partnership-guidance.webp" alt="A consultant and client comparing technology options" loading="lazy" decoding="async" />
              <div className="partnership-point-overlay">
                <span>03</span>
                <h3>Vendor-neutral guidance</h3>
              </div>
            </div>
            <div className="partnership-point-copy">
              <p>Recommendations shaped by your requirements, without a predetermined platform or product.</p>
            </div>
          </article>
          <article className="partnership-point-card">
            <div className="partnership-point-image">
              <img src="/partnership-accountability.webp" alt="A senior partner listening to a client team and agreeing next steps" loading="lazy" decoding="async" />
              <div className="partnership-point-overlay">
                <span>04</span>
                <h3>Direct accountability</h3>
              </div>
            </div>
            <div className="partnership-point-copy">
              <p>Founder-led involvement and relationship-led engagement support clear communication.</p>
            </div>
          </article>
        </div>
      </section>

      <section ref={industriesRef} className="industries-section" aria-labelledby="industries-heading">
        <div className="closing-section-heading">
          <p>Relevant where business is moving</p>
          <h2 id="industries-heading">Support for organisations <span className="section-heading-accent">across critical sectors.</span></h2>
          <p>Prodcon supports workforce requirements, technology operations and digital delivery across a range of business environments.</p>
        </div>
        <div className="industry-links">
          {[
            ["BFSI", "bfsi", "bfsi"],
            ["Airline & Aviation", "airline-aviation", "aviation"],
            ["Pharmaceutical & Life Sciences", "pharmaceutical-life-sciences", "life-sciences"],
            ["Healthcare & Medical Services", "healthcare-medical-services", "healthcare"],
            ["Media, Entertainment & Communications", "media-entertainment-communications", "media"],
            ["Research & Development", "research-development", "research"],
          ].map(([label, slug, icon]) => (
            <a className="industry-link-card" key={slug} href={`/industries#${slug}`}>
              <span className="industry-link-title">
                <span className="industry-card-icon" aria-hidden="true"><img src={`/industry-icons/${icon}.svg`} alt="" /></span>
                <span className="industry-link-label">{label}</span>
                <ServiceArrow />
              </span>
            </a>
          ))}
        </div>
        <a className="industry-explore-link" href="/industries">Explore Industries <ServiceArrow /></a>
      </section>

      <section className="approach-section" id="approach" aria-labelledby="approach-heading">
        <div className="approach-heading">
          <p>Our approach</p>
          <h2 id="approach-heading">Start with the requirement. <span className="section-heading-accent">Stay focused on the outcome.</span></h2>
        </div>
        <div className="approach-detail">
          <p>Every engagement begins by understanding the business context, the operating requirement and the people involved.</p>
          <p>From there, Prodcon aligns the relevant talent, technology or digital-delivery capability and maintains clear communication throughout the engagement.</p>
          <a href="/#approach">Our Approach <ServiceArrow /></a>
        </div>
      </section>

      <section className="insights-section" aria-labelledby="insights-heading">
        <div>
          <p>Insights preview</p>
          <h2 id="insights-heading">Useful perspectives <span className="section-heading-accent">for practical decisions.</span></h2>
          <p>Guidance on workforce planning, IT operations and digital delivery to help business and technology leaders ask better questions before choosing a solution.</p>
          <a className="insights-preview-cta" href="/insights">Visit Insights <ServiceArrow /></a>
        </div>
      </section>

      <section className="closing-cta-section" aria-labelledby="closing-cta-heading">
        <p>Let’s talk about what you need next</p>
        <h2 id="closing-cta-heading">Let’s discuss what <span className="section-heading-accent-light">your business needs next.</span></h2>
        <p>Tell us whether your priority is talent, infrastructure, digital delivery or a broader technology requirement. We’ll connect you with the right Prodcon team.</p>
        <div>
          <a href="/contact">Talk to Our Team <ServiceArrow /></a>
          <a href="/services">Explore Our Solutions <ServiceArrow /></a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="/" aria-label="Prodcon home">
            <img src="/prodcon-logo.png" alt="Prodcon" />
            <span>Prodcon Tech Services Pvt. Ltd.</span>
          </a>
          <p>Dependable technology, talent and digital solutions for organisations that need practical capability and accountable delivery.</p>
          <nav aria-label="Footer navigation">
            {[
              ["Home", "/"], ["About", "/about"], ["Digital Solutions", "/digital-solutions"],
              ["Industries", "/industries"], ["Services", "/services"], ["Insights", "/insights"],
              ["Careers", "/careers"], ["Contact", "/contact"],
            ].map(([label, path]) => <a key={path} href={path}>{label}</a>)}
          </nav>
        </div>
        <div className="footer-legal">© 2026 Prodcon Tech Services Pvt. Ltd. All rights reserved.</div>
      </footer>

      <div className={`compact-navigation ${compactNavVisible ? "visible" : ""}`}>
        <a className="compact-brand" href="#top" aria-label="Prodcon home">
          <img src="/prodcon-logo.png" alt="Prodcon" />
        </a>

        <button
          className={`menu-trigger ${menuOpen ? "open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="compact-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-label">{menuOpen ? "Close" : "Menu"}</span>
          <span className="burger-lines" aria-hidden="true"><i /><i /></span>
        </button>

        <a className="back-to-top" href="#top" aria-label="Back to top">
          <span aria-hidden="true">↑</span>
        </a>
      </div>

      <div
        className={`menu-backdrop ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />

      <aside id="compact-menu" className={`compact-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <button
          className="compact-menu-close"
          type="button"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        >
          <span>Close</span><i aria-hidden="true">×</i>
        </button>
        <nav aria-label="Compact navigation">
          {NAV_ITEMS.map((item, index) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="compact-talk" href="/contact">
          Talk to us <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </main>
  );
}
