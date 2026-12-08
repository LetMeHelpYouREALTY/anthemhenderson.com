import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import {
  Phone,
  Home,
  MapPin,
  DollarSign,
  TrendingUp,
  Search,
  Filter,
  Heart,
  Building2,
  Users,
  Clock,
  CheckCircle,
  Star,
  ArrowRight,
} from "lucide-react";
import { gbpRealEstateAgentNode } from "@/lib/gbp-nap";

export const metadata = createPageMetadata("/listings");

const listingsSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  name: "Anthem Henderson MLS Property Listings",
  description:
    "Live MLS office listings with Anthem Henderson village guidance — Sun City Anthem, Solera, Country Club, Highlands, and more",
  provider: gbpRealEstateAgentNode(),
  areaServed: [
    { "@type": "Place", name: "Anthem Henderson, NV" },
    { "@type": "Place", name: "Sun City Anthem, Henderson, NV" },
    { "@type": "Place", name: "Solera at Anthem, Henderson, NV" },
  ],
};

const popularSearches = [
  {
    name: "Sun City Anthem",
    href: "/55-plus-communities/sun-city-anthem",
    count: "Live",
  },
  {
    name: "Solera at Anthem",
    href: "/55-plus-communities/solera-anthem",
    count: "Live",
  },
  {
    name: "Anthem Country Club",
    href: "/luxury-homes",
    count: "Estates",
  },
  {
    name: "Henderson / Anthem",
    href: "/neighborhoods/henderson",
    count: "Guide",
  },
  { name: "55+ Communities", href: "/55-plus-communities", count: "Hub" },
  { name: "New Construction", href: "/new-construction", count: "Near Anthem" },
];

const priceRanges = [
  {
    range: "Entry Anthem",
    description: "Select Solera and smaller Anthem floor plans",
    count: "Live MLS",
  },
  {
    range: "Mid Anthem",
    description: "Sun City Anthem and foothill single-family",
    count: "Live MLS",
  },
  {
    range: "Premium Anthem",
    description: "View lots, golf adjacency, upgraded floor plans",
    count: "Live MLS",
  },
  {
    range: "Country Club",
    description: "Anthem Country Club guard-gated estates",
    count: "Live MLS",
  },
  {
    range: "Custom / Estate",
    description: "Ultra-premium Anthem and foothill custom builds",
    count: "Live MLS",
  },
];

const neighborhoods = [
  {
    name: "Sun City Anthem",
    href: "/55-plus-communities/sun-city-anthem",
    description:
      "Del Webb 55+ resort scale inside Anthem — floor-plan comps drive pricing",
    medianPrice: "Call comps",
    daysOnMarket: "Live",
  },
  {
    name: "Solera at Anthem",
    href: "/55-plus-communities/solera-anthem",
    description:
      "Smaller guard-gated 55+ alternative with its own dues and inventory rhythm",
    medianPrice: "Call comps",
    daysOnMarket: "Live",
  },
  {
    name: "Anthem Country Club",
    href: "/neighborhoods/anthem-country-club",
    description:
      "24/7 guard-gated golf estates — membership and dues-aware offer strategy",
    medianPrice: "Luxury",
    daysOnMarket: "Live",
  },
  {
    name: "Anthem Highlands",
    href: "/neighborhoods/anthem-highlands",
    description:
      "Foothill single-family where elevation and ridge orientation set premiums",
    medianPrice: "Call comps",
    daysOnMarket: "Live",
  },
  {
    name: "Anthem Coventry",
    href: "/neighborhoods/anthem-coventry",
    description:
      "Established foothill streets for buyers who want Anthem without 55+ rules",
    medianPrice: "Call comps",
    daysOnMarket: "Live",
  },
  {
    name: "Terra Bella",
    href: "/55-plus-communities/terra-bella",
    description:
      "55+ elevator-served condominiums — lock-and-leave Anthem option vs SCA and Solera",
    medianPrice: "Call comps",
    daysOnMarket: "Live",
  },
];

