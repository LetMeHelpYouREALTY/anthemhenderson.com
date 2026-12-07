import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  Camera,
  Globe,
  DollarSign,
  TrendingUp,
  CheckCircle,
  BarChart,
  Users,
  Home,
  Clock,
  Shield,
  ArrowRight,
  Award,
} from "lucide-react";
import { gbpRealEstateAgentNode } from "@/lib/gbp-nap";

export const metadata = createPageMetadata("/sellers");

const sellerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Anthem Henderson Home Selling Services",
  provider: gbpRealEstateAgentNode(),
  areaServed:
    "Anthem Henderson, Sun City Anthem, Solera at Anthem, Anthem Country Club, Anthem Highlands",
  serviceType: "Seller Representation",
};

const sellingBenefits = [
  {
    icon: Globe,
    title: "Anthem Buyer-Pool Marketing",
    description:
      "Position your listing for the buyers who already want Anthem — 55+, Country Club, and foothill searchers — with photography, syndication, and village-specific messaging.",
  },
  {
    icon: Users,
    title: "Village-Matched Buyers",
    description:
      "Reach relocators and local move-up buyers comparing Sun City Anthem, Solera, Country Club, Highlands, Coventry, and Madeira Canyon — not generic valley traffic.",
  },
  {
    icon: BarChart,
    title: "Floor-Plan & Lot Pricing",
    description:
      "Price with Anthem comps by elevation, golf adjacency, cul-de-sac premiums, and floor-plan demand so you attract offers without leaving money on the table.",
  },
  {
    icon: DollarSign,
    title: "Offer Strategy That Closes",
    description:
      "From offer review to closing, Dr. Jan protects net proceeds with Anthem-aware negotiation — HOA dues, gate logistics, and buyer qualification.",
  },
];

const sellingProcess = [
  {
    step: 1,
    title: "Free Anthem CMA",
    description:
      "Dr. Jan prices with Anthem comps by village, floor plan, elevation, and lot position — not a valley-wide median — so you know what buyers will actually pay before you list.",
  },
  {
    step: 2,
    title: "Preparation & Staging",
    description:
      "Get a village-specific prep checklist (55+ lifestyle, Country Club presentation, or foothill curb appeal). Staging guidance and contractor referrals when ROI supports it.",
  },
  {
    step: 3,
    title: "Anthem Buyer-Pool Marketing",
    description:
      "Professional photos, virtual tours, and drone for view lots — listed on MLS, syndicated widely, and messaged to buyers already shopping Sun City Anthem, Solera, and Country Club.",
  },
  {
    step: 4,
    title: "Gate Showings & Feedback",
    description:
      "Dr. Jan coordinates gate access, private showings, and open houses, then reports buyer feedback so you can adjust price or presentation without guessing.",
  },
  {
    step: 5,
    title: "Offer Review & Negotiation",
    description:
      "Every offer is scored on price, terms, contingencies, HOA timing, and buyer qualification. Dr. Jan negotiates to protect your Anthem net proceeds.",
  },
  {
    step: 6,
    title: "Contract to Close",
    description:
      "Inspections, appraisals, repairs, title, and escrow stay coordinated through closing — including Anthem HOA and gate logistics that trip up valley-generic agents.",
  },
];

const includedServices = [
  "Anthem village CMA & floor-plan pricing",
  "Professional photography & virtual tour",
  "Drone video for foothill and golf-view lots",
  "MLS listing syndicated to 100+ websites",
  "Marketing aimed at 55+, golf, and relocators",
  "Social media + targeted digital advertising",
  "Gate-access showing coordination",
  "Open house planning inside Anthem",
  "Showing feedback & weekly updates",
  "Offer negotiation that protects net",
  "HOA / disclosure coordination",
  "Transaction management through closing",
];

