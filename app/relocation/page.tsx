import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  Plane,
  MapPin,
  Users,
  CheckCircle,
  Sun,
  DollarSign,
  Building,
  Home,
  ArrowRight,
  Car,
  Shield,
  Globe,
} from "lucide-react";
import { gbpRealEstateAgentNode } from "@/lib/gbp-nap";

export const metadata = createPageMetadata("/relocation");

const relocationSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Anthem Henderson Relocation Services",
  provider: gbpRealEstateAgentNode(),
  areaServed:
    "Anthem Henderson, Sun City Anthem, Solera at Anthem, Anthem Country Club, Anthem Highlands",
  serviceType: "Relocation Services",
};

const popularRelocationAreas = [
  {
    name: "Sun City Anthem",
    best: "55+ relocators",
    highlights:
      "Del Webb resort scale — floor-plan comps, clubs, golf adjacency",
    from: "Live comps",
  },
  {
    name: "Solera at Anthem",
    best: "55+ dual-path",
    highlights: "Smaller guard-gated 55+ — compare dues and lifestyle vs SCA",
    from: "Live comps",
  },
  {
    name: "Anthem Country Club",
    best: "Luxury / golf estates",
    highlights: "24/7 guard-gated estates — membership clarity before offers",
    from: "Luxury",
  },
  {
    name: "Anthem Highlands",
    best: "Foothill single-family",
    highlights: "Elevation and ridge premiums inside the Anthem master plan",
    from: "Live comps",
  },
  {
    name: "Anthem Coventry",
    best: "Established foothill streets",
    highlights: "Anthem SFR without 55+ rules — village matching first",
    from: "Live comps",
  },
  {
    name: "Madeira Canyon",
    best: "Trail-adjacent gated",
    highlights: "Gated Anthem options with trail access and private tours",
    from: "Live comps",
  },
];

const relocationServices = [
  "Anthem village matching before you fly",
  "Sun City Anthem vs Solera dual-path tours",
  "Virtual home tours and video walkthroughs",
  "Coordination with your current agent",
  "CA equity → Anthem budget mapping",
  "Commute routes from your Anthem shortlist",
  "HOA dues and gate logistics clarity",
  "Moving company referrals and coordination",
  "Utility setup assistance and provider recommendations",
  "Local service provider recommendations",
  "Floor-plan comps by village",
  "Property tax context for Anthem / Henderson",
];

