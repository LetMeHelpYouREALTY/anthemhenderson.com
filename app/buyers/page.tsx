import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  Search,
  FileText,
  Home,
  Key,
  CheckCircle,
  DollarSign,
  Shield,
  MapPin,
  TrendingUp,
  Users,
  Award,
  Clock,
  ArrowRight,
} from "lucide-react";
import { gbpRealEstateAgentNode } from "@/lib/gbp-nap";

export const metadata = createPageMetadata("/buyers");

const buyerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Anthem Henderson Home Buying Services",
  provider: gbpRealEstateAgentNode(),
  areaServed:
    "Anthem Henderson, Sun City Anthem, Solera at Anthem, Anthem Country Club, Anthem Highlands",
  serviceType: "Buyer Representation",
};

const buyingSteps = [
  {
    icon: DollarSign,
    title: "Get Pre-Approved for Financing",
    description:
      "Know your budget before you start looking. Dr. Jan connects you with trusted local lenders who offer competitive rates and programs for every situation—FHA, VA, conventional, and down payment assistance programs.",
  },
  {
    icon: Search,
    title: "Define Your Priorities & Search",
    description:
      "Dr. Jan maps you to the right Anthem village first, then opens MLS + private inventory with alerts filtered by floor plan, elevation, and HOA tier — so you never miss the Anthem listing that fits.",
  },
  {
    icon: FileText,
    title: "Tour Properties & Make an Offer",
    description:
      "Dr. Jan's market expertise ensures your offer is competitive yet protects your interests. She negotiates on your behalf to get the best price and terms possible, with contingencies that protect you.",
  },
  {
    icon: Home,
    title: "Due Diligence & Inspections",
    description:
      "Coordinate home inspections, review disclosures, and ensure you understand exactly what you're buying. Dr. Jan helps negotiate repairs or credits if issues arise during the inspection period.",
  },
  {
    icon: Key,
    title: "Close & Get Your Keys",
    description:
      "Dr. Jan coordinates lenders, title, and escrow through closing — typically 30–45 days — then you get the keys to your Anthem Henderson home.",
  },
];

const neighborhoods = [
  {
    name: "Sun City Anthem",
    href: "/55-plus-communities/sun-city-anthem",
    price: "Call comps",
    description: "Del Webb 55+ resort scale — 7,000+ homes",
  },
  {
    name: "Solera at Anthem",
    href: "/55-plus-communities/solera-anthem",
    price: "Call comps",
    description: "Smaller guard-gated 55+ alternative",
  },
  {
    name: "Anthem Country Club",
    href: "/neighborhoods/anthem-country-club",
    price: "Luxury",
    description: "24/7 guard-gated golf estates",
  },
  {
    name: "Anthem Highlands",
    href: "/neighborhoods/anthem-highlands",
    price: "Call comps",
    description: "Foothill single-family with ridge views",
  },
  {
    name: "Anthem Coventry",
    href: "/neighborhoods/anthem-coventry",
    price: "Call comps",
    description: "Foothill neighborhood streets with mature landscaping",
  },
  {
    name: "Terra Bella",
    href: "/55-plus-communities/terra-bella",
    price: "Call comps",
    description: "55+ elevator-served Anthem condominiums",
  },
];

