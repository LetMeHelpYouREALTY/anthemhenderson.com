import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  Users,
  Home as HomeIcon,
  Dumbbell,
  Calendar,
  Shield,
  DollarSign,
  MapPin,
  Heart,
  HelpCircle,
  Sun,
  Trophy,
  Palmtree,
  CheckCircle,
  Waves,
  Mountain,
  Star,
  ArrowRight,
} from "lucide-react";
import { gbpRealEstateAgentNode, wwwUrl } from "@/lib/gbp-nap";

export const metadata = createPageMetadata("/55-plus-communities");

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are the age requirements for Anthem 55+ communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sun City Anthem typically requires at least one resident 55+ (HOPA 80% standard). Solera at Anthem is stricter — all residents 55+. Policies can change; Dr. Jan confirms the current occupancy rule for the village before you tour or offer.",
      },
    },
    {
      "@type": "Question",
      name: "Should I choose Sun City Anthem or Solera at Anthem?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sun City Anthem is Del Webb resort scale (7,000+ homes) with more clubs and golf adjacency options. Solera is a smaller guard-gated 55+ alternative with its own dues and inventory rhythm. Terra Bella is Anthem's 55+ condominium option with elevator-served buildings. Dr. Jan runs side-by-side tours so you compare floor plans, dues, and lifestyle before you offer.",
      },
    },
    {
      "@type": "Question",
      name: "What do HOA fees cover in Anthem 55+ communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Anthem 55+ dues typically cover clubhouse access, pools, fitness, activities, landscaping, and exterior maintenance depending on the community. Golf memberships are often separate. Ask for live dues by village — Solera and Sun City Anthem are not interchangeable.",
      },
    },
    {
      "@type": "Question",
      name: "Can I buy in an Anthem 55+ community if I'm under 55?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually no for occupancy. Exceptions can include becoming 55 by close of escrow, or investor purchases that will be occupied by 55+ residents — subject to each community's rules. Solera's all-residents-55+ rule is stricter than Sun City Anthem. Dr. Jan confirms eligibility before you write.",
      },
    },
    {
      "@type": "Question",
      name: "Can grandchildren visit or stay in Anthem 55+ communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most Anthem 55+ communities allow guests of any age for temporary stays (often 30–90 days per year). Children cannot be permanent residents. Dr. Jan reviews the guest policy for the specific village you are considering.",
      },
    },
    {
      "@type": "Question",
      name: "Why do California retirees move into Anthem 55+?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nevada has no state income tax, and Anthem 55+ pricing often stretches California equity further than coastal metros. Many relocators compare Sun City Anthem and Solera remotely first, then fly in for private tours with Dr. Jan.",
      },
    },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  ...gbpRealEstateAgentNode({
    description:
      "55+ Anthem Henderson guidance — Sun City Anthem and Solera at Anthem dual-path matching, comps, and private tours",
    url: wwwUrl("/55-plus-communities"),
    areaServed: [
      { "@type": "Place", name: "Sun City Anthem" },
      { "@type": "Place", name: "Solera at Anthem" },
      { "@type": "Place", name: "Terra Bella at Anthem" },
      { "@type": "Place", name: "Anthem Henderson, NV" },
    ],
    knowsAbout: [
      "55+ Communities",
      "Sun City Anthem",
      "Solera at Anthem",
      "Terra Bella",
      "Active Adult Living",
      "Anthem Henderson",
    ],
  }),
};