export default function SellersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sellerSchema) }}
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
              Sell Your Anthem Henderson Home With Village-Level Pricing
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              List with Dr. Jan Duffy for Anthem-specific comps by floor plan
              and lot position, marketing that speaks to 55+, golf, and foothill
              buyers, and negotiation that protects your net — licensed since
              2008.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Free
                Anthem CMA
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Village
                Buyer Targeting
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Expert
                Negotiation
              </span>
            </div>
          </div>

          {/* Market Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Anthem Seller Reality Check
            </h2>
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              Anthem pricing is village-specific. Overpricing a Sun City Anthem
              floor plan against the wrong Solera or Highlands comps costs days
              on market. Dr. Jan prices to the buyers already shopping this
              master plan — call for live numbers.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">6</div>
                <div className="text-slate-300 text-sm">Anthem Villages</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">Live</div>
                <div className="text-slate-300 text-sm">Floor-Plan Comps</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">55+</div>
                <div className="text-slate-300 text-sm">& Golf Buyer Pools</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">Gate</div>
                <div className="text-slate-300 text-sm">Showing Logistics</div>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Anthem Selling Advantage
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Valley-generic marketing misses the buyers already comparing Sun
              City Anthem, Solera, and Country Club. List with Dr. Jan Duffy for
              village comps, gate logistics, and messaging that matches how
              Anthem shoppers actually search — licensed since 2008.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {sellingBenefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
                  >
                    <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-600">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Selling Process */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Anthem Home Selling Process
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              From village CMA to gate showings to HOA close-out, Dr. Jan
              manages every Anthem detail so you stay informed without chasing
              logistics.
            </p>
            <div className="space-y-6">
              {sellingProcess.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-6 items-start bg-white rounded-lg p-6 border border-slate-200"
                >
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Seller Types */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Specialized Services for Every Seller
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Every seller's situation is unique. Whether you're upgrading,
              downsizing, dealing with a life change, or relocating for work,
              Dr. Jan provides customized strategies that address your specific
              needs and timeline.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link
                href="/sellers/move-up"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">🏡</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Move-Up Sellers
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Leverage your equity into your dream home. Coordinated buy &
                  sell strategies.
                </p>
                <span className="text-blue-600 font-semibold text-sm">
                  Learn More →
                </span>
              </Link>
              <Link
                href="/sellers/downsizing"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">🌴</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Downsizing
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Extract equity, simplify life. 55+ communities and
                  low-maintenance options.
                </p>
                <span className="text-blue-600 font-semibold text-sm">
                  Learn More →
                </span>
              </Link>
              <Link
                href="/sellers/divorce-probate"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">⚖️</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Divorce & Probate
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Sensitive situations handled with discretion and
                  professionalism.
                </p>
                <span className="text-blue-600 font-semibold text-sm">
                  Learn More →
                </span>
              </Link>
              <Link
                href="/sellers/relocation"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">✈️</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Relocation
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Moving for work? A nationwide referral network coordinates
                  both ends.
                </p>
                <span className="text-blue-600 font-semibold text-sm">
                  Learn More →
                </span>
              </Link>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Expert Selling Advice
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Pricing an Anthem home correctly from day one is the single
                most important factor in getting top dollar. Wrong village comps
                — Solera against Sun City Anthem, or Highlands against Country
                Club — burn days on market. I price by floor plan, elevation,
                and lot position so Anthem buyers compete instead of waiting for
                a cut."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR® | Licensed Since 2008
              </cite>
            </div>
          </section>

          {/* What's Included */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              What's Included When You List with Dr. Jan
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              When you list with Dr. Jan Duffy, you receive comprehensive
              marketing and support services designed to maximize your home's
              exposure and sale price.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {includedServices.map((item) => (
                <div
                  key={item}
                  className="flex items-center bg-white p-4 rounded-lg border border-slate-200"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Home Valuation CTA */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  What's Your Home Worth?
                </h2>
                <p className="text-blue-100 mb-6">
                  Get a free Anthem CMA from Dr. Jan Duffy — village,
                  floor-plan, and lot comps from live MLS, not a valley
                  algorithm. Know what buyers shopping your street will actually
                  pay.
                </p>
                <Link
                  href="/home-valuation"
                  className="inline-block bg-white text-blue-600 px-8 py-3 rounded-md font-bold hover:bg-blue-50 transition-colors"
                >
                  Get Free Anthem CMA
                </Link>
              </div>
              <div className="text-center">
                <TrendingUp className="h-24 w-24 text-blue-200 mx-auto mb-4" />
                <p className="text-2xl font-bold">Live Comps</p>
                <p className="text-blue-200">By Anthem Village & Floor Plan</p>
                <p className="text-blue-300 text-sm mt-2">
                  Call (702) 500-0453 for current numbers
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Frequently Asked Questions About Selling in Anthem
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Common Anthem seller questions. Call Dr. Jan Duffy at (702)
              500-0453 for a free village CMA.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "How long will it take to sell my Anthem home?",
                  a: "Days on market vary by village and floor plan. Well-priced Sun City Anthem and Solera homes can move quickly; Country Club estates often need dues-aware pricing. The key is correct Anthem comps from day one — wrong comps cost weeks.",
                },
                {
                  q: "What do I need to do to prepare my Anthem home for sale?",
                  a: "Dr. Jan builds a village-specific prep list. Decluttering, minor repairs, fresh paint, and staging usually yield the highest ROI — plus curb appeal that matches 55+, golf, or foothill buyer expectations.",
                },
                {
                  q: "How will Dr. Jan market my Anthem listing?",
                  a: "Professional photography, virtual tours, drone for view lots, MLS syndication, and messaging aimed at buyers already comparing Anthem villages — not generic valley blast ads.",
                },
                {
                  q: "What are your commission rates?",
                  a: "Commission structures are negotiable and competitive with other full-service brokerages. Dr. Jan walks through all costs in your listing consult. Strong Anthem marketing and negotiation typically protect net proceeds.",
                },
                {
                  q: "Should I wait for Anthem prices to go higher?",
                  a: "Timing the market is hard. Most sellers do better listing when ready with correct village comps. Dr. Jan can run a live Anthem CMA so you decide with current floor-plan data — not valley headlines.",
                },
                {
                  q: "Do I need to be moved out before listing in Anthem?",
                  a: "Not necessarily. Many Anthem homes sell occupied. Vacant homes are easier for gate showings and staging. Dr. Jan builds a plan around your timeline, HOA rules, and access logistics.",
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
              Ready to Sell Your Anthem Home?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Schedule a free listing consultation with Dr. Jan Duffy and
              discover what your home could sell for. No obligation, no
              pressure—just honest advice and expert analysis.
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
