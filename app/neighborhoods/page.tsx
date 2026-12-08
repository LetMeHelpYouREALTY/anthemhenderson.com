import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Home, Users } from "lucide-react";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import { createPageMetadata } from "@/lib/page-seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata("/neighborhoods");

/** Anthem Henderson villages — exclusive focus for this site */
const anthemVillages = [
  {
    name: "Sun City Anthem",
    href: "/55-plus-communities/sun-city-anthem",
    medianPrice: "Live comps",
    description:
      "Del Webb 55+ resort community — 7,000+ homes, Anthem Center amenities, and the floor plans buyers compare first.",
    highlights: [
      "55+ Del Webb",
      "Anthem Center",
      "Golf adjacency",
      "HOA clarity",
    ],
    image: "/images/neighborhoods/anthem-55plus-h3.jpg",
    imageAlt: "Sun City Anthem recreation center and pool terrace in Henderson",
  },
  {
    name: "Solera at Anthem",
    href: "/55-plus-communities/solera-anthem",
    medianPrice: "Live comps",
    description:
      "Smaller guard-gated 55+ enclave inside Anthem — quieter scale than Sun City with its own amenity loop.",
    highlights: [
      "Guard-gated 55+",
      "Compact footprint",
      "Lower dues path",
      "Foothill setting",
    ],
    image: "/images/neighborhoods/anthem-55plus-h3.jpg",
    imageAlt: "Solera at Anthem style 55+ homes in Henderson foothills",
  },
  {
    name: "Anthem Country Club",
    href: "/neighborhoods/anthem-country-club",
    medianPrice: "Estate comps",
    description:
      "Guard-gated golf estates — membership options, cul-de-sac premiums, and offer strategy that matches ACC dues reality.",
    highlights: [
      "Guard-gated",
      "Golf estates",
      "Custom & semi-custom",
      "Private showings",
    ],
    image: "/images/neighborhoods/anthem-country-club-h2.jpg",
    imageAlt: "Anthem Country Club fairway and luxury homes at golden hour",
  },
  {
    name: "Anthem Highlands",
    href: "/neighborhoods/anthem-highlands",
    medianPrice: "Live comps",
    description:
      "Foothill single-family homes with McCullough views — lot position and elevation swing pricing more than valley averages.",
    highlights: [
      "Foothill lots",
      "View premiums",
      "Village matching",
      "Floor-plan comps",
    ],
    image: "/images/neighborhoods/anthem-highlands-h3.jpg",
    imageAlt: "Anthem Highlands foothill homes overlooking Henderson",
  },
  {
    name: "Anthem Coventry",
    href: "/neighborhoods/anthem-coventry",
    medianPrice: "Live comps",
    description:
      "Established Anthem move-up streets — foothill and valley views with comps by lot position inside the master plan.",
    highlights: [
      "Move-up streets",
      "Foothill views",
      "Cul-de-sac inventory",
      "Anthem HOA map",
    ],
    image: "/images/neighborhoods/anthem-listings-h2.jpg",
    imageAlt: "Anthem Coventry residential street with mountain backdrop",
  },
  {
    name: "Terra Bella",
    href: "/55-plus-communities/terra-bella",
    medianPrice: "Live comps",
    description:
      "55+ elevator-served condominiums inside Anthem — lock-and-leave living compared with Sun City Anthem and Solera before you tour.",
    highlights: [
      "55+ condominiums",
      "Elevator access",
      "Lock-and-leave",
      "Anthem Council member",
    ],
    image: "/images/neighborhoods/anthem-55plus-h3.jpg",
    imageAlt:
      "Terra Bella at Anthem 55+ condominium living in Henderson Nevada",
  },
];

