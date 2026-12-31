"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getRelatedLinks } from "@/lib/link-strategy";
import { normalizePath } from "@/lib/page-seo";

type RelatedLinksProps = {
  pathname?: string;
};

/**
 * Contextual internal link cluster for SEO/GEO/AEO crawl paths.
 * Mounted sitewide via Footer. Path comes from the App Router so pages stay static.
 */
export default function RelatedLinks({ pathname }: RelatedLinksProps) {
  const routePath = usePathname();
  const detected = normalizePath(pathname || routePath || "/");
  const cluster = getRelatedLinks(detected);

  if (cluster.links.length === 0) return null;

  return (
    <nav
      aria-labelledby="related-links-heading"
      className="w-full border-t border-border bg-card/30"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Keep exploring
        </p>
        <h2
          id="related-links-heading"
          className="text-balance text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          {cluster.title}
        </h2>
        <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {cluster.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
