import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Home, CheckCircle, Building2 } from "lucide-react";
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

export const metadata = createPageMetadata("/55-plus-communities/terra-bella");

const placeSchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Terra Bella at Anthem",
  description:
    "55+ elevator-served condominium community inside the Anthem Henderson master plan — one of six Anthem Community Council members, compared with Sun City Anthem and Solera.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Henderson",
    addressRegion: "NV",
    postalCode: "89052",
  },
};

const faqs = [
  {
    q: "Is Terra Bella part of Anthem Henderson?",
    a: "Yes. Terra Bella is one of the six Anthem Community Council members — Sun City Anthem, Solera at Anthem, Anthem Country Club, Anthem Highlands, Coventry, and Terra Bella.",
  },
  {
    q: "How does Terra Bella differ from Sun City Anthem or Solera?",
    a: "Terra Bella is Anthem's 55+ condominium option with elevator-served buildings and attached garages. Sun City Anthem and Solera are primarily single-family 55+ communities. Dr. Jan compares dues, floor plans, and lock-and-leave fit before you tour.",
  },
  {
    q: "Who is Terra Bella a fit for?",
    a: "Buyers who want Anthem's 89052 corridor with less exterior maintenance — snowbirds, seasonal residents, and anyone downshifting from a house. Eligibility and guest rules are confirmed before you write.",
  },
];

export default function TerraBellaPage() {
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
            <Link href="/55-plus-communities" className="hover:text-blue-600">
              55+ Communities
            </Link>
            {" / "}
            <span className="text-slate-900">Terra Bella</span>
          </nav>

          <section className="mx-auto mb-12 max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-900">
              <Building2 className="mr-2 h-4 w-4" aria-hidden="true" />
              Anthem Henderson · 55+ condominiums
            </p>
            <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Terra Bella at Anthem
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Elevator-served 55+ condominiums inside Anthem — lock-and-leave
              living compared with Sun City Anthem and Solera before the first
              tour.
            </p>
          </section>

          <section className="relative mx-auto mb-12 max-w-5xl overflow-hidden rounded-2xl border border-slate-200">
            <div className="relative aspect-[21/9]">
              <Image
                src="/images/neighborhoods/anthem-55plus-h3.jpg"
                alt="Terra Bella at Anthem 55+ condominium community in Henderson Nevada"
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
                Why Terra Bella buyers start here
              </h2>
              <ul className="space-y-3 text-slate-700">
                {[
                  "One of six Anthem Community Council member villages",
                  "Elevator-served buildings with attached garages",
                  "Lock-and-leave HOA coverage on buildings and common ground",
                  "Side-by-side compare with Sun City Anthem and Solera",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-900">
                <Home className="h-5 w-5 text-teal-600" aria-hidden="true" />
                Next step
              </h2>
              <p className="mb-4 text-slate-600">
                Call for a Terra Bella shortlist — condo vs house 55+ paths —
                with live comps and dues before you fly or drive in.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${GBP_PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white hover:bg-teal-800"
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
              Terra Bella FAQs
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
                href="/55-plus-communities/sun-city-anthem"
                className="font-semibold text-blue-600 hover:underline"
              >
                Sun City Anthem
              </Link>
              ,{" "}
              <Link
                href="/55-plus-communities/solera-anthem"
                className="font-semibold text-blue-600 hover:underline"
              >
                Solera at Anthem
              </Link>
              , and the{" "}
              <Link
                href="/55-plus-communities"
                className="font-semibold text-blue-600 hover:underline"
              >
                55+ communities hub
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