export default function RelocationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(relocationSchema) }}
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
              Relocating to Anthem Henderson?
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Dr. Jan Duffy maps you into the right Anthem village before you
              fly — remote tours, floor-plan comps, and gate logistics for Sun
              City Anthem, Solera, Country Club, and foothill streets. From
              California or anywhere else, land Anthem-first.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Village
                Matching
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Virtual
                Anthem Tours
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Gate
                Access Coordination
              </span>
            </div>
          </div>

          {/* Why Anthem */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Why Relocators Land in Anthem First
            </h2>
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              Anthem Henderson gives relocators a clear village menu — 55+
              dual-path, Country Club estates, and foothill single-family —
              before they shop the wider valley.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">No State Income Tax</h3>
                <p className="text-slate-400 text-sm">
                  Keep more of what you earn—California residents can save 10%+
                  on taxes
                </p>
              </div>
              <div className="text-center">
                <Sun className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">300+ Days of Sunshine</h3>
                <p className="text-slate-400 text-sm">
                  Year-round outdoor lifestyle with golf, hiking, and recreation
                </p>
              </div>
              <div className="text-center">
                <Building className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Affordable Housing</h3>
                <p className="text-slate-400 text-sm">
                  40-60% lower home prices than California coastal cities
                </p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Growing Economy</h3>
                <p className="text-slate-400 text-sm">
                  Sports, tech, healthcare, and entertainment job growth
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Expert Relocation Guidance
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Moving is stressful enough. I match Anthem villages first —
                remote tours, dues clarity, and gate logistics — then coordinate
                with your agent back home so the transition is seamless. The
                goal is Anthem feeling like home before you arrive."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR® | Licensed Since 2008
              </cite>
            </div>
          </section>

          {/* Relocation Services */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Comprehensive Relocation Services
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Relocating involves much more than just finding a home. Dr. Jan
              Duffy provides end-to-end relocation services that address every
              aspect of your move, from neighborhood selection to utility setup
              and local provider recommendations.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relocationServices.map((service) => (
                <div
                  key={service}
                  className="flex items-center bg-white p-4 rounded-lg border border-slate-200"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{service}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Neighborhoods */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Anthem Villages Relocators Compare First
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Match village fit before you fly — 55+ dual-path, Country Club
              estates, or foothill single-family. Dr. Jan maps square footage,
              dues, commute times, and live comps.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularRelocationAreas.map((area) => (
                <div
                  key={area.name}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-slate-900">
                      {area.name}
                    </h3>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                      {area.from}
                    </span>
                  </div>
                  <p className="text-sm text-blue-600 mb-3">
                    Path: {area.best}
                  </p>
                  <p className="text-slate-600 text-sm">{area.highlights}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/neighborhoods/henderson"
                className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center"
              >
                Explore Henderson / Anthem Guide{" "}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Anthem logistics */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Anthem Relocation Logistics
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Relocators need dues clarity, gate access, and commute maps —
              square footage and amenities by village, not valley averages.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  Village Fit Checklist
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>55+:</strong> Sun City Anthem vs Solera dual-path
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Luxury:</strong> Anthem Country Club gate + dues
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Foothill SFR:</strong> Highlands, Coventry,
                      Madeira Canyon
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <Car className="h-5 w-5 text-blue-600 mr-2" />
                  Before You Fly
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Remote village matching + video walkthroughs</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Live floor-plan comps and HOA dues review</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Private gate showings scheduled for visit week</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Commute routes mapped from your shortlist</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Coming From California */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Moving from California?
            </h2>
            <p className="text-blue-100 text-center max-w-3xl mx-auto mb-8">
              California to Anthem Henderson is a common path — no state income
              tax, Anthem village matching, and CA equity that often stretches
              further than coastal metros. Here is how the numbers work.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-3">What You'll Save</h3>
                <ul className="space-y-2 text-blue-100">
                  <li>
                    • <strong>State income tax:</strong> 0% vs CA's up to 13.3%
                  </li>
                  <li>
                    • <strong>Home prices:</strong> 40-60% lower than LA/SF
                  </li>
                  <li>
                    • <strong>Property taxes:</strong> Typically lower rates
                  </li>
                  <li>
                    • <strong>Cost of living:</strong> 30-40% less overall
                  </li>
                  <li>
                    • <strong>Example:</strong> $200K earner saves $20K+ in
                    taxes annually
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-3">What You'll Gain</h3>
                <ul className="space-y-2 text-blue-100">
                  <li>
                    • <strong>More home:</strong> 50%+ more space for your
                    budget
                  </li>
                  <li>
                    • <strong>Short commutes:</strong> 20-30 min vs 60+ in CA
                  </li>
                  <li>
                    • <strong>Outdoor recreation:</strong> Red Rock, Lake Mead,
                    skiing
                  </li>
                  <li>
                    • <strong>Entertainment:</strong> World-class dining, shows,
                    sports
                  </li>
                  <li>
                    • <strong>Easy visits back:</strong> 4-hour drive, 1-hour
                    flight to SoCal
                  </li>
                </ul>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link
                href="/buyers/california-relocator"
                className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                California Relocator Guide{" "}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Referral Network */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Referral Network Advantage
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              A nationwide referral network provides seamless coordination for
              relocations. Your agent back home can connect directly with Dr.
              Jan to ensure a smooth transition—no gaps, no miscommunication.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Nationwide Network</h3>
                <p className="text-slate-600 text-sm">
                  Seamless referrals from agents across the country directly to
                  Dr. Jan
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">
                  Coordinated Transactions
                </h3>
                <p className="text-slate-600 text-sm">
                  Sell your current home and buy in Anthem with coordinated
                  timelines
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Trusted Referrals</h3>
                <p className="text-slate-600 text-sm">
                  No agent yet? Dr. Jan can recommend a trusted agent in your
                  area
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Relocation Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Common Anthem relocation questions. Call (702) 500-0453 for a free
              village-matching consult.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "Can you help me find an Anthem home before I move?",
                  a: "Yes. Dr. Jan provides remote village matching, video walkthroughs, and private gate showings so you can shortlist Anthem options before you fly — many clients arrive with a written shortlist, not a blank map.",
                },
                {
                  q: "Which Anthem villages should relocators compare first?",
                  a: "Start with Sun City Anthem and Solera for 55+ paths, Anthem Country Club for guard-gated golf estates, and Highlands / Coventry / Madeira Canyon for foothill single-family. Dr. Jan maps square footage, dues, commute times, and live comps.",
                },
                {
                  q: "How does Anthem cost of living compare to California?",
                  a: "Nevada has no state income tax, and Anthem pricing often stretches CA equity further than coastal metros. Exact buy-power depends on village and floor plan — get a live Anthem budget map rather than a valley headline.",
                },
                {
                  q: "Do you help coordinate the sale of my current home too?",
                  a: "Yes. Through her referral network, Dr. Jan can connect you with a trusted agent in your current city so both transactions stay on synchronized timelines.",
                },
                {
                  q: "What about commute times from Anthem?",
                  a: "Anthem sits in the Henderson foothills. Drive times into the airport corridor and employment centers vary by hour. Dr. Jan maps your actual routes from the villages on your shortlist.",
                },
                {
                  q: "Where can I find public crime data for Henderson?",
                  a: "Henderson Police and LVMPD publish crime data online. Dr. Jan can point you to those public sources for any Anthem or Henderson street you are considering.",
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
              Planning Your Move to Anthem?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Let Dr. Jan Duffy map Anthem villages before you fly — free
              consult, remote tours, and live comps for the streets that fit.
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
