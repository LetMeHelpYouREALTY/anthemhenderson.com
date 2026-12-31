import Link from "next/link";
import { Clock, Phone } from "lucide-react";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import { createPageMetadata, PAGE_SEO } from "@/lib/page-seo";
import { officeInfo, siteConfig } from "@/lib/site-config";
import {
  BOOK_CALL_URL,
  GBP_ADDRESS_FULL,
  GBP_DIRECTIONS_URL,
  GBP_PHONE_DISPLAY,
  GBP_PHONE_TEL,
  GBP_REVIEWS_URL,
} from "@/lib/gbp-nap";
import GbpSpecialHours from "@/components/shared/GbpSpecialHours";
import GbpMapEmbed from "@/components/shared/GbpMapEmbed";

export const metadata = createPageMetadata("/site-map");

const GROUPS: { title: string; match: (path: string) => boolean }[] = [
  {
    title: "Anthem Henderson",
    match: (path) =>
      path === "/" ||
      path === "/listings" ||
      path === "/neighborhoods" ||
      path.startsWith("/neighborhoods/anthem") ||
      path === "/neighborhoods/madeira-canyon" ||
      path === "/neighborhoods/henderson",
  },
  {
    title: "55+ communities",
    match: (path) => path.startsWith("/55-plus-communities"),
  },
  {
    title: "Buy and sell",
    match: (path) =>
      path.startsWith("/buyers") ||
      path.startsWith("/sellers") ||
      path === "/home-valuation" ||
      path === "/relocation" ||
      path === "/luxury-homes" ||
      path === "/new-construction" ||
      path === "/investment-properties" ||
      path === "/services",
  },
  { title: "Market reports", match: (path) => path.startsWith("/market") },
  {
    title: "Compare neighborhoods",
    match: (path) =>
      path.startsWith("/neighborhoods/") &&
      !path.startsWith("/neighborhoods/anthem") &&
      path !== "/neighborhoods/madeira-canyon" &&
      path !== "/neighborhoods/henderson",
  },
  {
    title: "About and contact",
    match: (path) =>
      [
        "/about",
        "/contact",
        "/faq",
        "/google-business",
        "/office-map",
        "/why-berkshire-hathaway",
        "/site-map",
      ].includes(path),
  },
];

export default function SiteMapPage() {
  const paths = Object.keys(PAGE_SEO).filter(
    (path) => path !== "/security-policy",
  );

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            {siteConfig.shortName}
          </p>
          <h1 className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground">
            Anthem Henderson site map
          </h1>
          <p className="mt-4 max-w-3xl text-pretty text-base text-muted-foreground">
            Every public page on {siteConfig.name} is listed here so buyers,
            sellers, and crawlers can reach village, 55+, and service pages in
            one hop. Call {GBP_PHONE_DISPLAY} for live Anthem comps.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <a
              href={`tel:${GBP_PHONE_TEL}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 font-semibold text-primary-foreground"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {GBP_PHONE_DISPLAY}
            </a>
            <a
              href={GBP_DIRECTIONS_URL}
              className="inline-flex h-10 items-center rounded-lg border border-border px-4 font-medium text-foreground"
              rel="noopener noreferrer"
              target="_blank"
            >
              Directions
            </a>
            <a
              href={GBP_REVIEWS_URL}
              className="inline-flex h-10 items-center rounded-lg border border-border px-4 font-medium text-foreground"
              rel="noopener noreferrer"
              target="_blank"
            >
              View Google Reviews
            </a>
            <a
              href={BOOK_CALL_URL}
              className="inline-flex h-10 items-center rounded-lg border border-border px-4 font-medium text-foreground"
              rel="noopener noreferrer"
              target="_blank"
            >
              Book a call
            </a>
          </div>

          <dl className="mt-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-foreground">
                {siteConfig.name}
              </dt>
              <dd>{GBP_ADDRESS_FULL}</dd>
              <dd className="mt-1">{officeInfo.brokerLicenseLine}</dd>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-foreground">Hours</dt>
                <dd>{officeInfo.hours.displayLong}</dd>
                <GbpSpecialHours className="mt-2" />
              </div>
            </div>
          </dl>

          <GbpMapEmbed className="mt-8" />

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {GROUPS.map((group) => {
              const links = paths
                .filter(group.match)
                .map((path) => PAGE_SEO[path])
                .filter(Boolean);
              if (links.length === 0) return null;
              return (
                <section key={group.title}>
                  <h2 className="text-xl font-bold tracking-tight text-foreground">
                    {group.title}
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {links.map((entry) => (
                      <li key={entry.path}>
                        <Link
                          href={entry.path}
                          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                        >
                          {entry.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
