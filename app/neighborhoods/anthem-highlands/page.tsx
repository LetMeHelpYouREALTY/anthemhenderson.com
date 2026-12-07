import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mountain, Home, CheckCircle } from "lucide-react";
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

export const metadata = createPageMetadata("/neighborhoods/anthem-highlands");

const placeSchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Anthem Highlands",
  description:
    "Foothill single-family neighborhoods inside Anthem Henderson with McCullough Range views, lot-position premiums, and floor-plan comps.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Henderson",
    addressRegion: "NV",
    postalCode: "89052",
  },
};

const faqs = [
  {
    q: "Where is Anthem Highlands in Henderson?",
    a: "Anthem Highlands sits inside the Anthem master plan on the McCullough Range foothills in Henderson, NV — south of the Las Vegas Strip and east of the Anthem Country Club golf spine.",
  },
  {
    q: "How do Highlands homes price versus Sun City Anthem?",
    a: "Highlands is non-55+ single-family inventory. Pricing turns on elevation, ridge orientation, lot size, and updates — not Del Webb floor-plan tables. Dr. Jan pulls live street-level comps before you offer.",
  },
  {
    q: "Should I compare Highlands with Coventry or Madeira Canyon?",
    a: "Yes. Coventry and Madeira Canyon sit in the same Anthem footprint with different HOA maps, trail access, and gated options. Village matching first saves wasted tours.",
  },
];

export default function AnthemHighlandsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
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
            <span className="text-slate-900">Anthem Highlands</span>
          </nav>

          <section className="mx-auto mb-12 max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Mountain className="mr-2 h-4 w-4" aria-hidden="true" />
              Anthem Henderson · Foothill single-family
            </p>
            <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Anthem Highlands Homes
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Elevation, ridge orientation, and lot position move Highlands
              pricing more than valley averages. Dr. Jan maps floor plans and
              views before you tour.
            </p>
          </section>

          <section className="relative mx-auto mb-12 max-w-5xl overflow-hidden rounded-2xl border border-slate-200">
            <div className="relative aspect-[21/9]">
              <Image
                src="/images/neighborhoods/anthem-highlands-h3.jpg"
                alt="Anthem Highlands foothill homes with McCullough Range views in Henderson Nevada"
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
                Why Highlands buyers call first
              </h2>
              <ul className="space-y-3 text-slate-700">
                {[
                  "McCullough foothill setting with ridge and valley view premiums",
                  "Non-55+ single-family streets inside the Anthem master plan",
                  "Comps by elevation and lot position — not metro medians",
                  "Easy compare set with Coventry and Madeira Canyon",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-900">
                <Home className="h-5 w-5 text-blue-600" aria-hidden="true" />
                Next step
              </h2>
              <p className="mb-4 text-slate-600">
                Get a Highlands street shortlist with live comps, then private
                showings when the floor plan fits.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${GBP_PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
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
              Anthem Highlands FAQs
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
                href="/neighborhoods/anthem-country-club"
                className="font-semibold text-blue-600 hover:underline"
              >
                Anthem Country Club
              </Link>
              ,{" "}
              <Link
                href="/55-plus-communities/sun-city-anthem"
                className="font-semibold text-blue-600 hover:underline"
              >
                Sun City Anthem
              </Link>
              , and{" "}
              <Link
                href="/55-plus-communities/solera-anthem"
                className="font-semibold text-blue-600 hover:underline"
              >
                Solera at Anthem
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