export default function ListingsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingsSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Dr. Jan Duffy, REALTOR®
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Anthem Henderson Homes for Sale
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Browse live MLS inventory below, then use Anthem village links to
              refine — Sun City Anthem, Solera, Country Club, Highlands, and
              more — with Dr. Jan Duffy on floor plans, dues, and gate
              logistics.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Live MLS
                Data
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Anthem
                Village Guides
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />{" "}
                Floor-Plan Comps
              </span>
            </div>
          </div>

          {/* RealScout Widget - Live MLS Listings */}
          <section className="mb-16">
            <div className="max-w-7xl mx-auto">
              <p className="text-sm text-slate-500 text-center mb-4">
                Live office MLS feed (not pre-filtered to Anthem). Use the
                Anthem village searches below to narrow by community.
              </p>
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-office-listings 
                    agent-encoded-id="QWdlbnQtMjI1MDUw" 
                    sort-order="NEWEST" 
                    listing-status="For Sale" 
                    property-types=",SFR,MF,TC"
                  ></realscout-office-listings>`,
                }}
              />
            </div>
          </section>

          {/* Popular Searches Section */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Popular Anthem Property Searches
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Start with the Anthem villages buyers actually compare — 55+
              resort living, guard-gated golf estates, and foothill
              single-family — then refine with live MLS filters and Dr. Jan’s
              village matching.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {popularSearches.map((search) => (
                <Link
                  key={search.name}
                  href={search.href}
                  className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-lg hover:border-blue-300 transition-all group flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-600">
                      {search.name}
                    </h3>
                    <span className="text-sm text-slate-500">
                      {search.count}
                    </span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
                </Link>
              ))}
            </div>
          </section>

          {/* Price Range Guide */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Anthem Home Price Guide
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Anthem pricing swings by village, elevation, golf adjacency, and
              floor plan — not a single valley median. Use the bands below as a
              map, then call Dr. Jan for live comps on the streets you actually
              want.
            </p>
            <div className="space-y-4">
              {priceRanges.map((price, index) => (
                <div
                  key={price.range}
                  className="bg-white rounded-lg p-4 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between"
                >
                  <div className="flex items-center mb-2 md:mb-0">
                    <DollarSign className="h-5 w-5 text-green-600 mr-3" />
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {price.range}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {price.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-blue-600 font-semibold">
                    {price.count}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Neighborhood Overview */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Anthem Villages & Communities
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Each Anthem village has its own dues, amenities, and buyer pool.
              Dr. Jan maps you to the right street before you tour — 55+ resort
              scale, Country Club estates, or foothill single-family — with live
              floor-plan comps instead of valley averages.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.name}
                  href={neighborhood.href}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-shadow block"
                >
                  <h3 className="font-bold text-lg text-slate-900 mb-2">
                    {neighborhood.name}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">
                    {neighborhood.description}
                  </p>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">
                      Pricing:{" "}
                      <strong className="text-slate-900">
                        {neighborhood.medianPrice}
                      </strong>
                    </span>
                    <span className="text-slate-500">
                      DOM:{" "}
                      <strong className="text-slate-900">
                        {neighborhood.daysOnMarket}
                      </strong>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/neighborhoods"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
              >
                Explore All Neighborhoods{" "}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Why Use an Agent Section */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">
              Why Search Anthem With Dr. Jan Duffy
            </h2>
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              Anthem inventory moves by village and floor plan. Expert
              representation means gate access, dues-aware offers, and comps
              that match the street — not a valley-wide playbook. Licensed since
              2008.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Village Matching</h3>
                <p className="text-slate-400 text-sm">
                  Map to Sun City Anthem, Solera, Country Club, or foothill
                  streets before you tour
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Floor-Plan Comps</h3>
                <p className="text-slate-400 text-sm">
                  Price and negotiate with Anthem comps — elevation, golf, and
                  lot position included
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Gate Logistics</h3>
                <p className="text-slate-400 text-sm">
                  Private showings coordinated for Country Club, Solera, and
                  other gated Anthem access
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Free for Buyers</h3>
                <p className="text-slate-400 text-sm">
                  The seller pays the commission — you get full Anthem
                  representation at no cost
                </p>
              </div>
            </div>
          </section>

          {/* Market Stats */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Anthem Search Snapshot
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Skip valley-wide medians. Anthem decisions need village inventory,
              floor-plan demand, and live DOM — call for current numbers before
              you write an offer.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">6</div>
                <div className="text-sm text-slate-600">Anthem Villages</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  7,000+
                </div>
                <div className="text-sm text-slate-600">
                  Sun City Anthem Homes
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  Live
                </div>
                <div className="text-sm text-slate-600">MLS Inventory</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  Gate
                </div>
                <div className="text-sm text-slate-600">Private Tours</div>
              </div>
            </div>
          </section>

          {/* Home Buying Process */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Buying Inside Anthem Henderson
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Here is what to expect when you search Anthem with Dr. Jan Duffy —
              village first, then floor plan, then offer strategy that respects
              HOA dues and gate logistics.
            </p>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Get Pre-Approved for Financing
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Pre-approval clarifies budget before village tours and
                    strengthens offers inside Country Club and competitive Sun
                    City Anthem floor plans. Dr. Jan connects you with lenders
                    who understand Anthem HOA dues.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Match Village & Search
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Map to Sun City Anthem, Solera, Country Club, Highlands,
                    Coventry, or Terra Bella first. Then set MLS alerts by floor
                    plan and lot position so you never miss the Anthem listing
                    that fits.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Tour & Make an Offer
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Private gate showings and video walkthroughs for relocators.
                    When you are ready, Dr. Jan crafts a dues-aware,
                    comps-backed offer with the right contingencies for Anthem.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Due Diligence & Inspections
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Inspections, appraisals, HOA docs, and financing stay
                    coordinated. Dr. Jan helps negotiate repairs or credits
                    without losing Anthem timing.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  5
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Close & Get Your Keys
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Typical close is 30–45 days. You get the keys to your Anthem
                    Henderson home with HOA and gate logistics already handled —
                    and Dr. Jan remains available after closing.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Anthem Listings
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How competitive is Anthem inventory right now?
                </h3>
                <p className="text-slate-600">
                  It varies by village and floor plan. Well-priced Sun City
                  Anthem and Solera listings can move quickly; Country Club
                  estates often need dues-aware offer strategy. Get live comps
                  before you write.
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What’s the best time of year to buy in Anthem?
                </h3>
                <p className="text-slate-600">
                  Anthem trades year-round. Seasonal inventory shifts matter
                  less than village fit and floor-plan demand — especially for
                  55+ buyers and relocators comparing Sun City Anthem vs Solera.
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How much do I need for a down payment on an Anthem home?
                </h3>
                <p className="text-slate-600">
                  Down payments vary by loan type: FHA 3.5%, conventional
                  typically 3–20%, VA 0% when eligible. Dr. Jan connects you
                  with lenders who understand Anthem HOA dues and 55+
                  underwriting.
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Are Anthem HOA fees expensive?
                </h3>
                <p className="text-slate-600">
                  Dues differ by village — Solera, Sun City Anthem, Country
                  Club, and foothill neighborhoods are not interchangeable. Dr.
                  Jan reviews HOA docs so you know what is included before you
                  offer.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Anthem Home?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Call Dr. Jan Duffy for village matching, live floor-plan comps,
              and private gate tours. Free buyer consult — the seller pays
              commission.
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
      <Footer />
    </>
  );
}
