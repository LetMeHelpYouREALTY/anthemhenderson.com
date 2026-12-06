"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const REALSCOUT_SCRIPT =
  "https://em.realscout.com/widgets/realscout-web-components.umd.js";

const HOST_SELECTOR =
  "realscout-office-listings, .realscout-office-listings-host";

/**
 * Loads the RealScout widget script when a listings host enters the viewport.
 * Re-scans on client navigations so later pages still get the script.
 */
export default function RealScoutScript() {
  const pathname = usePathname();
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const watchTargets = (targets: NodeListOf<Element> | Element[]) => {
      if (targets.length === 0) return false;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShouldLoad(true);
            observer?.disconnect();
            mutationObserver?.disconnect();
          }
        },
        { rootMargin: "200px 0px" },
      );
      targets.forEach((el) => observer?.observe(el));
      return true;
    };

    const existing = document.querySelectorAll(HOST_SELECTOR);
    if (watchTargets(existing)) {
      return () => {
        observer?.disconnect();
        mutationObserver?.disconnect();
      };
    }

    // Client navigations may mount hosts after this effect — watch the DOM.
    mutationObserver = new MutationObserver(() => {
      const next = document.querySelectorAll(HOST_SELECTOR);
      if (watchTargets(next)) {
        mutationObserver?.disconnect();
      }
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [pathname, shouldLoad]);

  if (!shouldLoad) return null;

  return <Script src={REALSCOUT_SCRIPT} type="module" strategy="lazyOnload" />;
}
