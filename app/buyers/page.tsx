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
import { siteConfig } from "@/lib/site-config";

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
    href: "/luxury-homes",
    price: "Luxury",
    description: "24/7 guard-gated golf estates",
  },
  {
    name: "Anthem Highlands",
    href: "/neighborhoods/henderson",
    price: "Call comps",
    description: "Foothill single-family with ridge views",
  },
  {
    name: "Anthem Coventry",
    href: "/neighborhoods/henderson",
    price: "Call comps",
    description: "Established foothill neighborhood streets",
  },
  {
    name: "Madeira Canyon",
    href: "/neighborhoods/henderson",
    price: "Call comps",
    description: "Trail-adjacent gated Anthem options",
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
            <p className="mt-0 mb-4 text-sm font-semibold text-slate-500">
              {siteConfig.fullName}
            </p>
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
                    "Local market expertise, licensed since 2008 · 35 years in Las Vegas",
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
                  Licensed since 2008 · 35 years in Las Vegas | $127M+ in Dr.
                  Duffy Group career sales
                </div>
              </div>
            </div>
          </section>

          {/* Buying Process */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Home Buying Process in Las Vegas
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Buying a home is one of the most significant financial decisions
              you'll make. Understanding the process helps reduce stress and
              ensures you're prepared at each step. Here's what to expect when
              purchasing a home in Las Vegas with Dr. Jan Duffy.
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
              Las Vegas Neighborhoods for Home Buyers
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
                  0% state income tax, 40-60% lower home prices. See what your
                  CA equity buys in Las Vegas. Dr. Jan specializes in helping
                  California families transition to Nevada.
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
                  $1M+ properties with discrete service. The Ridges, MacDonald
                  Highlands, Southern Highlands, and Las Vegas Strip views.
                  Off-market opportunities available.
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
              Not all real estate agents are created equal. When you choose Dr.
              Jan Duffy, a Las Vegas REALTOR® licensed since 2008 · 35 years in
              Las Vegas, you're choosing trust, ethical standards, and
              experience.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Trusted Advisor
                </h3>{" "}
                <p className="text-slate-600 text-sm">
                  {" "}
                  Licensed since 2008 · 35 years in Las Vegas{" "}
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Referral Network
                </h3>{" "}
                <p className="text-slate-600 text-sm">
                  {" "}
                  Trusted agents nationwide for seamless relocations and
                  referrals{" "}
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Local Expertise
                </h3>
                <p className="text-slate-600 text-sm">
                  Dr. Jan has been licensed since 2008 · 35 years in Las Vegas
                  with $127M+ in transactions
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Expert Negotiation
                </h3>
                <p className="text-slate-600 text-sm">
                  500+ successful transactions mean proven negotiation skills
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
              Las Vegas Buyer Market Statistics | January 2026
            </h2>
            <p className="text-blue-100 text-center max-w-3xl mx-auto mb-8">
              Understanding the current market helps you make informed decisions
              about timing, pricing, and negotiation strategies. Here's a
              snapshot of what buyers are facing in the Las Vegas market right
              now.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">$450K</div>
                <div className="text-blue-200 text-sm">Median Home Price</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">4,850</div>
                <div className="text-blue-200 text-sm">Active Listings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">28 Days</div>
                <div className="text-blue-200 text-sm">Avg. Days on Market</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">+4.2%</div>
                <div className="text-blue-200 text-sm">Year-Over-Year</div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Frequently Asked Questions About Buying in Las Vegas
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Get answers to the most common questions from Las Vegas home
              buyers. If you don't see your question here, call Dr. Jan Duffy at
              (702) 500-0453 for a free consultation.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "How much do I need for a down payment in Las Vegas?",
                  a: "Down payments vary by loan type: FHA requires 3.5%, conventional loans typically 3-20%, VA loans 0% for eligible veterans, and USDA loans 0% for rural areas. Nevada also offers down payment assistance programs for first-time buyers. Dr. Jan can connect you with lenders who specialize in low down payment programs.",
                },
                {
                  q: "Should I get pre-approved before looking at homes?",
                  a: "Yes! Pre-approval shows sellers you're serious and gives you a clear budget. In competitive situations, pre-approved buyers have a significant advantage. The process typically takes 1-3 days with proper documentation.",
                },
                {
                  q: "Does Dr. Jan help with new construction purchases?",
                  a: "Yes! Dr. Jan provides free representation for new construction purchases from builders like Toll Brothers, Lennar, and Century Communities. The builder pays her commission, but she works for you—reviewing contracts, negotiating upgrades, and protecting your interests during the build process.",
                },
                {
                  q: "What if I'm relocating from another state?",
                  a: "Relocations are seamless. Dr. Jan can coordinate with agents in your current city while helping you find the perfect Las Vegas home remotely through virtual tours and video calls.",
                },
                {
                  q: "How competitive is the Las Vegas housing market?",
                  a: "The Las Vegas market is moderately competitive with 2.1 months of inventory—a slight seller's market. Well-priced homes in desirable areas like Summerlin and Henderson often receive multiple offers within the first week. Having a pre-approval and experienced agent gives you a significant advantage.",
                },
                {
                  q: "Which Anthem villages should buyers compare first?",
                  a: "Start with Sun City Anthem and Solera for 55+ paths, Anthem Country Club for guard-gated golf estates, and Highlands / Coventry / Madeira Canyon for foothill single-family. Dr. Jan maps square footage, dues, commute times, and live comps before you tour.",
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
              Questions about buying in Las Vegas? Call or text Dr. Jan Duffy
              for a free buyer consultation. Get expert guidance—the seller pays
              the commission, so representation is free for you.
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
