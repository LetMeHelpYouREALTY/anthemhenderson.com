import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  Award,
  Users,
  Home,
  TrendingUp,
  CheckCircle,
  MapPin,
  Shield,
  Star,
  Clock,
  ArrowRight,
} from "lucide-react";
import { officeInfo } from "@/lib/site-config";
import { gbpRealEstateAgentNode, wwwUrl } from "@/lib/gbp-nap";

export const metadata = createPageMetadata("/about");

// Person Schema for Dr. Jan Duffy (worksFor = GBP business entity)
const personSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Dr. Jan Duffy",
  jobTitle: "REALTOR®",
  description:
    "Anthem Henderson REALTOR® — village matching, floor-plan comps, and private showings across Sun City Anthem, Solera, Country Club, and Highlands.",
  telephone: "+17025000453",
  email: "homes@heyberkshire.com",
  url: wwwUrl("/about"),
  worksFor: gbpRealEstateAgentNode(),
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Real Estate License",
    credentialNumber: "S.0197614.LLC",
  },
  knowsAbout: [
    "Anthem Henderson real estate",
    "Sun City Anthem",
    "Solera at Anthem",
    "Anthem Country Club",
    "Anthem Highlands",
    "55+ communities in Anthem",
    "California relocation to Anthem Henderson",
  ],
};

const specializations = [
  {
    title: "Anthem village matching",
    description:
      "Match buyers to Sun City Anthem, Solera, Country Club, Highlands, Coventry, or Madeira Canyon before the first tour",
  },
  {
    title: "Floor-plan & lot-position comps",
    description:
      "Live Anthem comps by elevation, golf adjacency, cul-de-sac premiums, and floor-plan demand — not valley averages",
  },
  {
    title: "55+ dual-path (SCA vs Solera)",
    description:
      "Side-by-side Del Webb tours of resort-scale Sun City Anthem and smaller guard-gated Solera at Anthem",
  },
  {
    title: "Anthem Country Club luxury",
    description:
      "Guard-gated showing coordination, membership option decoding, and offer strategy for custom estates",
  },
  {
    title: "Anthem seller positioning",
    description:
      "Market Anthem homes to 55+, golf, and foothill buyers who already know this master plan",
  },
  {
    title: "Relocators into Anthem",
    description:
      "Help out-of-area buyers decode Anthem HOA tiers, amenities, and commute facts with private tours",
  },
];

