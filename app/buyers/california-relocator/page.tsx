import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  DollarSign,
  Sun,
  Home as HomeIcon,
  Briefcase,
  Plane,
  GraduationCap,
  Heart,
  Calculator,
  MapPin,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { gbpRealEstateAgentNode } from "@/lib/gbp-nap";

export const metadata = createPageMetadata("/buyers/california-relocator");

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much can I save moving from California to Nevada?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nevada has zero state income tax versus California brackets up to 13.3%. Combined with Anthem Henderson pricing that often stretches CA equity further than coastal metros, relocators commonly keep more cash after buying. Exact buy-power depends on village and floor plan — get a live Anthem budget map.",
      },
    },
    {
      "@type": "Question",
      name: "Which Anthem villages should California relocators compare first?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with Sun City Anthem and Solera for 55+ paths, Anthem Country Club for guard-gated golf estates, and Highlands / Coventry / Madeira Canyon for foothill single-family. Dr. Jan maps square footage, dues, commute times, and live comps before you fly in.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to establish Nevada residency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nevada residency can be established upon moving. To benefit from no state income tax, update your driver's license, register vehicles, and register to vote in Nevada. Most people complete this within 30 days.",
      },
    },
    {
      "@type": "Question",
      name: "What does my California home equity buy in Anthem?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CA sale proceeds often stretch further inside Anthem villages than in coastal California. Exact outcomes depend on Sun City Anthem, Solera, Country Club, or foothill inventory — call for a live equity-to-village map, not a valley median.",
      },
    },
    {
      "@type": "Question",
      name: "Can I tour Anthem before I move from California?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Dr. Jan coordinates remote village matching, video walkthroughs, and private gate showings so you compare Anthem options before you fly in. LAS has frequent short flights to major California airports.",
      },
    },
  ],
};

const realEstateAgentSchema = {
  "@context": "https://schema.org",
  ...gbpRealEstateAgentNode({
    areaServed: [
      "Anthem, Henderson, NV",
      "Sun City Anthem",
      "Solera at Anthem",
      "Anthem Country Club",
      "Anthem Highlands",
    ],
    priceRange: "$$",
    description:
      "California relocation into Anthem Henderson — remote tours, village matching, and closing coordination",
  }),
};

