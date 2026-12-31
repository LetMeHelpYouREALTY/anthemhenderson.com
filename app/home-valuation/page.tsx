import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import CalendlyWidget from "@/components/calendly/CalendlyWidget";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
import Link from "next/link";
import {
  Phone,
  CheckCircle,
  Home,
  TrendingUp,
  MapPin,
  Calculator,
  Clock,
  DollarSign,
} from "lucide-react";

export const metadata = createPageMetadata("/home-valuation");

// FAQ Schema for SEO
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How accurate are online estimates for Anthem homes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Online AVMs often miss Anthem village, floor-plan, elevation, and golf-adjacency premiums. A professional Anthem CMA from Dr. Jan Duffy uses live MLS comps for Sun City Anthem, Solera, Country Club, and foothill streets.",
      },
    },
    {
      "@type": "Question",
      name: "What factors affect my Anthem home's value?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Village (Sun City Anthem vs Solera vs Country Club vs Highlands), floor plan, elevation, lot position, golf adjacency, upgrades, pool, views, HOA dues, and current Anthem buyer demand. Valley-wide medians are the wrong tool.",
      },
    },
    {
      "@type": "Question",
      name: "How long does an Anthem CMA take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dr. Jan typically delivers a comprehensive Anthem market analysis within 24–48 hours of receiving your property details — recent comps, active competition, and a recommended price range.",
      },
    },
    {
      "@type": "Question",
      name: "Is a home valuation the same as an appraisal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. A CMA is a real estate agent's market analysis used for listing strategy. An appraisal is a formal valuation by a licensed appraiser, typically required by lenders. CMAs are free; appraisals usually cost $400–600.",
      },
    },
  ],
};

