import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  DollarSign,
  Building,
  Plane,
  Calculator,
  Star,
  Users,
  Phone,
  CheckCircle,
  Award,
  Shield,
  ArrowRight,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";

export const metadata = createPageMetadata("/services");

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  provider: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy - Berkshire Hathaway HomeServices Nevada Properties",
    telephone: "+17025000453",
  },
  areaServed: "Anthem Henderson, Henderson, NV",
  serviceType: "Anthem Henderson Real Estate Services",
};

const coreServices = [
  {
    icon: MapPin,
    title: "Anthem Village Matching",
    slug: "buyers",
    description:
      "Map lifestyle to the right Anthem village first — Sun City Anthem, Solera, Country Club, Highlands, Coventry, or Madeira Canyon — before you tour a single address.",
    highlights: [
      "Six-village map",
      "Lifestyle fit",
      "Tour sequencing",
      "Buyer advocacy",
    ],
    stats: { label: "Anthem Focus", value: "Exclusive" },
  },
  {
    icon: TrendingUp,
    title: "Anthem Seller Pricing",
    slug: "sellers",
    description:
      "List with floor-plan and lot-position comps — elevation, golf adjacency, and cul-de-sac premiums the way Anthem buyers actually bid.",
    highlights: [
      "Floor-plan comps",
      "Lot-position pricing",
      "Anthem buyer pool",
      "BHHS marketing",
    ],
    stats: { label: "Pricing Method", value: "Anthem comps" },
  },
  {
    icon: Star,
    title: "Anthem Country Club Luxury",
    slug: "luxury-homes",
    description:
      "Guard-gated ACC estates — private showings, membership path clarity, and offer strategy that respects dues and golf adjacency.",
    highlights: [
      "Guard-gated access",
      "Membership decode",
      "Estate offers",
      "Discretion",
    ],
    stats: { label: "Focus", value: "ACC + estates" },
  },
  {
    icon: Users,
    title: "55+ Dual-Path (SCA vs Solera)",
    slug: "55-plus-communities",
    description:
      "Side-by-side Del Webb tours of resort-scale Sun City Anthem and smaller guard-gated Solera — amenities, dues, and which floor plans move.",
    highlights: [
      "Sun City Anthem",
      "Solera at Anthem",
      "Amenity compare",
      "HOA clarity",
    ],
    stats: { label: "55+ Paths", value: "2 Anthem" },
  },
];

const specializedServices = [
  {
    icon: Calculator,
    title: "Anthem Home Valuation",
    slug: "home-valuation",
    description:
      "Live Anthem comps by village, floor plan, and lot position — not Las Vegas Valley medians.",
    highlights: [
      "Village-level comps",
      "Floor-plan premiums",
      "Lot position",
      "Seller CMA",
    ],
  },
  {
    icon: Plane,
    title: "Relocate Into Anthem",
    slug: "relocation",
    description:
      "Out-of-state buyers landing in Anthem Henderson — remote tours, village matching, and Nevada closing coordination.",
    highlights: [
      "Remote Anthem tours",
      "Village matching",
      "Tax context (NV)",
      "Closing support",
    ],
  },
  {
    icon: Building,
    title: "Anthem New Construction & Resale",
    slug: "new-construction",
    description:
      "Resale and remaining new inventory inside Anthem — contract review, upgrade negotiation, and village HOA readiness.",
    highlights: [
      "Anthem resale focus",
      "Contract review",
      "Upgrade guidance",
      "HOA readiness",
    ],
  },
  {
    icon: DollarSign,
    title: "Anthem Investment Reads",
    slug: "investment-properties",
    description:
      "Hold vs sell analysis for Anthem floor plans — HOA impact, rental rules by village, and comps that matter locally.",
    highlights: [
      "Village rental rules",
      "HOA impact",
      "Hold vs sell",
      "Local comps",
    ],
  },
];

const buyerTypes = [
  {
    title: "California → Anthem Relocators",
    href: "/buyers/california-relocator",
    description:
      "Land in Anthem Henderson with village matching, remote tours, and Nevada closing support.",
  },
  {
    title: "Anthem First Purchase",
    href: "/buyers/first-time-buyers",
    description:
      "First Anthem buy — financing paths, HOA education, and village fit before you write an offer.",
  },
  {
    title: "Anthem Country Club Buyers",
    href: "/buyers/luxury-homes-las-vegas",
    description:
      "Guard-gated ACC estates with private showings and membership-path clarity.",
  },
];

