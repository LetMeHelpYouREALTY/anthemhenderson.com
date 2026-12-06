"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const REALSCOUT_SCRIPT =
  "https://em.realscout.com/widgets/realscout-web-components.umd.js";

/**
 * Loads the RealScout widget script only when a listings host enters the viewport.
 * Keeps ~210KB of third-party JS off the critical path for LCP/FCP.
 */
export default function RealScoutScript() {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    const targets = document.querySelectorAll(
      "realscout-office-listings, .realscout-office-listings-host",
    );

    if (targets.length === 0) {
      // No widget on this page — skip loading entirely.
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [shouldLoad]);

  if (!shouldLoad) return null;

  return (
    <Script
      src={REALSCOUT_SCRIPT}
      type="module"
      strategy="lazyOnload"
    />
  );
}
