import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Clock,
  Home as HomeIcon,
  MapPin,
  Phone,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import AnthemFaqAccordion from "@/components/sections/AnthemFaqAccordion";
import OpenChatButton from "@/components/chat/OpenChatButton";
import { getFaqsForDomain } from "@/lib/faq-config";
import { createPageMetadata } from "@/lib/page-seo";
import { siteConfig } from "@/lib/site-config";
import { GBP_ADDRESS_FULL } from "@/lib/gbp-nap";
import GbpMapEmbed from "@/components/shared/GbpMapEmbed";

export const metadata = createPageMetadata("/");

const REALSCOUT_AGENT_ID = "QWdlbnQtMjI1MDUw";

const snapshot = [
  {
    icon: TrendingUp,
    label: "Anthem Master Plan",
    value: "4,775 acres",
    note: "McCullough foothills",
  },
  {
    icon: HomeIcon,
    label: "Anthem Homes",
    value: "14,000+",
    note: "Six sub-communities",
  },
  {
    icon: Clock,
    label: "Sun City Anthem",
    value: "7,000+",
    note: "55+ Del Webb homes",
  },
  {
    icon: BarChart3,
    label: "Anthem Pricing",
    value: "Live comps",
    note: "By floor plan & lot",
  },
];

/** Realtor services that are unique to working Anthem Henderson — not generic valley brokerage. */
const anthemServices = [
  {
    title: "Anthem village matching",
    body: "Map your lifestyle to the right village first — Sun City Anthem, Solera, Country Club, Highlands, Coventry, or Terra Bella — before you tour a single address.",
    href: "/neighborhoods",
    image: "/images/neighborhoods/anthem-highlands-h3.jpg",
    imageAlt:
      "Anthem Highlands foothill homes overlooking the Henderson valley",
  },
  {
    title: "Floor-plan & lot-position comps",
    body: "Anthem prices swing by elevation, golf adjacency, cul-de-sac vs thoroughfare, and floor-plan premiums. Dr. Jan pulls live comps the way Anthem buyers actually bid.",
    href: "/home-valuation",
    image: "/images/services/anthem-realtor-services-h3.jpg",
    imageAlt:
      "Private Anthem Henderson realtor consultation with floor plans and community map",
  },
  {
    title: "55+ dual-path: Sun City Anthem vs Solera",
    body: "Side-by-side tours of Del Webb’s resort-scale Sun City Anthem and smaller guard-gated Solera — amenities, monthly dues, and which floor plans move fastest.",
    href: "/55-plus-communities/sun-city-anthem",
    image: "/images/neighborhoods/anthem-55plus-h3.jpg",
    imageAlt:
      "Sun City Anthem style recreation center and pool terrace in Henderson Nevada",
  },
  {
    title: "Country Club access & offer strategy",
    body: "Coordinate guard-gated Anthem Country Club showings, decode membership options, and structure offers on custom and semi-custom estates without guessing at dues.",
    href: "/luxury-homes",
    image: "/images/neighborhoods/anthem-country-club-h2.jpg",
    imageAlt:
      "Anthem Country Club golf fairway and luxury estate homes at golden hour",
  },
];

const exploreAnthemLinks = [
  { href: "/listings", label: "Anthem homes for sale (live MLS)" },
  { href: "/neighborhoods", label: "Anthem neighborhoods guide" },
  {
    href: "/55-plus-communities/sun-city-anthem",
    label: "Sun City Anthem homes for sale",
  },
  {
    href: "/55-plus-communities/solera-anthem",
    label: "Solera at Anthem homes for sale",
  },
  { href: "/luxury-homes", label: "Anthem Country Club & luxury listings" },
  { href: "/55-plus-communities", label: "All 55+ communities" },
  { href: "/home-valuation", label: "Free Anthem home valuation" },
  { href: "/sellers", label: "Sell your Anthem Henderson home" },
  { href: "/buyers", label: "Buyer representation in Anthem" },
  { href: "/faq", label: "Anthem FAQ" },
  { href: "/about", label: "About Dr. Jan Duffy" },
  { href: "/market-report", label: "Anthem market report" },
];

const exploreAnthemItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteConfig.url}#/explore-anthem`,
  name: "Explore Anthem Henderson",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  itemListElement: exploreAnthemLinks.map((link, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: link.label,
    url: `${siteConfig.url}${link.href}`,
  })),
};

