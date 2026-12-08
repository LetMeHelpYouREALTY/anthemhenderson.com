import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Home, CheckCircle, Mountain } from "lucide-react";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import { createPageMetadata } from "@/lib/page-seo";
import {
  GBP_ADDRESS_FULL,
  GBP_PHONE_DISPLAY,
  GBP_PHONE_TEL,
} from "@/lib/gbp-nap";
import { officeInfo } from "@/lib/site-config";

export const metadata = createPageMetadata("/neighborhoods/madeira-canyon");

const placeSchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Madeira Canyon",
  description:
    "Trail-adjacent gated and non-gated options next to the Anthem Henderson master plan, with foothill setting and lot-position comps.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Henderson",
    addressRegion: "NV",
    postalCode: "89052",
  },
};

const faqs = [
  {
    q: "Is Madeira Canyon part of Anthem Henderson?",
    a: "No. Madeira Canyon is a separate HOA next to Anthem's southern edge in Henderson, NV. It is not one of the six Anthem Community Council members, but buyers often compare it with Anthem Highlands and Coventry.",
  },
  {
    q: "Are Madeira Canyon homes gated?",
    a: "Some sections offer gated access; others do not. Gate status, HOA stack, and trail adjacency should be confirmed on every address before you write — Dr. Jan maps that on the tour plan.",
  },
  {
    q: "How should I compare Madeira Canyon with Coventry or Highlands?",
    a: "Start with gate preference, trail access, lot size, and view orientation. Then pull live comps by street. Village matching first saves tours on the wrong parcel.",
  },
];

export default function MadeiraCanyonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }}
      />
      {/* FAQPage JSON-LD comes from RouteJsonLd via PAGE_SEO — keep visible faqs in sync */}
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <nav className="mx-auto mb-6 max-w-6xl text-sm text-slate-500">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            {" / "}
            <Link href="/neighborhoods" className="hover:text-blue-600">
              Neighborhoods
            </Link>
            {" / "}
            <span className="text-slate-900">Madeira Canyon</span>
          </nav>

          <section className="mx-auto mb-12 max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-900">
              <Mountain className="mr-2 h-4 w-4" aria-hidden="true" />
              Next to Anthem Henderson · Trail-adjacent options
            </p>
            <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Madeira Canyon Homes
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Trail-adjacent living next to Anthem with gated and open-street
              options — matched by HOA map, lot position, and live comps before
              you tour.
            </p>
          </section>

          <section className="relative mx-auto mb-12 max-w-5xl overflow-hidden rounded-2xl border border-slate-200">
            <div className="relative aspect-[21/9]">
              <Image
                src="/images/neighborhoods/anthem-listings-h2.jpg"
                alt="Madeira Canyon foothill homes next to Anthem Henderson near desert trails"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover"
              />
            </div>
          </section>

          <section className="mx-auto mb-16 grid max-w-5xl gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-slate-900">
                Madeira Canyon buyer checklist
              </h2>
              <ul className="space-y-3 text-slate-700">
                {[
                  "Confirm gate status and guest access on every address",
                  "Trail adjacency and lot orientation drive premiums",
                  "Compare against Coventry and Highlands for open-street alternatives",
                  "Private showings sequenced after village and dues fit",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-900">
                <Home className="h-5 w-5 text-sky-600" aria-hidden="true" />
                Next step
              </h2>
              <p className="mb-4 text-slate-600">
                Call for a Madeira Canyon shortlist — gated vs open-street —
                with live comps before you fly or drive in.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${GBP_PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 py-3 font-semibold text-white hover:bg-sky-800"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {GBP_PHONE_DISPLAY}
                </a>
                <Link
                  href="/listings"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Browse Anthem listings
                </Link>
              </div>
              <p className="mt-4 flex items-start gap-2 text-sm text-slate-500">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                {GBP_ADDRESS_FULL} · Open {officeInfo.hours.display}, 7 days
              </p>
            </div>
          </section>

          <section className="mx-auto mb-16 max-w-4xl">
            <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
              Madeira Canyon FAQs
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-lg border border-slate-200 bg-white p-5"
                >
                  <h3 className="font-semibold text-slate-900">{faq.q}</h3>
                  <p className="mt-2 text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto mb-8 max-w-4xl text-center">
            <p className="text-slate-600">
              Also compare{" "}
              <Link
                href="/neighborhoods/anthem-coventry"
                className="font-semibold text-blue-600 hover:underline"
              >
                Anthem Coventry
              </Link>
              ,{" "}
              <Link
                href="/neighborhoods/anthem-highlands"
                className="font-semibold text-blue-600 hover:underline"
              >
                Anthem Highlands
              </Link>
              , and{" "}
              <Link
                href="/neighborhoods/anthem-country-club"
                className="font-semibold text-blue-600 hover:underline"
              >
                Anthem Country Club
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
