import Link from "next/link";
import { Phone } from "lucide-react";
import CalendlyAfterListings from "@/components/calendly/CalendlyAfterListings";
import { GBP_PHONE_DISPLAY, GBP_PHONE_TEL } from "@/lib/gbp-nap";

/**
 * Sitewide listings CTA strip — does NOT remount a second RealScout
 * office-listings widget (homepage + /listings already host live MLS).
 * Keeps Calendly after the CTA for conversion without the extra JS/TBT cost.
 */
export default function RealScoutListings() {
  return (
    <section className="border-y border-border bg-slate-50 py-14 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Browse Anthem Henderson Homes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg">
            Live MLS for Sun City Anthem, Solera, Country Club, Highlands, and
            more — open the full search or call for floor-plan comps.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/listings"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View Anthem listings
            </Link>
            <a
              href={`tel:${GBP_PHONE_TEL}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {GBP_PHONE_DISPLAY}
            </a>
            <a
              href="https://drjanduffy.realscout.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
            >
              Open RealScout search
            </a>
          </div>
        </div>
        <CalendlyAfterListings />
      </div>
    </section>
  );
}
