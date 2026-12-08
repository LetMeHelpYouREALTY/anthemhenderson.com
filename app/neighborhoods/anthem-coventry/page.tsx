import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Home, CheckCircle, Trees } from "lucide-react";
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

export const metadata = createPageMetadata("/neighborhoods/anthem-coventry");

const placeSchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Anthem Coventry",
  description:
    "Established foothill single-family streets inside Anthem Henderson with valley and ridge views, Anthem HOA maps, and lot-position comps.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Henderson",
    addressRegion: "NV",
    postalCode: "89052",
  },
};

const faqs = [
  {
    q: "Where is Anthem Coventry in Henderson?",
    a: "Anthem Coventry is a foothill single-family village inside the Anthem master plan in Henderson, NV — near Highlands and Madeira Canyon on the McCullough Range side of the valley.",
  },
  {
    q: "How does Coventry differ from Anthem Highlands?",
    a: "Both are non-55+ Anthem villages. Street layout, HOA parcel maps, trail access points, and lot premiums differ block by block. Dr. Jan compares live comps by elevation and updates before you tour.",
  },
  {
    q: "Should Coventry buyers also see Madeira Canyon?",
    a: "Yes when you want gated or trail-adjacent options right next to Anthem; Madeira Canyon is a separate HOA outside the master plan. Village matching first keeps weekend tours on streets that match your gate, dues, and view priorities.",
  },
];

export default function AnthemCoventryPage() {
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
            <span className="text-slate-900">Anthem Coventry</span>
          </nav>

          <section className="mx-auto mb-12 max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-900">
              <Trees className="mr-2 h-4 w-4" aria-hidden="true" />
              Anthem Henderson · Move-up foothill streets
            </p>
            <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Anthem Coventry Homes
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Established Anthem single-family streets with foothill and valley
              views — priced by lot position and updates, not metro averages.
            </p>
          </section>

          <section className="relative mx-auto mb-12 max-w-5xl overflow-hidden rounded-2xl border border-slate-200">
            <div className="relative aspect-[21/9]">
              <Image
                src="/images/neighborhoods/anthem-listings-h2.jpg"
                alt="Anthem Coventry style residential street with mountain backdrop in Henderson Nevada"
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
                Why Coventry buyers start here
              </h2>
              <ul className="space-y-3 text-slate-700">
                {[
                  "Non-55+ Anthem inventory without Country Club gate logistics",
                  "Foothill and valley view premiums that swing street by street",
                  "Direct compare set with Highlands and Madeira Canyon",
                  "HOA and trail-access maps before the first private showing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-900">
                <Home className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                Next step
              </h2>
              <p className="mb-4 text-slate-600">
                Get a Coventry shortlist with live street comps, then private
                showings when the floor plan and lot fit.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${GBP_PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 font-semibold text-white hover:bg-emerald-800"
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
              Anthem Coventry FAQs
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
                href="/neighborhoods/anthem-highlands"
                className="font-semibold text-blue-600 hover:underline"
              >
                Anthem Highlands
              </Link>
              ,{" "}
              <Link
                href="/neighborhoods/madeira-canyon"
                className="font-semibold text-blue-600 hover:underline"
              >
                Madeira Canyon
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