export default function Home() {
  const faqs = getFaqsForDomain("community", "anthemhenderson.com");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(exploreAnthemItemListSchema),
        }}
      />
      <div className="flex min-h-dvh flex-col">
        <Navbar />
        <main className="flex-1">
          {/* H1 hero — Anthem exclusive */}
          <section
            className="relative w-full overflow-hidden bg-background"
            aria-label="Hero"
          >
            <div className="absolute inset-0">
              <Image
                src="/images/hero/anthem-henderson-hero-h1.jpg"
                alt="Anthem Henderson foothill homes with McCullough Range mountain views at golden hour"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/35"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"
              />
            </div>

            <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
              <p className="motion-fade-up mb-3 text-sm font-semibold tracking-tight text-primary sm:text-base">
                Anthem Henderson | Homes By Dr. Jan Duffy
              </p>
              <h1 className="motion-fade-up motion-delay-1 max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Anthem Henderson Homes — Bought and Sold with Local Village
                Expertise
              </h1>
              <p
                data-speakable
                className="motion-fade-up motion-delay-2 mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg"
              >
                Anthem focus: Sun City Anthem, Solera, Country Club, Highlands,
                Coventry, and Terra Bella. Live floor-plan comps, gate access,
                and private showings — not generic valley listings.
              </p>
              <div className="motion-fade-up motion-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#listings"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  View Anthem Listings
                </a>
                <a
                  href="tel:+17025000453"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/40 bg-black/20 px-4 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call (702) 500-0453
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-white/40 bg-black/20 px-4 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  Book a consult
                </Link>
              </div>
              <p className="mt-4">
                <OpenChatButton className="inline-flex h-9 items-center justify-center rounded-lg px-3 text-xs font-medium text-white/80 underline-offset-2 hover:text-white hover:underline" />
              </p>
              <p className="mt-5 inline-flex items-start gap-2 text-xs text-white/70">
                <MapPin
                  className="mt-0.5 h-3 w-3 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>Anthem, Henderson NV · {GBP_ADDRESS_FULL}</span>
              </p>
            </div>
          </section>

          {/* H2 — Live Anthem MLS */}
          <section
            id="listings"
            aria-labelledby="office-listings-heading"
            className="w-full border-b border-border bg-background"
          >
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <div className="mb-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                <div className="max-w-2xl">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Live Anthem MLS
                  </p>
                  <h2
                    id="office-listings-heading"
                    className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                  >
                    Current Homes for Sale Inside Anthem Henderson
                  </h2>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    Inventory updates throughout the day. Ask Dr. Jan to filter
                    by Anthem village, floor plan, elevation, and HOA tier
                    before you write.
                  </p>
                </div>
                <div className="relative hidden aspect-[16/10] overflow-hidden rounded-xl border border-border lg:block">
                  <Image
                    src="/images/neighborhoods/anthem-listings-h2.jpg"
                    alt="Anthem Henderson residential street with tile-roof homes and desert landscaping"
                    fill
                    sizes="(max-width: 1024px) 0vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div
                className="realscout-office-listings-host min-h-[320px] w-full"
                dangerouslySetInnerHTML={{
                  __html: `<realscout-office-listings agent-encoded-id="${REALSCOUT_AGENT_ID}" sort-order="NEWEST" listing-status="For Sale" property-types=",SFR,MF,TC"></realscout-office-listings>`,
                }}
              />
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                Listing information is provided by RealScout and the Las Vegas
                REALTORS® MLS and is believed accurate but not guaranteed. All
                information should be independently verified. Equal Housing
                Opportunity.
              </p>
            </div>
          </section>

          {/* Snapshot */}
          <section
            aria-label="Anthem Henderson community snapshot"
            className="w-full border-b border-border bg-card/40"
          >
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Anthem Henderson Snapshot
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {snapshot.map(({ icon: Icon, label, value, note }) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <div className="flex items-center gap-1.5 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {label}
                      </span>
                    </div>
                    <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {value}
                    </p>
                    <p className="text-xs text-muted-foreground">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* H2 guide + H3 villages */}
          <section
            aria-label="Anthem Henderson guide"
            className="w-full border-b border-border bg-background"
          >
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
              <div className="flex flex-col gap-10 lg:flex-row lg:gap-14">
                <article className="min-w-0 flex-1">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Why Anthem Henderson Buyers Work With an Anthem Specialist
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    Anthem is Henderson&apos;s largest master plan — about 4,775
                    acres on the McCullough Range foothills with 14,000+ homes.
                    Pricing and lifestyle change by village. A valley-general
                    agent misses the HOA tiers, gate logistics, and floor-plan
                    premiums that decide Anthem deals.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    Dr. Jan Duffy pulls live Anthem comps by floor plan, lot
                    position, and upgrades — then schedules private showings on
                    your timeline. Anthem streets. Anthem HOAs. Anthem numbers.
                  </p>

                  <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-border">
                    <Image
                      src="/images/neighborhoods/anthem-country-club-h2.jpg"
                      alt="Guard-gated Anthem Country Club golf course and estate homes in Henderson"
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </div>

                  <h3 className="mt-10 text-xl font-semibold text-foreground">
                    Anthem sub-community map
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Link
                      href="/55-plus-communities/sun-city-anthem"
                      className="relative overflow-hidden rounded-xl border border-border transition-colors hover:border-primary"
                    >
                      <div className="relative aspect-[16/10]">
                        <Image
                          src="/images/neighborhoods/anthem-55plus-h3.jpg"
                          alt="55+ recreation amenities at Sun City Anthem in Henderson Nevada"
                          fill
                          sizes="(max-width: 640px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-sm font-semibold text-foreground">
                          Sun City Anthem
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          Del Webb 55+ at resort scale (7,000+ homes), multiple
                          recreation centers, golf, pickleball, and clubs.
                        </p>
                      </div>
                    </Link>
                    <Link
                      href="/neighborhoods/anthem-highlands"
                      className="relative overflow-hidden rounded-xl border border-border transition-colors hover:border-primary"
                    >
                      <div className="relative aspect-[16/10]">
                        <Image
                          src="/images/neighborhoods/anthem-highlands-h3.jpg"
                          alt="Anthem Highlands foothill neighborhood with McCullough Range views"
                          fill
                          sizes="(max-width: 640px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-sm font-semibold text-foreground">
                          Anthem Highlands
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          Foothill single-family streets with valley and ridge
                          views; compare{" "}
                          <span className="font-medium text-foreground">
                            Coventry
                          </span>{" "}
                          and{" "}
                          <span className="font-medium text-foreground">
                            Madeira Canyon
                          </span>{" "}
                          next.
                        </p>
                      </div>
                    </Link>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    <Link
                      href="/neighborhoods/anthem-coventry"
                      className="font-semibold text-foreground underline-offset-2 hover:underline"
                    >
                      Anthem Coventry
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/neighborhoods/madeira-canyon"
                      className="font-semibold text-foreground underline-offset-2 hover:underline"
                    >
                      Madeira Canyon
                    </Link>{" "}
                    — foothill move-up streets in Anthem, and trail-adjacent
                    options right next door.{" "}
                    <Link
                      href="/55-plus-communities/solera-anthem"
                      className="font-semibold text-foreground underline-offset-2 hover:underline"
                    >
                      Solera at Anthem
                    </Link>{" "}
                    — smaller guard-gated 55+ alternative with a more intimate
                    clubhouse set.{" "}
                    <Link
                      href="/neighborhoods/anthem-country-club"
                      className="font-semibold text-foreground underline-offset-2 hover:underline"
                    >
                      Anthem Country Club
                    </Link>{" "}
                    — 24/7 guard-gated luxury golf with custom and semi-custom
                    estates.
                  </p>

                  <h3 className="mt-10 text-xl font-semibold text-foreground">
                    Realtor services unique to Anthem Henderson
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    These are not generic brokerage add-ons — they only matter
                    if you buy or sell inside this master plan.
                  </p>
                  <ul className="mt-6 grid gap-5" role="list">
                    {anthemServices.map((service) => (
                      <li key={service.title}>
                        <Link
                          href={service.href}
                          className="group grid overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40 sm:grid-cols-[180px_1fr]"
                        >
                          <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[120px]">
                            <Image
                              src={service.image}
                              alt={service.imageAlt}
                              fill
                              sizes="(max-width: 640px) 100vw, 180px"
                              className="object-cover transition duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="p-4 sm:p-5">
                            <p className="text-sm font-semibold text-foreground">
                              {service.title}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                              {service.body}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-10 text-xl font-semibold text-foreground">
                    Explore Anthem
                  </h3>
                  <ul
                    className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2"
                    role="list"
                  >
                    <li>
                      <Link
                        href="/listings"
                        className="text-primary hover:underline"
                      >
                        Anthem homes for sale (live MLS)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/neighborhoods"
                        className="text-primary hover:underline"
                      >
                        Anthem neighborhoods guide
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/55-plus-communities/sun-city-anthem"
                        className="text-primary hover:underline"
                      >
                        Sun City Anthem homes for sale
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/55-plus-communities/solera-anthem"
                        className="text-primary hover:underline"
                      >
                        Solera at Anthem homes for sale
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/luxury-homes"
                        className="text-primary hover:underline"
                      >
                        Anthem Country Club &amp; luxury listings
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/55-plus-communities"
                        className="text-primary hover:underline"
                      >
                        All 55+ communities
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/home-valuation"
                        className="text-primary hover:underline"
                      >
                        Free Anthem home valuation
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/sellers"
                        className="text-primary hover:underline"
                      >
                        Sell your Anthem Henderson home
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/buyers"
                        className="text-primary hover:underline"
                      >
                        Buyer representation in Anthem
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/faq"
                        className="text-primary hover:underline"
                      >
                        Anthem FAQ
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/about"
                        className="text-primary hover:underline"
                      >
                        About Dr. Jan Duffy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/market-report"
                        className="text-primary hover:underline"
                      >
                        Anthem market report
                      </Link>
                    </li>
                  </ul>

                  <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
                    Community size and amenity facts compiled from public Anthem
                    / Sun City Anthem sources; pricing changes monthly. Contact
                    Dr. Jan Duffy for a current comparative market analysis and
                    live listing search.
                  </p>
                </article>

                <aside className="w-full shrink-0 lg:w-72 xl:w-80">
                  <div className="lg:sticky lg:top-24">
                    <div className="flex flex-col gap-4 overflow-hidden rounded-xl border border-border bg-card py-4 text-sm text-card-foreground shadow-none">
                      <div className="px-4 pb-0">
                        <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-[3px] border-primary shadow-sm">
                          <Image
                            src="/images/agent/dr-jan-duffy.jpg"
                            alt="Dr. Jan Duffy, Anthem Henderson REALTOR®"
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        </div>
                        <div className="mt-3 text-center">
                          <p className="text-base font-semibold text-foreground">
                            Dr. Jan Duffy
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                            Anthem Henderson REALTOR®
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Village matching · Live comps · Private tours
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-col gap-3 px-4">
                        <div className="h-px w-full bg-border" />
                        <a
                          href="tel:+17025000453"
                          className="flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
                        >
                          <Phone
                            className="h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          (702) 500-0453
                        </a>
                        <a
                          href="tel:+17025000453"
                          className="mt-1 inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                          Call for Anthem comps
                        </a>
                        <OpenChatButton className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-border px-3 text-sm font-medium text-foreground transition hover:border-primary/40" />
                        <p className="text-center text-xs text-muted-foreground">
                          Free Anthem consult · No obligation
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 rounded-lg border border-border bg-card p-4 text-center">
                      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        Anthem Henderson concierge
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Village-first guidance, live comps, and private tour
                        planning
                      </p>
                      <div className="mt-3 flex flex-wrap justify-center gap-2">
                        <a
                          href="tel:+17025000453"
                          className="rounded-md border border-border px-2.5 py-1 text-xs text-foreground transition-colors hover:border-primary/40"
                        >
                          Call
                        </a>
                        <a
                          href="https://www.google.com/search?q=Dr+Jan+Duffy+reviews+Anthem+Henderson"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-border px-2.5 py-1 text-xs text-foreground transition-colors hover:border-primary/40"
                        >
                          Google Reviews
                        </a>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          {/* Concierge band */}
          <section
            aria-labelledby="concierge-heading"
            className="relative w-full overflow-hidden border-b border-border"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(249,143,58,0.18),_transparent_55%),linear-gradient(135deg,#1a1410_0%,#100c09_55%,#1c1713_100%)]"
            />
            <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 sm:py-16 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Anthem Concierge
                </p>
                <h2
                  id="concierge-heading"
                  className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Private Anthem guidance — village first, then the address
                </h2>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Chat asks which Anthem village fits. Dr. Jan follows with live
                  comps and a private tour plan. One number: (702) 500-0453.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <OpenChatButton className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90" />
                <a
                  href="tel:+17025000453"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card/60 px-5 text-sm font-medium text-foreground transition hover:border-primary/40"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call now
                </a>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section
            aria-labelledby="faq-heading"
            className="w-full border-b border-border bg-card/40"
          >
            <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
              <div className="mb-10 text-center">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Anthem Questions
                </p>
                <h2
                  id="faq-heading"
                  className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Buying in Anthem Henderson: Frequently Asked Questions
                </h2>
              </div>
              <AnthemFaqAccordion faqs={faqs} />
            </div>
          </section>

          {/* NAP */}
          <section
            aria-label="Contact"
            className="w-full border-b border-border bg-background"
          >
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Contact
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Anthem Henderson | Homes By Dr. Jan Duffy
              </h2>
              <p
                data-speakable
                className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground"
              >
                Anthem Henderson | Homes By Dr. Jan Duffy is the real estate
                agent for Anthem Henderson. Call{" "}
                <a
                  href="tel:+17025000453"
                  className="text-primary hover:underline"
                >
                  (702) 500-0453
                </a>
                . The office is {GBP_ADDRESS_FULL}. Regular hours are Sunday
                through Saturday, 8:00 AM-8:00 PM. Special hours: Dec 31, 2026
                and Jan 1, 2027, closed.{" "}
                <Link
                  href="/google-business"
                  className="text-primary hover:underline"
                >
                  Google Business Profile
                </Link>
                .
              </p>
              <GbpMapEmbed className="mt-6 max-w-3xl" />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