export default function CaliforniaRelocatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(realEstateAgentSchema),
        }}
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
              <Link href="/buyers" className="hover:text-blue-600">
                Buyers
              </Link>
              {" / "}
              <span className="text-slate-900">California Relocator</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sun className="h-4 w-4 mr-2" />
              California → Anthem Henderson
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Relocating from California?
              <br />
              <span className="text-blue-600">Land Inside Anthem First</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8">
              Zero state income tax. Anthem village matching. Remote tours
              before you fly.
            </p>
            <a
              href="tel:+17025000453"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Start Your Tax-Free Life → (702) 500-0453
            </a>
          </div>

          {/* Tax Savings Comparison */}
          <section className="mb-16 bg-gradient-to-br from-green-600 to-green-700 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Calculator className="h-10 w-10 mr-3" />
              <h2 className="text-3xl font-bold">
                California vs. Nevada: The Numbers
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">0%</div>
                <div className="text-green-100">Nevada State Income Tax</div>
                <div className="text-sm text-green-200 mt-2">
                  vs. CA 9.3%-13.3%
                </div>
              </div>
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">40-60%</div>
                <div className="text-green-100">Lower Home Prices</div>
                <div className="text-sm text-green-200 mt-2">
                  Similar quality homes
                </div>
              </div>
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">$150K+</div>
                <div className="text-green-100">5-Year Savings</div>
                <div className="text-sm text-green-200 mt-2">
                  $200K income example
                </div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-green-100 text-lg">
                A California family earning $250,000/year saves{" "}
                <strong>$25,000+ annually</strong> in state income tax alone by
                moving to Nevada.
              </p>
            </div>
          </section>

          {/* What Your CA Equity Buys */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              What Your California Equity Buys in Anthem
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <MapPin className="h-6 w-6 text-red-600 mr-2" />
                  <h3 className="font-bold text-lg text-red-900">
                    In California
                  </h3>
                </div>
                <ul className="space-y-3 text-red-800">
                  <li className="flex items-start">
                    <span className="font-bold mr-2">$1.2M:</span>
                    <span>3BR/2BA ~1,800 sq ft coastal suburb</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2">$800K:</span>
                    <span>2BR condo or older townhome</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2">$600K:</span>
                    <span>Fixer or long commute</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <MapPin className="h-6 w-6 text-green-600 mr-2" />
                  <h3 className="font-bold text-lg text-green-900">
                    In Anthem Henderson
                  </h3>
                </div>
                <ul className="space-y-3 text-green-800">
                  <li className="flex items-start">
                    <span className="font-bold mr-2">Live comps:</span>
                    <span>Sun City Anthem floor plans + cash left over</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2">Live comps:</span>
                    <span>Solera guard-gated 55+ dual-path option</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2">Live comps:</span>
                    <span>Country Club / Highlands estate paths</span>
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-center text-slate-600 mt-6">
              Call (702) 500-0453 for a live CA-equity → Anthem village map —
              not a frozen Summerlin median.
            </p>
          </section>

          {/* Top Anthem villages for CA Relocators */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Anthem Villages California Relocators Compare First
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-blue-600 text-white p-4">
                  <h3 className="font-bold text-xl">Sun City Anthem</h3>
                  <p className="text-blue-100 text-sm">55+ resort scale</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    Del Webb 7,000+ homes inside Anthem — clubs, golf adjacency,
                    and floor-plan comps that decide offers.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Path:</strong> Active adult / 55+ relocators
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Dual-path vs Solera
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Live floor-plan comps
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Remote video tours
                    </li>
                  </ul>
                  <Link
                    href="/55-plus-communities/sun-city-anthem"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore Sun City Anthem →
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-green-600 text-white p-4">
                  <h3 className="font-bold text-xl">Solera at Anthem</h3>
                  <p className="text-green-100 text-sm">Guard-gated 55+</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    Smaller Anthem 55+ alternative with its own dues and
                    inventory rhythm — compare side by side with Sun City
                    Anthem.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Path:</strong> 55+ relocators who want a tighter
                    community scale
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Gate access tours
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Live dues clarity
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Dual-path vs SCA
                    </li>
                  </ul>
                  <Link
                    href="/55-plus-communities/solera-anthem"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore Solera →
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-purple-600 text-white p-4">
                  <h3 className="font-bold text-xl">Anthem Country Club</h3>
                  <p className="text-purple-100 text-sm">Guard-gated estates</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    24/7 guard-gated golf estates inside Anthem — membership
                    clarity and lot-position comps before you write.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Path:</strong> CA luxury equity into Anthem estates
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Private gate showings
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Membership / dues review
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Foothill lot premiums
                    </li>
                  </ul>
                  <Link
                    href="/luxury-homes"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore Anthem Luxury →
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Remote Work Lifestyle */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex items-center mb-6">
              <Briefcase className="h-8 w-8 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-slate-900">
                Remote Work, Vegas Lifestyle
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-slate-700 mb-4">
                  Keep your California salary, lose the California taxes.
                  Thousands of tech workers, executives, and entrepreneurs have
                  discovered that Las Vegas offers the perfect remote work base:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <TrendingUp className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Same income, lower costs:</strong> Keep your Bay
                      Area salary while paying Nevada prices
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Plane className="h-5 w-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Easy travel:</strong> Direct flights to SFO, LAX,
                      SJC for when you need to be in-office
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Sun className="h-5 w-5 text-amber-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Work-life balance:</strong> Golf at 2pm, hike Red
                      Rock after work, world-class dining
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">
                  Henderson Tech Corridor
                </h3>
                <p className="text-slate-600 mb-4">
                  Google's $600M data center. Amazon Web Services. Switch
                  Supernap. Henderson is becoming a legitimate tech hub, with
                  companies attracted by zero corporate income tax and quality
                  of life.
                </p>
                <p className="text-sm text-slate-500">
                  Many California tech workers find themselves with{" "}
                  <em>more</em> local job options after moving to Vegas than
                  they expected.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              California Relocator FAQs
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How much can I save moving from California to Nevada?
                </h3>
                <p className="text-slate-600">
                  Nevada has zero state income tax versus California brackets up
                  to 13.3%. Combined with Anthem pricing that often stretches CA
                  equity further than coastal metros, relocators commonly keep
                  more cash after buying. Exact buy-power depends on village —
                  get a live Anthem budget map.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Which Anthem villages should California relocators compare
                  first?
                </h3>
                <p className="text-slate-600">
                  Start with Sun City Anthem and Solera for 55+ paths, Anthem
                  Country Club for guard-gated golf estates, and Highlands /
                  Coventry / Madeira Canyon for foothill single-family. Dr. Jan
                  maps square footage, dues, commute times, and live comps.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How long does it take to establish Nevada residency?
                </h3>
                <p className="text-slate-600">
                  Nevada residency can be established upon moving. Update your
                  driver&apos;s license, register vehicles, and register to vote
                  in Nevada. Most people complete this within 30 days.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Can I tour Anthem before I move from California?
                </h3>
                <p className="text-slate-600">
                  Yes. Dr. Jan coordinates remote village matching, video
                  walkthroughs, and private gate showings so you compare Anthem
                  options before you fly in. LAS has frequent short flights to
                  major California airports.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What about commute times from Anthem?
                </h3>
                <p className="text-slate-600">
                  Anthem sits in the Henderson foothills with typical drive
                  times into the airport corridor and employment centers that
                  vary by hour. Dr. Jan maps your actual routes from the village
                  you are considering — square footage and dues first, then
                  commute.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "California relocators who land inside Anthem first — Sun City
                Anthem, Solera, or Country Club — make cleaner decisions than
                shopping the whole valley. We match village and floor plan
                before you fly, so your first trip is private tours, not
                guessing."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Map CA Equity into Anthem?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get a free Anthem village-matching consult with Dr. Jan Duffy —
              remote tours, live comps, and a clear path before you fly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025000453"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call/Text (702) 500-0453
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
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: January 2026
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