const communities = [
  {
    name: "Sun City Anthem",
    slug: "sun-city-anthem",
    location: "Anthem Henderson",
    ageRequirement: "55+ (at least one resident)",
    hoaFees: "Call for live dues",
    priceRange: "Call for live comps",
    homes: "7,000+ homes",
    amenities: ["2 golf courses", "64K sf clubhouse", "80+ clubs", "Pools"],
    highlights: [
      "Anthem master-plan 55+ resort scale",
      "Floor-plan comps drive pricing",
      "McCullough foothill views",
      "Dual-path compare with Solera",
    ],
    description:
      "Del Webb resort scale inside Anthem — start here for club density, golf adjacency, and Anthem floor-plan inventory.",
    color: "green",
  },
  {
    name: "Solera at Anthem",
    slug: "solera-anthem",
    location: "Anthem Henderson",
    ageRequirement: "55+ (all residents)",
    hoaFees: "Call for live dues",
    priceRange: "Call for live comps",
    homes: "1,200+ homes",
    amenities: ["Guard-gated", "Clubhouse", "Fitness", "Tennis"],
    highlights: [
      "Guard-gated Anthem 55+",
      "Smaller community scale",
      "Own dues and inventory rhythm",
      "Side-by-side tours vs SCA",
    ],
    description:
      "Smaller guard-gated 55+ alternative inside Anthem — compare dues, amenities, and floor plans against Sun City Anthem.",
    color: "teal",
  },
  {
    name: "Terra Bella",
    slug: "terra-bella",
    location: "Anthem Henderson",
    ageRequirement: "55+",
    hoaFees: "Call for live dues",
    priceRange: "Call for live comps",
    homes: "Condo buildings",
    amenities: ["Elevators", "Clubhouse", "Pool", "Fitness"],
    highlights: [
      "Anthem Community Council member",
      "Elevator-served condominiums",
      "Lock-and-leave living",
      "Compare with SCA & Solera",
    ],
    description:
      "55+ elevator-served condominiums inside Anthem — the lock-and-leave path when buyers want less exterior maintenance than a house.",
    color: "teal",
  },
  {
    name: "Sun City Summerlin",
    slug: "sun-city-summerlin",
    location: "Summerlin (compare)",
    ageRequirement: "55+ (at least one resident)",
    hoaFees: "$155-$195/month",
    priceRange: "$320,000 - $850,000",
    homes: "7,700+ homes",
    amenities: ["3 golf courses", "4 rec centers", "100+ clubs", "Pools"],
    highlights: [
      "Valley compare set — not Anthem",
      "3 championship golf courses",
      "4 recreation centers with pools",
      "Use only after Anthem dual-path",
    ],
    description:
      "Large Summerlin 55+ option used as a compare set after you map Sun City Anthem vs Solera.",
    color: "amber",
  },
  {
    name: "Sun City Aliante",
    slug: "sun-city-aliante",
    location: "North Las Vegas (compare)",
    ageRequirement: "55+ (at least one resident)",
    hoaFees: "$140-$175/month",
    priceRange: "$280,000 - $550,000",
    homes: "2,800+ homes",
    amenities: ["Golf course", "Fitness center", "Pools", "Tennis"],
    highlights: [
      "Value Sun City compare option",
      "18-hole championship golf course",
      "Aliante Casino nearby",
      "Easy freeway access",
    ],
    description:
      "More affordable Sun City compare inventory when Anthem pricing stretches the budget.",
    color: "blue",
  },
  {
    name: "Del Webb at Lake Las Vegas",
    slug: "del-webb-lake-las-vegas",
    location: "Henderson (Lake Las Vegas)",
    ageRequirement: "55+ (at least one resident)",
    hoaFees: "$200-$280/month",
    priceRange: "$400,000 - $900,000",
    homes: "1,800+ homes",
    amenities: ["Lake access", "Resort pools", "Fitness", "Pickleball"],
    highlights: [
      "Lakefront and mountain views",
      "Resort-style amenities",
      "Newer construction (2016+)",
      "Del Webb lifestyle programming",
    ],
    description:
      "Henderson Del Webb compare path with lake setting — after Anthem dual-path matching.",
    color: "blue",
  },
  {
    name: "Heritage at Stonebridge",
    slug: "heritage-stonebridge",
    location: "Summerlin (compare)",
    ageRequirement: "55+ (at least one resident)",
    hoaFees: "$175-$220/month",
    priceRange: "$400,000 - $750,000",
    homes: "1,100+ homes",
    amenities: ["Clubhouse", "Pool & spa", "Fitness", "Social clubs"],
    highlights: [
      "Boutique Summerlin 55+",
      "Guard-gated",
      "Intimate community size",
      "Near Downtown Summerlin",
    ],
    description:
      "Boutique Summerlin 55+ compare option for buyers who want guard-gated scale smaller than SCA.",
    color: "purple",
  },
  {
    name: "Trilogy at Summerlin",
    slug: "trilogy-summerlin",
    location: "Summerlin (compare)",
    ageRequirement: "55+ (at least one resident)",
    hoaFees: "$250-$350/month",
    priceRange: "$500,000 - $1,100,000",
    homes: "800+ homes",
    amenities: ["Farm-to-table dining", "Spa", "Fitness", "Resort pool"],
    highlights: [
      "Luxury resort-style living",
      "On-site dining",
      "Spa and wellness",
      "Contemporary designs",
    ],
    description:
      "Luxury Summerlin 55+ compare set for buyers weighing resort amenities against Anthem Country Club / SCA.",
    color: "rose",
  },
  {
    name: "Siena",
    slug: null, // No dedicated page yet
    location: "Summerlin (compare)",
    ageRequirement: "55+ (at least one resident)",
    hoaFees: "$140-$180/month",
    priceRange: "$280,000 - $550,000",
    homes: "2,300+ homes",
    amenities: ["Golf course", "Pools", "Fitness", "Social clubs"],
    highlights: [
      "Value Summerlin 55+ compare",
      "18-hole golf course",
      "1990s community",
      "Use after Anthem dual-path",
    ],
    description:
      "Accessible Summerlin 55+ pricing as a compare set — not a substitute for Anthem village matching.",
    color: "slate",
  },
];

