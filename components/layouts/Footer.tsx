import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import RelatedLinks from "@/components/seo/RelatedLinks";
import { officeInfo, siteConfig } from "@/lib/site-config";
import {
  GBP_ADDRESS_FULL,
  GBP_DIRECTIONS_URL,
  GBP_OFFICE_MAP_PATH,
  GBP_ONLINE_APPOINTMENTS,
  GBP_PHONE_DISPLAY,
  GBP_REVIEWS_URL,
  GBP_SERVICE_AREAS,
  GBP_WEBSITE,
} from "@/lib/gbp-nap";
import GbpSpecialHours from "@/components/shared/GbpSpecialHours";
import {
  ENTITY_OUTBOUND_LINKS,
  FOOTER_LINK_COLUMNS,
  SOCIAL_OUTBOUND_LINKS,
} from "@/lib/link-strategy";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer role="contentinfo">
      <RelatedLinks />

      <div className="w-full border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-[3px] border-primary">
                <Image
                  src="/realty/dr-jan-duffy.jpg"
                  alt="Dr. Jan Duffy, REALTOR® serving Anthem Henderson"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Ready to Make Your Move?
                </p>
                <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Talk to Dr. Jan Duffy Today
                </h2>
                <p className="mt-2 max-w-md text-pretty text-sm text-muted-foreground">
                  Buying or selling in Anthem Henderson — Sun City Anthem,
                  Solera, Country Club, or Highlands — start with a live comps
                  call.
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 sm:items-end">
              <a
                href="tel:+17025000453"
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary px-8 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                (702) 500-0453
              </a>
              <Link
                href="/contact"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Or send a message
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-background">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <nav aria-label="Site sections" className="mb-10">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {FOOTER_LINK_COLUMNS.map((column) => (
                <div key={column.id}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {column.title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {column.links.map((link) => (
                      <li key={`${column.id}-${link.href}`}>
                        <Link
                          href={link.href}
                          className="text-sm text-foreground/90 transition-colors hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          <div className="grid gap-6 border-t border-border pt-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-foreground">
                Anthem Henderson | Homes By Dr. Jan Duffy
              </p>
              <p className="text-xs text-muted-foreground">
                © {currentYear} {siteConfig.name} · Berkshire Hathaway
                HomeServices Nevada Properties · License S.0197614.LLC
              </p>
              <p className="text-xs text-muted-foreground">
                {GBP_ADDRESS_FULL}
              </p>
              <p className="text-xs text-muted-foreground">
                <a
                  href="tel:+17025000453"
                  className="underline-offset-2 hover:underline"
                >
                  {GBP_PHONE_DISPLAY}
                </a>{" "}
                · Open {officeInfo.hours.display}, Sunday–Saturday ·{" "}
                <a
                  href={GBP_WEBSITE}
                  className="underline-offset-2 hover:underline"
                >
                  www.anthemhenderson.com
                </a>
              </p>
              <p className="text-xs text-muted-foreground">
                Service area: {GBP_SERVICE_AREAS.join(" · ")}
              </p>
              <p className="text-xs text-muted-foreground">
                {GBP_ONLINE_APPOINTMENTS}
              </p>
              <GbpSpecialHours className="pt-1 [&_p]:text-xs [&_li]:text-xs" />
              <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                <a
                  href="tel:+17025000453"
                  className="text-primary underline-offset-2 hover:underline"
                >
                  Call
                </a>
                <a
                  href={GBP_DIRECTIONS_URL}
                  className="text-primary underline-offset-2 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Directions
                </a>
                <Link
                  href={GBP_OFFICE_MAP_PATH}
                  className="text-primary underline-offset-2 hover:underline"
                >
                  Office map
                </Link>
                <a
                  href={GBP_REVIEWS_URL}
                  className="text-primary underline-offset-2 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  View Google Reviews
                </a>
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Brokerage:{" "}
                <a
                  href="https://www.bhhs.com"
                  className="text-primary underline-offset-2 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Berkshire Hathaway HomeServices
                </a>
                {" · "}
                Licensed by the{" "}
                <a
                  href="https://red.nv.gov/"
                  className="text-primary underline-offset-2 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Nevada Real Estate Division
                </a>
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Follow & verify
                </p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                  {SOCIAL_OUTBOUND_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-sm text-primary underline-offset-2 hover:underline"
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Local entities
                </p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                  {ENTITY_OUTBOUND_LINKS.filter(
                    (link) =>
                      !link.href.includes("bhhs.com") &&
                      !link.href.includes("red.nv.gov"),
                  ).map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-sm text-primary underline-offset-2 hover:underline"
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="mt-0.5 h-8 w-8 shrink-0"
                  aria-hidden="true"
                  fill="currentColor"
                >
                  <path d="M12 3L2 12h3v9h6v-5h2v5h6v-9h3L12 3zm0 2.5l7 6.3V20h-4v-5H9v5H5v-8.2l7-6.3z" />
                  <rect x="8" y="13" width="8" height="1.5" />
                  <rect x="8" y="15.5" width="8" height="1.5" />
                </svg>
                <span className="max-w-[280px] text-left leading-snug">
                  Equal Housing Opportunity. We are pledged to the letter and
                  spirit of U.S. policy for the achievement of equal housing
                  opportunity.
                </span>
              </div>
            </div>
          </div>

          <div className="my-6 h-px w-full bg-border" />
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            Market statistics on this page are aggregate figures and structural
            community facts believed accurate as of their stated date, but are
            not guaranteed and should be independently verified. For current,
            live Anthem Henderson MLS listings, contact Dr. Jan Duffy at (702)
            500-0453.
          </p>
        </div>
      </div>
    </footer>
  );
}