/** Closest compare set only — distant valley pages stay live but off primary crawl hubs. */
const valleyContextLinks = [
  { href: "/neighborhoods/henderson", label: "Henderson real estate" },
  { href: "/neighborhoods/summerlin", label: "Summerlin homes" },
  { href: "/neighborhoods/green-valley", label: "Green Valley homes" },
  { href: "/neighborhoods/the-ridges", label: "The Ridges luxury homes" },
  {
    href: "/neighborhoods/southern-highlands",
    label: "Southern Highlands homes",
  },
  { href: "/neighborhoods/inspirada", label: "Inspirada homes" },
  { href: "/listings", label: "Live MLS listings" },
  { href: "/55-plus-communities", label: "55+ communities hub" },
];

const valleyContextItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteConfig.url}#/valley-context-around-anthem`,
  name: "Greater Las Vegas context around Anthem",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  itemListElement: valleyContextLinks.map((link, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: link.label,
    url: `${siteConfig.url}${link.href}`,
  })),
};

export default function NeighborhoodsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(valleyContextItemListSchema),
        }}
      />
      <Navbar />
      <main className="pb-16">
        {/* H1 hero with Anthem photo */}
        <section className="relative w-full overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/hero/anthem-henderson-hero-h1.jpg"
              alt="Anthem Henderson foothill neighborhoods with McCullough Range views"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30"
            />
          </div>
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <p className="mb-3 text-sm font-semibold text-primary">
              Anthem Henderson villages
            </p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              Anthem Henderson Neighborhoods
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Six Anthem communities, plus Madeira Canyon next door. Dr. Jan
              Duffy matches you to the right street — Sun City, Solera, Country
              Club, Highlands, Coventry, or Terra Bella inside Anthem, or
              Madeira Canyon just outside — before the first tour.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 pt-12">
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 text-center">
              Anthem villages Dr. Jan works every week
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-10">
              This site is exclusive to Anthem Henderson. Compare villages by
              lifestyle, dues structure, and lot position — not generic Las
              Vegas metro averages.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {anthemVillages.map((village) => (
                <Link
                  key={village.name}
                  href={village.href}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-lg transition-all"
                >
                  <div className="relative h-44 w-full">
                    <Image
                      src={village.image}
                      alt={village.imageAlt}
                      fill
                      sizes="(max-width:768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {village.name}
                      </h3>
                      <span className="text-sm font-semibold text-slate-700">
                        {village.medianPrice}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm mb-4">
                      {village.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {village.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="valley-context-heading"
            className="mb-16 max-w-5xl mx-auto"
          >
            <h2
              id="valley-context-heading"
              className="text-2xl font-bold text-slate-900 mb-3 text-center"
            >
              Greater Las Vegas context around Anthem
            </h2>
            <p className="text-center text-slate-600 mb-8 max-w-2xl mx-auto">
              Compare Anthem Henderson villages with nearby markets buyers also
              tour — each link opens a dedicated neighborhood guide.
            </p>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {valleyContextLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-blue-700 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                &ldquo;Anthem is not one neighborhood — it is six villages with
                different dues, elevations, and buyer pools. I start with
                village fit, then floor-plan comps, then the offer. That is how
                Anthem deals stick.&rdquo;
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR® · Anthem Henderson
              </cite>
            </div>
          </section>

          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Anthem-only realtor services
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Village matching tours</h3>
                <p className="text-slate-400 text-sm">
                  Side-by-side Sun City Anthem vs Solera, Highlands vs Coventry
                  — before you waste a weekend on the wrong street.
                </p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">HOA & dues decode</h3>
                <p className="text-slate-400 text-sm">
                  Anthem master association plus village HOAs, Country Club
                  membership paths, and what actually transfers at close.
                </p>
              </div>
              <div className="text-center">
                <Home className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Floor-plan & lot comps</h3>
                <p className="text-slate-400 text-sm">
                  Pricing by elevation, golf adjacency, cul-de-sac vs
                  thoroughfare — the way Anthem buyers actually bid.
                </p>
              </div>
            </div>
          </section>

          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to pick your Anthem village?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Call Dr. Jan Duffy for Anthem-only village matching and live
              floor-plan comps.
            </p>
            <a
              href="tel:+17025000453"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-0453
            </a>
          </section>
        </div>

        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 2026
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
