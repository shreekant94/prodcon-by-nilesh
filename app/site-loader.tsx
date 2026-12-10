"use client";

import { useEffect, useState } from "react";

export default function SiteLoader() {
  const [progress, setProgress] = useState(1);
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    let frame = 0;
    let hideTimer = 0;
    let ready = document.readyState === "complete";

    const finishLoading = () => {
      ready = true;
    };

    document.documentElement.classList.add("site-loading");
    if (ready) window.setTimeout(finishLoading, 0);
    window.addEventListener("load", finishLoading, { once: true });

    const animateProgress = (now: number) => {
      const elapsed = now - startedAt;
      const eased = 1 - Math.pow(1 - Math.min(elapsed / 1650, 1), 3);
      const value = ready && elapsed >= 1650 ? 100 : Math.min(92, Math.round(1 + eased * 91));

      setProgress(value);

      if (value >= 100) {
        setExiting(true);
        hideTimer = window.setTimeout(() => {
          setVisible(false);
          document.documentElement.classList.remove("site-loading");
        }, 320);
        return;
      }

      if (elapsed >= 5000) {
        setProgress(100);
        setExiting(true);
        hideTimer = window.setTimeout(() => {
          setVisible(false);
          document.documentElement.classList.remove("site-loading");
        }, 320);
        return;
      }

      frame = window.requestAnimationFrame(animateProgress);
    };

    frame = window.requestAnimationFrame(animateProgress);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer);
      window.removeEventListener("load", finishLoading);
      document.documentElement.classList.remove("site-loading");
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`site-loader${exiting ? " is-exiting" : ""}`} role="status" aria-label="Loading Prodcon website">
      <div className="site-loader-content">
        <div className="site-loader-brand">
          <span className="site-loader-mark"><img src="/prodcon-favicon.png" alt="" /></span>
          <span className="site-loader-wordmark">PRODCON<span>TECH SERVICES</span></span>
        </div>
        <div className="site-loader-progress-row">
          <span>Loading</span>
          <span className="site-loader-count">{progress}<small>%</small></span>
        </div>
        <div className="site-loader-track" role="progressbar" aria-label="Page loading progress" aria-valuemin={1} aria-valuemax={100} aria-valuenow={progress}>
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