const lifestyleBenefits = [
  {
    icon: HomeIcon,
    title: "Low-Maintenance Living",
    description:
      "Exterior maintenance handled by HOA. Spend time enjoying life, not maintaining your home.",
  },
  {
    icon: Star,
    title: "Resort-Style Amenities",
    description:
      "Golf courses, pools, fitness centers, spas, and clubhouses rivaling luxury resorts.",
  },
  {
    icon: Calendar,
    title: "Active Social Calendar",
    description:
      "100+ clubs, organized travel, classes, events, and built-in community of like-minded neighbors.",
  },
  {
    icon: Shield,
    title: "Gated Security",
    description:
      "Many communities offer guard-gated entries for added peace of mind and privacy.",
  },
  {
    icon: DollarSign,
    title: "Nevada Tax Advantages",
    description:
      "No state income tax means more money in your pocket. Social Security, pensions, and investments tax-free.",
  },
  {
    icon: Sun,
    title: "300+ Days of Sunshine",
    description:
      "Perfect weather for golf, hiking, and outdoor activities year-round.",
  },
];

export default function FiftyFiveCommunitiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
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
              <Link href="/services" className="hover:text-blue-600">
                Services
              </Link>
              {" / "}
              <span className="text-slate-900">55+ Communities</span>
            </nav>
          </div>

          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sun className="h-4 w-4 mr-2" />
              Active Adult Living Specialist
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Anthem 55+ Dual-Path: Sun City Anthem vs Solera
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8">
              Start with Anthem Henderson&apos;s two 55+ villages, then compare
              nearby Del Webb options —
              <br className="hidden md:block" />
              <strong>Dr. Jan maps floor plans, dues, and private tours</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025000453"
                className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-0453
              </a>
              <a
                href="http://drjanduffy.realscout.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-slate-100 text-slate-900 px-8 py-4 rounded-md font-bold text-lg hover:bg-slate-200 transition-colors"
              >
                Explore Communities
                <ArrowRight className="h-5 w-5 ml-2" />
              </a>
            </div>
          </div>

          {/* Quick Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Anthem 55+ Dual-Path Snapshot
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-400 mb-1">
                  7,000+
                </div>
                <div className="text-slate-300 text-sm">
                  Sun City Anthem Homes
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  Solera
                </div>
                <div className="text-slate-300 text-sm">Guard-Gated 55+</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">Live</div>
                <div className="text-slate-300 text-sm">Floor-Plan Comps</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  Dual
                </div>
                <div className="text-slate-300 text-sm">Path Tours</div>
              </div>
            </div>
          </section>

          {/* California Relocator Section */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 rounded-r-xl p-8">
              <div className="flex items-start">
                <Palmtree className="h-10 w-10 text-amber-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    Relocating from California?
                  </h3>
                  <p className="text-lg text-slate-700 mb-4">
                    Many of our 55+ buyers are relocating from California—and
                    for good reason.{" "}
                    <strong>Enjoy more home for your money</strong> with no
                    state income tax, lower property taxes, and a cost of living
                    that stretches your retirement dollars further.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">
                        0%
                      </div>
                      <div className="text-sm text-slate-600">
                        State Income Tax
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">
                        50-60%
                      </div>
                      <div className="text-sm text-slate-600">
                        Less Than CA Prices
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">
                        45 min
                      </div>
                      <div className="text-sm text-slate-600">
                        Flight to See Family
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 italic">
                    Sell your California home, buy a larger home in Las Vegas
                    with cash to spare, and enjoy your retirement tax-free.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Lifestyle Benefits */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Why Active Adults Choose Las Vegas
            </h2>
            <p className="text-lg text-slate-600 text-center mb-8 max-w-3xl mx-auto">
              Beyond the world-class amenities, Las Vegas 55+ communities offer
              a lifestyle that's hard to match anywhere else.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lifestyleBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <benefit.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Age Requirements */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <div className="flex items-start">
                <Users className="h-8 w-8 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Understanding 55+ Age Requirements
                  </h3>
                  <div className="text-slate-700 space-y-3">
                    <p>
                      <strong>Federal HOPA Guidelines:</strong> At least 80% of
                      occupied units must have one resident 55 or older. The
                      remaining 20% can include younger residents, though
                      individual communities may be more restrictive.
                    </p>
                    <p>
                      <strong>Spouse/Partner Rules:</strong> Most communities
                      allow a spouse or partner under 55 to reside with a
                      qualifying resident. Minimum ages for non-qualifying
                      residents vary (often 40-45 minimum).
                    </p>
                    <p className="text-blue-800 font-medium">
                      Each community has specific rules. Dr. Jan Duffy provides
                      detailed guidance on requirements for any community you're
                      considering.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Communities Grid */}
          <section id="communities" className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Anthem 55+ First — Then Valley Compare
            </h2>
            <p className="text-lg text-slate-600 text-center mb-8">
              Start with Sun City Anthem and Solera. Other Del Webb / Summerlin
              communities stay as compare sets.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {communities.map((community) => (
                <div
                  key={community.name}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="bg-slate-900 text-white p-6">
                    <h3 className="text-xl font-bold mb-1">{community.name}</h3>
                    <div className="flex items-center text-slate-300 text-sm">
                      <MapPin className="h-4 w-4 mr-1" />
                      {community.location}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-600 mb-4">
                      {community.description}
                    </p>

                    {/* Key Amenities */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {community.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          Starting Price
                        </div>
                        <div className="font-bold text-slate-900">
                          {community.priceRange.split(" - ")[0]}+
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          HOA Fees
                        </div>
                        <div className="font-bold text-slate-900">
                          {community.hoaFees}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          Age Requirement
                        </div>
                        <div className="font-bold text-slate-900 text-sm">
                          {community.ageRequirement}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          Community Size
                        </div>
                        <div className="font-bold text-slate-900">
                          {community.homes}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4">
                      <div className="text-xs text-slate-500 uppercase tracking-wide mb-2">
                        Highlights
                      </div>
                      <ul className="space-y-1 mb-4">
                        {community.highlights.slice(0, 3).map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start text-sm text-slate-600"
                          >
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {community.slug ? (
                      <Link
                        href={`/55-plus-communities/${community.slug}`}
                        className="block text-center bg-blue-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-blue-700 transition-colors"
                      >
                        View Homes in {community.name.split(" at ")[0]} →
                      </Link>
                    ) : (
                      <a
                        href="tel:+17025000453"
                        className="block text-center bg-slate-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-slate-700 transition-colors"
                      >
                        Call for {community.name} Info
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Amenities Overview */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              What 55+ Community Amenities Include
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Dumbbell className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Fitness & Recreation
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• State-of-the-art fitness centers</li>
                  <li>• Indoor & outdoor pools</li>
                  <li>• Tennis & pickleball courts</li>
                  <li>• Golf courses (many communities)</li>
                  <li>• Walking/biking trails</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Social & Activities
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• 100+ clubs in larger communities</li>
                  <li>• Organized travel groups</li>
                  <li>• Classes (art, dance, computers)</li>
                  <li>• Card rooms & game nights</li>
                  <li>• Community events & parties</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Convenience & Security
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Guard-gated entries (many)</li>
                  <li>• Exterior maintenance included</li>
                  <li>• On-site restaurants (select)</li>
                  <li>• Healthcare facilities nearby</li>
                  <li>• Concierge services (luxury)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Buying in a 55+ community involves considerations beyond a
                typical purchase. You need to understand HOA rules, age
                verification processes, and how the community fits your
                lifestyle. As a REALTOR® specializing in active adult
                communities, I guide clients through every step—from touring
                amenities to reviewing HOA documents. Many clients are
                relocating from California, and they rely on my local knowledge
                to make confident decisions."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              55+ Community Buying FAQs
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: "What are the age requirements for Anthem 55+ communities?",
                  a: "Sun City Anthem typically requires at least one resident 55+ (HOPA 80% standard). Solera at Anthem is stricter — all residents 55+. Policies can change; Dr. Jan confirms the current occupancy rule for the village before you tour or offer.",
                },
                {
                  q: "Should I choose Sun City Anthem or Solera at Anthem?",
                  a: "Sun City Anthem is Del Webb resort scale (7,000+ homes) with more clubs and golf adjacency options. Solera is a smaller guard-gated 55+ alternative with its own dues and inventory rhythm. Dr. Jan runs side-by-side tours so you compare floor plans, dues, and lifestyle before you offer.",
                },
                {
                  q: "What do HOA fees cover in Anthem 55+ communities?",
                  a: "Anthem 55+ dues typically cover clubhouse access, pools, fitness, activities, landscaping, and exterior maintenance depending on the community. Golf memberships are often separate. Ask for live dues by village — Solera and Sun City Anthem are not interchangeable.",
                },
                {
                  q: "Can I buy in an Anthem 55+ community if I'm under 55?",
                  a: "Usually no for occupancy. Exceptions can include becoming 55 by close of escrow, or investor purchases occupied by 55+ residents — subject to each community's rules. Solera's all-residents-55+ rule is stricter than Sun City Anthem. Dr. Jan confirms eligibility before you write.",
                },
                {
                  q: "Can grandchildren visit or stay in Anthem 55+ communities?",
                  a: "Most Anthem 55+ communities allow guests of any age for temporary stays (often 30–90 days per year). Children cannot be permanent residents. Dr. Jan reviews the guest policy for the specific village you are considering.",
                },
                {
                  q: "Why do California retirees move into Anthem 55+?",
                  a: "Nevada has no state income tax, and Anthem 55+ pricing often stretches California equity further than coastal metros. Many relocators compare Sun City Anthem and Solera remotely first, then fly in for private dual-path tours with Dr. Jan.",
                },
              ].map((faq) => (
                <div
                  key={faq.q}
                  className="bg-white border border-slate-200 rounded-lg p-6"
                >
                  <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                    <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                    {faq.q}
                  </h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Why Dr. Jan Duffy */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Why Choose Dr. Jan Duffy for 55+ Communities?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                  <Heart className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Specialized Expertise
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Dr. Jan understands the unique needs of 55+ buyers—from age
                    verification processes to evaluating HOA reserves and
                    understanding community rules.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Relocation Support
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Many 55+ buyers relocate from out of state. Dr. Jan offers
                    referrals, virtual tours and detailed community information.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                  <Shield className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Trusted Guidance
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Licensed since 2008 with Anthem village expertise — floor
                    plans, dues, and gate logistics that valley-generic agents
                    miss.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    No-Pressure Approach
                  </h3>
                  <p className="text-slate-600 text-sm">
                    55+ buyers often take time to decide. Dr. Jan provides
                    information and guidance without pressure, letting you move
                    at your own pace.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let's Find Your Ideal Lifestyle Match
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Ready to compare Sun City Anthem and Solera side by side? Call Dr.
              Jan Duffy for a free Anthem 55+ dual-path consult.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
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
                Request Information
              </Link>
            </div>
            <p className="text-blue-200 text-lg">
              Here to make your transition smooth, Dr. Jan{" "}
              <span role="img" aria-label="sunshine">
                ☀️
              </span>
            </p>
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