export default function HomeValuationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              {" / "}
              <Link href="/sellers" className="hover:text-blue-600">
                Sellers
              </Link>
              {" / "}
              <span className="text-slate-900">Home Valuation</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Dr. Jan Duffy, REALTOR®
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              What&apos;s Your Anthem Home Worth?
            </h1>
            <p className="text-xl text-slate-600">
              Get a free Anthem CMA from Dr. Jan Duffy — village, floor-plan,
              and lot comps from live MLS, not a valley algorithm. Licensed
              since 2008 · $127M+ closed.
            </p>
          </div>

          <section className="mx-auto mb-16 max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-2xl font-bold text-slate-900">
              Request your Anthem CMA
            </h2>
            <p className="mb-6 text-slate-600">
              Enter the property address so Dr. Jan can match the village, floor
              plan, and street. Suggestions stay in the United States and favor
              Anthem Henderson.
            </p>
            <LeadCaptureForm
              formType="home-valuation"
              source="home-valuation"
              defaultTags={["seller", "valuation", "anthemhenderson.com"]}
            />
          </section>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            {/* Calendly Widget */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="bg-blue-600 text-white p-4 text-center">
                <h2 className="text-2xl font-bold">
                  Schedule Your Free Valuation
                </h2>
                <p className="text-blue-100 text-sm mt-1">
                  Book a consultation with Dr. Jan Duffy
                </p>
              </div>
              <CalendlyWidget event="listing" height="650px" />
              <p className="text-xs text-slate-500 text-center p-4 border-t border-slate-200">
                No obligation. No pressure. Just accurate information from Dr.
                Jan Duffy.
              </p>
            </div>

            {/* Value Prop */}
            <div className="space-y-8">
              <div className="bg-slate-900 text-white rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-4">
                  Why Request a Professional Valuation?
                </h2>
                <p className="text-slate-300 mb-6">
                  Online estimators miss Anthem floor-plan and lot premiums. Dr.
                  Jan prices with live MLS comps by village, elevation, and golf
                  adjacency — so you list to the buyers already shopping Anthem.
                </p>
                <div className="space-y-3">
                  {[
                    "Anthem village + floor-plan comps",
                    "Elevation and lot-position adjustments",
                    "Current Anthem buyer demand",
                    "HOA dues and gate logistics noted",
                    "No obligation or pressure to sell",
                  ].map((item) => (
                    <div key={item} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market Stats */}
              <div className="bg-blue-50 rounded-lg p-8">
                <h3 className="font-bold text-slate-900 mb-4">
                  Anthem CMA Snapshot
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">6</div>
                    <div className="text-sm text-slate-600">
                      Anthem Villages
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      Live
                    </div>
                    <div className="text-sm text-slate-600">
                      Floor-Plan Comps
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">Gate</div>
                    <div className="text-sm text-slate-600">
                      Showing Logistics
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">Free</div>
                    <div className="text-sm text-slate-600">Anthem CMA</div>
                  </div>
                </div>
              </div>

              {/* Expert Quote */}
              <div className="bg-slate-50 rounded-lg p-6">
                <blockquote className="text-slate-700 italic mb-3">
                  "Pricing your home correctly from day one is the single most
                  important factor in getting top dollar. That's why I use
                  comprehensive market analysis—not just algorithms—to determine
                  your home's true value."
                </blockquote>
                <cite className="text-slate-900 font-semibold text-sm">
                  — Dr. Jan Duffy, REALTOR®
                </cite>
              </div>

              {/* Call Option */}
              <div className="text-center">
                <p className="text-slate-600 mb-4">
                  Prefer to talk? Call Dr. Jan directly:
                </p>
                <a
                  href="tel:+17025000453"
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-bold transition-colors"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  (702) 500-0453
                </a>
              </div>
            </div>
          </div>

          {/* Why Online Estimates Fall Short */}
          <section className="max-w-5xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Why Online Home Value Estimates Often Miss the Mark
            </h2>
            <div className="prose prose-lg max-w-none text-slate-700">
              <p>
                If you've checked Zillow, Redfin, or other online home value
                tools, you've likely noticed the estimates can vary
                wildly—sometimes by $50,000 or more. That's because these
                automated valuation models (AVMs) rely on algorithms that can't
                see inside your home or understand the nuances of the Las Vegas
                market.
              </p>
              <p>
                REALTORS® like Dr. Jan Duffy provide something these algorithms
                cannot: local expertise combined with a detailed understanding
                of what makes your specific home valuable. A professional
                Comparative Market Analysis (CMA) considers factors that online
                tools miss entirely.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h3 className="font-bold text-red-800 mb-4">
                  What Online Estimates Miss
                </h3>
                <ul className="space-y-2 text-red-700">
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Kitchen and bathroom upgrades
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Pool, spa, or outdoor living features
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Views (Strip, mountain, golf course)
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Lot size and position (corner, cul-de-sac)
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Solar panels and energy efficiency
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Current condition and maintenance
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-bold text-green-800 mb-4">
                  What a Professional CMA Includes
                </h3>
                <ul className="space-y-2 text-green-700">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Recent comparable sales analysis
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Active competition review
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Feature-by-feature adjustments
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Neighborhood trend analysis
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Buyer demand assessment
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Strategic pricing recommendations
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Factors Affecting Value */}
          <section className="max-w-5xl mx-auto mb-16 bg-slate-50 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Key Factors That Affect Your Anthem Home&apos;s Value
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <MapPin className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">
                  Village & Street
                </h3>
                <p className="text-slate-600 text-sm">
                  Sun City Anthem, Solera, Country Club, Highlands, Coventry,
                  and Terra Bella price differently — village first, then street
                  and elevation.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Home className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">Size & Layout</h3>
                <p className="text-slate-600 text-sm">
                  Square footage, bedroom/bathroom count, and functional floor
                  plans matter. Open concepts and first-floor master suites
                  command premiums in today's market.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <TrendingUp className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">
                  Upgrades & Condition
                </h3>
                <p className="text-slate-600 text-sm">
                  Updated kitchens and bathrooms return 60-80% of investment.
                  Flooring, paint, fixtures, and overall maintenance affect
                  buyer perception and offers.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">
                  Market Conditions
                </h3>
                <p className="text-slate-600 text-sm">
                  Anthem inventory and DOM swing by village and floor plan. Call
                  for live comps — valley-wide inventory headlines do not price
                  your street.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Calculator className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">
                  Lot Characteristics
                </h3>
                <p className="text-slate-600 text-sm">
                  Lot size, views, privacy, and outdoor features like pools add
                  5-15% to value. Corner lots, cul-de-sacs, and premium
                  positions command higher prices.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Clock className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">Age & Systems</h3>
                <p className="text-slate-600 text-sm">
                  Newer homes (built 2015+) often sell for more per square foot.
                  However, older homes with updated HVAC, roof, and electrical
                  can compete effectively.
                </p>
              </div>
            </div>
          </section>

          {/* Neighborhood Values */}
          <section className="max-w-5xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Anthem Village Pricing Guide
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-lg">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Anthem Village
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Pricing
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Focus
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Comps
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      area: "Sun City Anthem",
                      price: "Call comps",
                      change: "55+ floor plans",
                      sqft: "Live MLS",
                    },
                    {
                      area: "Solera at Anthem",
                      price: "Call comps",
                      change: "Guard-gated 55+",
                      sqft: "Live MLS",
                    },
                    {
                      area: "Anthem Country Club",
                      price: "Luxury",
                      change: "Gate + dues",
                      sqft: "Live MLS",
                    },
                    {
                      area: "Anthem Highlands",
                      price: "Call comps",
                      change: "Foothill views",
                      sqft: "Live MLS",
                    },
                    {
                      area: "Anthem Coventry",
                      price: "Call comps",
                      change: "Foothill SFR",
                      sqft: "Live MLS",
                    },
                    {
                      area: "Madeira Canyon",
                      price: "Call comps",
                      change: "Trail-adjacent",
                      sqft: "Live MLS",
                    },
                  ].map((row, index) => (
                    <tr
                      key={row.area}
                      className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {row.area}
                      </td>
                      <td className="px-6 py-4 text-slate-700">{row.price}</td>
                      <td className="px-6 py-4 text-slate-700 font-medium">
                        {row.change}
                      </td>
                      <td className="px-6 py-4 text-slate-700">{row.sqft}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-slate-500 text-sm mt-4">
              Call for live floor-plan comps — Anthem pricing moves by village,
              elevation, and lot position, not a frozen median.
            </p>
          </section>

          {/* The Valuation Process */}
          <section className="max-w-5xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              The Home Valuation Process
            </h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  1
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Share Your Property Details
                  </h3>
                  <p className="text-slate-600">
                    Schedule a consultation through the calendar above or call
                    Dr. Jan directly. Provide your address, basic property
                    information, and any recent upgrades or improvements you've
                    made. Photos are helpful but not required initially.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  2
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Comprehensive Market Analysis
                  </h3>
                  <p className="text-slate-600">
                    Dr. Jan researches recent comparable sales, current active
                    listings, and expired listings in your area. She analyzes
                    price trends, days on market, and buyer demand specific to
                    your neighborhood and property type.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  3
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Feature Adjustments
                  </h3>
                  <p className="text-slate-600">
                    Your home's unique features are factored in: upgrades, lot
                    characteristics, views, pool, solar, and condition. These
                    adjustments ensure the valuation reflects what buyers will
                    actually pay for your specific property.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  4
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Pricing Strategy Consultation
                  </h3>
                  <p className="text-slate-600">
                    Within 24-48 hours, you'll receive a detailed CMA report
                    with a recommended price range. Dr. Jan will walk you
                    through the data, explain the methodology, and answer any
                    questions—with absolutely no pressure to list.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Home Valuations
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "How accurate are online estimates for Anthem homes?",
                  a: "Online AVMs often miss Anthem village, floor-plan, elevation, and golf-adjacency premiums. A professional Anthem CMA from Dr. Jan uses live MLS comps for the street you own.",
                },
                {
                  q: "What factors affect my Anthem home's value?",
                  a: "Village, floor plan, elevation, lot position, golf adjacency, upgrades, pool, views, HOA dues, and current Anthem buyer demand. Valley-wide medians are the wrong tool.",
                },
                {
                  q: "How long does an Anthem CMA take?",
                  a: "Typically 24–48 hours after Dr. Jan receives your property details — recent comps, active competition, and a recommended price range.",
                },
                {
                  q: "Is a home valuation the same as an appraisal?",
                  a: "No. A CMA is a market analysis for listing strategy. An appraisal is a formal lender valuation by a licensed appraiser. CMAs are free; appraisals usually cost $400–600.",
                },
                {
                  q: "Do I need to have my Anthem home ready to show for a CMA?",
                  a: "Not necessarily. Dr. Jan can start from property records and MLS data. A brief walk-through helps capture upgrades and lot position — no need to stage extensively.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-lg p-6"
                >
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready for a Free Anthem CMA?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Village, floor-plan, and lot comps from Dr. Jan Duffy. Accurate
              Anthem pricing. Zero pressure.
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
                href="/sellers"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Learn About Selling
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