const sellerTypes = [
  {
    title: "Anthem Move-Up Sellers",
    href: "/sellers/move-up",
    description:
      "Sell one Anthem village and buy another — coordinated timing and floor-plan comps.",
  },
  {
    title: "Anthem 55+ Downsizers",
    href: "/sellers/downsizing",
    description:
      "Exit a larger Anthem home into Sun City Anthem or Solera with clear dues math.",
  },
  {
    title: "Divorce & Probate in Anthem",
    href: "/sellers/divorce-probate",
    description:
      "Sensitive Anthem sales with discretion, fair pricing, and legal coordination.",
  },
  {
    title: "Out-of-State Anthem Sellers",
    href: "/sellers/relocation",
    description:
      "List and close an Anthem home remotely with local showings and BHHS marketing.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <Navbar />
      <main className="pb-16">
        <section className="relative w-full overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/services/anthem-realtor-services-h3.jpg"
              alt="Anthem Henderson realtor consultation with community map and floor plans"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/35"
            />
          </div>
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 text-center">
            <p className="mb-3 text-sm font-semibold text-primary">
              Anthem Henderson exclusive
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Anthem Henderson Realtor Services
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Village matching, floor-plan comps, 55+ dual-path tours, and
              Country Club offer strategy — services built for Anthem, not
              generic valley brokerage.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-white/90">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                <span>Licensed Since 2008</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                <span>Anthem village specialist</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                <span>(702) 500-0453</span>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 pt-12">
          {/* Core Services Section */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Core Anthem realtor services
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Built for Anthem Henderson only — village matching, comps by floor
              plan and lot position, 55+ dual-path tours, and Country Club offer
              strategy.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {coreServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-300 transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 rounded-lg p-3 group-hover:bg-blue-600 transition-colors flex-shrink-0">
                        <Icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {service.title}
                          </h3>
                          <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                            {service.stats.value} {service.stats.label}
                          </span>
                        </div>
                        <p className="text-slate-600 mb-4 text-sm">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Specialized Services Section */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Specialized Real Estate Services
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Beyond traditional buying and selling, Dr. Jan Duffy offers
              specialized services for unique situations. Whether you're an
              investor building a rental portfolio, a California family
              relocating for tax savings, or a retiree seeking the perfect 55+
              community, these focused services ensure you receive expert
              guidance tailored to your specific needs.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {specializedServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-300 transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-slate-100 rounded-lg p-3 group-hover:bg-blue-600 transition-colors flex-shrink-0">
                        <Icon className="h-5 w-5 text-slate-600 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-slate-600 text-sm mb-3">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="bg-slate-50 text-slate-600 text-xs px-2 py-1 rounded"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Buyer Types */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Services for Every Type of Buyer
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Different buyers have different needs. A first-time buyer needs
              education and hand-holding through the process. A California
              relocator needs tax guidance and neighborhood matching. A luxury
              buyer needs discretion and access. Dr. Jan Duffy tailors her
              approach to match your specific situation and goals.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {buyerTypes.map((type) => (
                <Link
                  key={type.href}
                  href={type.href}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-300 transition-all group"
                >
                  <h3 className="font-bold text-slate-900 mb-2 group-hover:text-blue-600">
                    {type.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">
                    {type.description}
                  </p>
                  <span className="text-blue-600 text-sm font-semibold flex items-center">
                    Learn More <ArrowRight className="h-4 w-4 ml-1" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Seller Types */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Services for Every Type of Seller
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Selling a home involves more than just listing it on the MLS. Your
              situation—whether you're upgrading, downsizing, dealing with a
              life change, or relocating—determines the best strategy. Dr. Jan
              provides customized selling solutions that address your specific
              timeline, financial goals, and circumstances.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {sellerTypes.map((type) => (
                <Link
                  key={type.href}
                  href={type.href}
                  className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-lg hover:border-blue-300 transition-all group"
                >
                  <h3 className="font-bold text-slate-900 mb-2 group-hover:text-blue-600 text-sm">
                    {type.title}
                  </h3>
                  <p className="text-slate-600 text-xs mb-2">
                    {type.description}
                  </p>
                  <span className="text-blue-600 text-xs font-semibold">
                    Learn More →
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Value Proposition */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">
              The Dr. Jan Duffy Difference
            </h2>
            <p className="text-lg text-slate-300 text-center max-w-3xl mx-auto mb-8">
              When you work with Dr. Jan Duffy, you get trust, ethical
              standards, and a commitment to putting your interests first.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center mb-8">
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">
                  Since 2008
                </div>
                <div className="text-slate-300 text-sm">Licensed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">
                  $127M+
                </div>
                <div className="text-slate-300 text-sm">Team Career Sales</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">
                  5.0★
                </div>
                <div className="text-slate-300 text-sm">
                  Realtor.com (50 reviews)
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Shield className="h-10 w-10 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Proven Experience</h3>{" "}
                <p className="text-slate-400 text-sm">
                  {" "}
                  Licensed since 2008 · 35 years in Las Vegas, with 500+
                  transactions closed{" "}
                </p>
              </div>
              <div className="text-center">
                <Award className="h-10 w-10 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Ethical Standards</h3>
                <p className="text-slate-400 text-sm">
                  Rigorous ethical guidelines ensure your interests always come
                  first
                </p>
              </div>
              <div className="text-center">
                <Users className="h-10 w-10 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Referral Network</h3>{" "}
                <p className="text-slate-400 text-sm">
                  {" "}
                  Access to listings and referrals through a nationwide agent
                  network{" "}
                </p>
              </div>
            </div>
          </section>

          {/* Service Process */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              How Our Real Estate Services Work
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Whether you're buying or selling, the process begins with a free
              consultation to understand your goals, timeline, and unique
              circumstances. From there, Dr. Jan creates a customized strategy
              designed to achieve the best possible outcome.
            </p>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Free Consultation
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Discuss your goals, timeline, and situation. No pressure, no
                    obligation—just honest conversation about how Dr. Jan can
                    help you achieve your real estate goals.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Customized Strategy
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Based on your consultation, receive a tailored plan that
                    addresses your specific needs—whether that's finding the
                    right neighborhood, pricing your home, or both.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Expert Execution
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Dr. Jan handles every detail—marketing, negotiations,
                    paperwork, coordination— while keeping you informed and in
                    control throughout the process.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Successful Closing & Beyond
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Close your transaction with confidence. Dr. Jan remains
                    available for questions, referrals, and future real estate
                    needs long after the closing table.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy for a free consultation about any of our
              real estate services. Whether you're buying, selling, investing,
              or relocating, you'll receive expert guidance from a REALTOR®
              licensed since 2008 · 35 years in Las Vegas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025000453"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-0453
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: January 2026
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
