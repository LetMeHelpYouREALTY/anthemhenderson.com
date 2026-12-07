"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const REALSCOUT_SCRIPT =
  "https://em.realscout.com/widgets/realscout-web-components.umd.js";

const HOST_SELECTOR =
  "realscout-office-listings, .realscout-office-listings-host";

/**
 * Loads the RealScout widget script after the listings host is actually
 * on-screen (no generous rootMargin) and the browser is idle — keeps the
 * ~165KiB widget off the critical path for LCP / TBT.
 */
export default function RealScoutScript() {
  const pathname = usePathname();
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    const scheduleLoad = () => {
      if (cancelled) return;
      const run = () => {
        if (!cancelled) setShouldLoad(true);
      };
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(run, { timeout: 2500 });
      } else {
        timeoutId = setTimeout(run, 400);
      }
    };

    const watchTargets = (targets: NodeListOf<Element> | Element[]) => {
      if (targets.length === 0) return false;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            mutationObserver?.disconnect();
            scheduleLoad();
          }
        },
        // No prefetch margin — homepage listings sit just below the hero on
        // mobile and a 200px margin was pulling RealScout onto the critical path.
        { rootMargin: "0px", threshold: 0.01 },
      );
      targets.forEach((el) => observer?.observe(el));
      return true;
    };

    const existing = document.querySelectorAll(HOST_SELECTOR);
    if (watchTargets(existing)) {
      return () => {
        cancelled = true;
        observer?.disconnect();
        mutationObserver?.disconnect();
        if (
          idleId !== null &&
          typeof window.cancelIdleCallback === "function"
        ) {
          window.cancelIdleCallback(idleId);
        }
        if (timeoutId !== null) clearTimeout(timeoutId);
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
      cancelled = true;
      observer?.disconnect();
      mutationObserver?.disconnect();
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) clearTimeout(timeoutId);
    };
  }, [pathname, shouldLoad]);

  if (!shouldLoad) return null;

  return <Script src={REALSCOUT_SCRIPT} type="module" strategy="lazyOnload" />;
}