export default function BuyersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buyerSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Dr. Jan Duffy, REALTOR®
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Buy Inside Anthem Henderson With Village-Level Expertise
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Dr. Jan Duffy represents Anthem buyers with village matching, live
              floor-plan comps, and private showings — buyer representation that
              costs you nothing while the seller pays commission.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Anthem
                Village Matching
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />{" "}
                Floor-Plan Comps
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Gate
                Access Tours
              </span>
            </div>
          </div>

          {/* Value Prop */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Why Anthem Buyers Need Their Own Agent
                </h2>
                <p className="text-slate-300 mb-6">
                  Buyer representation costs you nothing — the seller pays
                  commission — while Dr. Jan protects your interests inside
                  Anthem&apos;s HOA tiers, gate logistics, and floor-plan
                  premiums. That edge decides Anthem deals.
                </p>
                <ul className="space-y-2">
                  {[
                    "Full MLS access + off-market opportunities",
                    "Expert negotiation on your behalf",
                    "Contract and disclosure review",
                    "Inspection coordination and repair negotiation",
                    "Lender and service provider referrals",
                    "Anthem village expertise — floor-plan and lot-position comps",
                  ].map((item) => (
                    <li key={item} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-800 rounded-lg p-8 text-center">
                <Shield className="h-16 w-16 text-blue-400 mx-auto mb-4" />
                <p className="text-2xl font-bold mb-2">
                  Your Agent, Your Advocate
                </p>
                <p className="text-slate-400 mb-4">
                  Dr. Jan Duffy works exclusively for your interests throughout
                  the entire transaction—from the first showing to the closing
                  table and beyond.
                </p>
                <div className="text-sm text-slate-500">
                  Anthem Henderson focus | $127M+ in Dr. Duffy Group career
                  sales
                </div>
              </div>
            </div>
          </section>

          {/* Buying Process */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Home Buying Process Inside Anthem Henderson
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Anthem deals turn on village fit, HOA tier, and floor-plan comps —
              not valley averages. Here is what to expect when you buy with Dr.
              Jan Duffy inside Sun City Anthem, Solera, Country Club, Highlands,
              Coventry, or Terra Bella.
            </p>
            <div className="space-y-6">
              {buyingSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex gap-6 items-start bg-white border border-slate-200 rounded-lg p-6"
                  >
                    <div className="flex-shrink-0">
                      <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center justify-center">
                        <Icon className="h-8 w-8 text-blue-600" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                          Step {index + 1}
                        </span>
                        <h3 className="text-xl font-bold text-slate-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-slate-600">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Neighborhood Guide */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Anthem Villages for Home Buyers
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Start inside Anthem Henderson villages, then compare nearby
              markets by square footage, amenities, commute times, and live
              comps. Dr. Jan maps village fit before the first tour.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.name}
                  href={neighborhood.href}
                  className="bg-white rounded-lg p-4 border border-slate-200 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-slate-900">
                      {neighborhood.name}
                    </h3>
                    <span className="text-blue-600 font-semibold">
                      {neighborhood.price}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm">
                    {neighborhood.description}
                  </p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/neighborhoods"
                className="text-blue-600 font-semibold hover:text-blue-700 inline-flex items-center"
              >
                Explore All Neighborhoods{" "}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Buyer Types */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Specialized Guidance for Every Buyer
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Different buyers have different needs. A first-time buyer needs
              education and hand-holding through the process. A California
              relocator needs tax guidance and neighborhood matching. A luxury
              buyer needs discretion and access. Dr. Jan Duffy tailors her
              approach to match your specific situation and goals.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <Link
                href="/buyers/california-relocator"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">🌴</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  California Relocators
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  0% state income tax and strong CA equity stretch. See what
                  your budget buys inside Anthem villages — with remote tours
                  and village matching before you fly in.
                </p>
                <span className="text-blue-600 font-semibold text-sm">
                  Learn More →
                </span>
              </Link>
              <Link
                href="/buyers/first-time-buyers"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">🔑</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  First-Time Buyers
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Down payment assistance programs, FHA/VA loans, and builder
                  incentives explained. Step-by-step guidance through your first
                  home purchase.
                </p>
                <span className="text-blue-600 font-semibold text-sm">
                  Learn More →
                </span>
              </Link>
              <Link
                href="/buyers/luxury-homes-las-vegas"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">💎</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Luxury Home Buyers
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Anthem Country Club estates and foothill luxury — guard-gated
                  access, membership path clarity, and discrete private
                  showings.
                </p>
                <span className="text-blue-600 font-semibold text-sm">
                  Learn More →
                </span>
              </Link>
            </div>
          </section>

          {/* Why Dr. Jan Duffy */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Why Buy with Dr. Jan Duffy
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Anthem is not one neighborhood — it is six villages with different
              dues, elevations, and buyer pools. Dr. Jan maps village fit first,
              then floor-plan comps, then the offer.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Village Matching
                </h3>{" "}
                <p className="text-slate-600 text-sm">
                  {" "}
                  SCA, Solera, Country Club, Highlands, Coventry, Terra Bella{" "}
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">55+ Dual-Path</h3>{" "}
                <p className="text-slate-600 text-sm">
                  {" "}
                  Side-by-side Sun City Anthem vs Solera tours{" "}
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Floor-Plan Comps
                </h3>
                <p className="text-slate-600 text-sm">
                  Live comps by elevation, golf adjacency, and cul-de-sac
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Gate Access Tours
                </h3>
                <p className="text-slate-600 text-sm">
                  Private showings coordinated for ACC and Solera gates
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "My job isn't just to show you houses—it's to make sure you
                don't overpay, that you understand what you're buying, and that
                you're protected through every step of the transaction. That's
                what real representation means. I treat every client like family
                and won't stop until we find the right home for your needs."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR® | Licensed Since 2008
              </cite>
            </div>
          </section>

          {/* Market Stats */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Anthem Buyer Focus | Live Comps Beat Valley Averages
            </h2>
            <p className="text-blue-100 text-center max-w-3xl mx-auto mb-8">
              Anthem pricing swings by village, elevation, golf adjacency, and
              floor plan. Call for current comps — not a valley-wide median.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">6</div>
                <div className="text-blue-200 text-sm">Anthem Villages</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">7,000+</div>
                <div className="text-blue-200 text-sm">
                  Sun City Anthem Homes
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">Live</div>
                <div className="text-blue-200 text-sm">Floor-Plan Comps</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">Private</div>
                <div className="text-blue-200 text-sm">Gate Access Tours</div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Frequently Asked Questions About Buying in Anthem
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Common Anthem buyer questions. Call Dr. Jan Duffy at (702)
              500-0453 for a free village-matching consult.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "How much do I need for a down payment on an Anthem home?",
                  a: "Down payments vary by loan type: FHA 3.5%, conventional typically 3–20%, VA 0% when eligible. Dr. Jan connects you with lenders who understand Anthem HOA dues and 55+ community underwriting.",
                },
                {
                  q: "Should I get pre-approved before touring Anthem?",
                  a: "Yes. Pre-approval clarifies budget before village tours and strengthens offers inside Anthem Country Club and competitive Sun City Anthem floor plans.",
                },
                {
                  q: "Does Dr. Jan help with new construction near Anthem?",
                  a: "Yes. She represents buyers on new construction so the builder’s agent is not your only advocate — contract review, upgrades, and timing through close.",
                },
                {
                  q: "What if I'm relocating into Anthem from another state?",
                  a: "Dr. Jan coordinates remote village matching, video walkthroughs, and private showings so you compare Sun City Anthem, Solera, and Country Club before you fly in.",
                },
                {
                  q: "How competitive is Anthem inventory right now?",
                  a: "It varies by village and floor plan. Well-priced Sun City Anthem and Solera listings can move quickly; Country Club estates often need dues-aware offer strategy. Get live comps before you write.",
                },
                {
                  q: "Which Anthem villages should buyers compare first?",
                  a: "Start with Sun City Anthem and Solera for 55+ paths, Anthem Country Club for guard-gated golf estates, and Highlands and Coventry for foothill single-family. Dr. Jan maps square footage, dues, commute times, and live comps before you tour.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Tour Anthem Henderson?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Questions about buying in Anthem? Call or text Dr. Jan Duffy for a
              free village-matching consult — the seller pays commission, so
              buyer representation costs you nothing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025000453"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-0453
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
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
