import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Shield, CheckCircle, Star } from "lucide-react";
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

export const metadata = createPageMetadata(
  "/neighborhoods/anthem-country-club",
);

const placeSchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Anthem Country Club",
  description:
    "Guard-gated golf community inside Anthem Henderson with custom and semi-custom estates, membership options, and dues-aware offer strategy.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Henderson",
    addressRegion: "NV",
    postalCode: "89052",
  },
};

const faqs = [
  {
    q: "Do I need a golf membership to buy in Anthem Country Club?",
    a: "No. Homes sell to golf and non-golf buyers. Membership options and dues should still be mapped into your offer budget before you write — Dr. Jan walks that checklist on every ACC tour plan.",
  },
  {
    q: "How is Anthem Country Club different from The Ridges or Southern Highlands?",
    a: "ACC sits inside the Anthem Henderson master plan with its own gate, golf spine, and HOA stack. Compare-set tours only help after you know whether you want Anthem village logistics versus a different Henderson or Summerlin luxury node.",
  },
  {
    q: "What drives pricing inside Anthem Country Club?",
    a: "Cul-de-sac premiums, golf adjacency, lot size, renovation level, and membership status. Live comps by street beat published medians.",
  },
];

export default function AnthemCountryClubPage() {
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
            <span className="text-slate-900">Anthem Country Club</span>
          </nav>

          <section className="mx-auto mb-12 max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900">
              <Shield className="mr-2 h-4 w-4" aria-hidden="true" />
              Guard-gated · Golf estates · Anthem Henderson
            </p>
            <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Anthem Country Club Homes
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              24/7 guard-gated luxury golf living inside Anthem. Private
              showings, membership-aware budgets, and street-level comps — not
              generic Las Vegas luxury lists.
            </p>
          </section>

          <section className="relative mx-auto mb-12 max-w-5xl overflow-hidden rounded-2xl border border-slate-200">
            <div className="relative aspect-[21/9]">
              <Image
                src="/images/neighborhoods/anthem-country-club-h2.jpg"
                alt="Anthem Country Club golf course and estate homes in Henderson Nevada"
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
                ACC-specific representation
              </h2>
              <ul className="space-y-3 text-slate-700">
                {[
                  "Gate access and showing logistics handled for buyers and sellers",
                  "Dues and membership options mapped into offer strategy",
                  "Custom and semi-custom inventory with renovation diligence",
                  "Discretion for off-market and high-equity sellers",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-900 p-6 text-white">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold">
                <Star className="h-5 w-5 text-amber-400" aria-hidden="true" />
                Tour Anthem Country Club
              </h2>
              <p className="mb-4 text-slate-300">
                Call for a private ACC shortlist — golf-adjacent and quiet-cul
                options with live comps.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${GBP_PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-3 font-semibold text-slate-900 hover:bg-amber-400"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {GBP_PHONE_DISPLAY}
                </a>
                <Link
                  href="/luxury-homes"
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 px-4 py-3 font-semibold text-white hover:bg-white/10"
                >
                  Luxury Anthem services
                </Link>
              </div>
              <p className="mt-4 flex items-start gap-2 text-sm text-slate-400">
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
              Anthem Country Club FAQs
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
              Compare{" "}
              <Link
                href="/neighborhoods/anthem-highlands"
                className="font-semibold text-blue-600 hover:underline"
              >
                Anthem Highlands
              </Link>
              ,{" "}
              <Link
                href="/luxury-homes"
                className="font-semibold text-blue-600 hover:underline"
              >
                luxury Anthem homes
              </Link>
              , and{" "}
              <Link
                href="/listings"
                className="font-semibold text-blue-600 hover:underline"
              >
                live MLS listings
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