const areasServed = [
  "Sun City Anthem",
  "Solera at Anthem",
  "Anthem Country Club",
  "Anthem Highlands",
  "Anthem Coventry",
  "Madeira Canyon",
  "Anthem Henderson",
  "Henderson foothills",
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Dr. Jan Duffy, REALTOR®
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Meet Dr. Jan Duffy — Anthem Henderson REALTOR®
            </h1>
            <p className="text-xl text-slate-600">
              Licensed since 2008 with the{" "}
              <a
                href="https://red.nv.gov/"
                className="text-blue-700 underline-offset-2 hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                Nevada Real Estate Division
              </a>
              . Affiliated with{" "}
              <a
                href="https://www.bhhs.com"
                className="text-blue-700 underline-offset-2 hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                Berkshire Hathaway HomeServices
              </a>
              . Hyper-focused on{" "}
              <a
                href="https://en.wikipedia.org/wiki/Henderson,_Nevada"
                className="text-blue-700 underline-offset-2 hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                Henderson, Nevada
              </a>{" "}
              Anthem villages: matching, live floor-plan comps, 55+ dual-path
              tours, and Country Club access — not generic valley brokerage.
            </p>
          </div>

          {/* Agent Profile */}
          <section className="mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                  Anthem Henderson specialist
                </h2>
                <p className="text-lg text-blue-600 mb-6">
                  Homes By Dr. Jan Duffy · BHHS Nevada Properties
                </p>

                <div className="prose prose-lg text-slate-700 mb-8 space-y-4">
                  <p>
                    When you work with me inside Anthem, you get village-level
                    expertise: which HOA tier you are buying into, which floor
                    plans hold value, and how gate access and amenity dues
                    change the real monthly cost.
                  </p>
                  <p>
                    The Dr. Duffy Group has closed $127M+ in career sales. On
                    this site the focus is exclusive — Sun City Anthem, Solera,
                    Country Club, Highlands, Coventry, and Madeira Canyon — with
                    private showings and live comps on your timeline. My Anthem
                    work includes 55+ Del Webb paths, foothill single-family,
                    and relocations—particularly for California buyers seeking
                    Nevada's tax advantages.
                  </p>
                  <p>
                    When you're making the biggest financial decision of your
                    life, that trust matters. You deserve an agent who puts your
                    interests first, provides honest advice, and has the
                    resources to deliver exceptional results.
                  </p>
                  <p>
                    I believe in treating every client like family. Whether
                    you're a first-time buyer navigating the process for the
                    first time, a luxury home seeker requiring discretion, or an
                    investor building a rental portfolio, I provide the same
                    level of dedication, expertise, and personalized attention.
                    Real estate is more than a transaction—it's about helping
                    people find their place in the world.
                  </p>
                </div>

                {/* Contact Info */}
                <div className="bg-slate-50 rounded-lg p-6 mb-8">
                  <h3 className="font-bold text-slate-900 mb-4">
                    Contact Dr. Jan Duffy
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="tel:+17025000453"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <Phone className="h-5 w-5 mr-3 text-blue-600" />
                      <span className="font-semibold">(702) 500-0453</span>
                    </a>
                    <a
                      href="mailto:homes@heyberkshire.com"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <Mail className="h-5 w-5 mr-3 text-blue-600" />
                      homes@heyberkshire.com
                    </a>
                    <div className="flex items-start text-slate-700">
                      <MapPin className="h-5 w-5 mr-3 text-blue-600 mt-0.5" />
                      <address className="not-italic">
                        9406 W Lake Mead Blvd suite 100
                        <br />
                        Las Vegas, NV 89134
                      </address>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <Clock className="h-5 w-5 mr-3 text-blue-600" />
                      Open 7 days, {officeInfo.hours.display}
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="border-l-4 border-blue-600 pl-6 italic text-slate-700">
                  "My job isn't just to show you houses—it's to make sure you
                  don't overpay, that you understand what you're buying, and
                  that you're protected through every step of the transaction. I
                  treat every client like family and won't stop until we achieve
                  your real estate goals."
                  <cite className="block mt-2 text-slate-900 font-semibold not-italic">
                    — Dr. Jan Duffy, REALTOR®
                  </cite>
                </blockquote>
              </div>

              {/* Stats & Credentials */}
              <div className="space-y-6">
                <div className="relative aspect-square overflow-hidden rounded-lg border border-slate-200">
                  <Image
                    src="/images/agent/dr-jan-duffy.jpg"
                    alt="Dr. Jan Duffy, Anthem Henderson REALTOR® with Berkshire Hathaway HomeServices Nevada Properties"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      Since 2008
                    </div>
                    <div className="text-sm text-slate-600">Licensed</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      $127M+
                    </div>
                    <div className="text-sm text-slate-600">
                      Team Career Sales
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      500+
                    </div>
                    <div className="text-sm text-slate-600">Team Sales</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      5.0★
                    </div>
                    <div className="text-sm text-slate-600">
                      Realtor.com (50 reviews)
                    </div>
                  </div>
                </div>

                {/* Quick Services */}
                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-4">Quick Links</h3>
                  <div className="space-y-2">
                    <Link
                      href="/buyers"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Home Buying Guide
                    </Link>
                    <Link
                      href="/sellers"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Selling Your Home
                    </Link>
                    <Link
                      href="/home-valuation"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Free Home Valuation
                    </Link>
                    <a
                      href="http://drjanduffy.realscout.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Browse Listings
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Specializations Section */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">
              Areas of Specialization
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Dr. Jan Duffy brings specialized expertise across multiple real
              estate categories. Whether you're a first-time buyer, luxury home
              seeker, investor, or retiree looking for the perfect 55+
              community, you'll receive tailored guidance for your specific
              needs.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specializations.map((spec) => (
                <div
                  key={spec.title}
                  className="bg-white rounded-lg p-6 border border-slate-200"
                >
                  <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    {spec.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{spec.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Areas Served */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">
              Anthem Henderson villages Dr. Jan works
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              This site is exclusive to Anthem Henderson. Dr. Jan matches buyers
              and sellers across Sun City Anthem, Solera, Country Club,
              Highlands, Coventry, and Madeira Canyon — with comps by floor plan
              and lot position, not valley-wide averages.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {areasServed.map((area) => (
                <div
                  key={area}
                  className="bg-slate-50 rounded-lg p-4 text-center hover:bg-blue-50 transition-colors"
                >
                  <Home className="h-5 w-5 mx-auto mb-2 text-blue-600" />
                  <span className="text-slate-700 font-medium">{area}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/neighborhoods"
                className="text-blue-600 font-semibold hover:text-blue-700 inline-flex items-center"
              >
                Explore Anthem villages <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Client Testimonials */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">
              What Clients Say About Dr. Jan Duffy
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              With a 5.0★ rating from 50 Realtor.com reviews and hundreds of
              satisfied clients, Dr. Jan has built a reputation for excellence,
              integrity, and personalized service.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                </div>
                <p className="text-slate-600 italic mb-3">
                  "Dr. Jan made our California to Las Vegas relocation seamless.
                  She understood exactly what we were looking for and found us
                  the perfect home in Summerlin. Her knowledge of the market is
                  exceptional."
                </p>
                <p className="text-slate-900 font-semibold">
                  — Michael & Sarah T., Summerlin
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                </div>
                <p className="text-slate-600 italic mb-3">
                  "As first-time home buyers, we were nervous about the process.
                  Dr. Jan walked us through every step, explained everything
                  clearly, and helped us get a great deal. Highly recommend!"
                </p>
                <p className="text-slate-900 font-semibold">
                  — Jennifer & David K., Henderson
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Questions about buying or selling in Las Vegas? Call or text Dr.
              Jan Duffy today for a free consultation. Whether you're ready to
              start your search or just exploring options, she's here to help.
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
