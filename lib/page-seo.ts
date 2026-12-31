/**
 * Anthem Henderson page SEO / GEO / AEO registry
 * Single source for titles, descriptions, breadcrumbs, FAQs, and JSON-LD builders.
 */

import type { Metadata } from "next";
import { siteConfig, agentInfo, officeInfo } from "@/lib/site-config";
import {
  combineSchemas,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
  type BreadcrumbItem,
  type FAQItem,
} from "@/lib/schema";
import { generateRelatedLinksItemListSchema } from "@/lib/link-strategy";
import { FAQ_DOMAIN_OVERRIDES, FAQ_BY_PAGE_TYPE } from "@/lib/faq-config";
import { gbpFAQs } from "@/lib/gbp-schema";

const BASE_URL = siteConfig.url;
const BRAND = "Anthem Henderson | Homes By Dr. Jan Duffy";
const PHONE = agentInfo.phoneFormatted;

export type PageSeoEntry = {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  breadcrumbs: BreadcrumbItem[];
  faqs?: FAQItem[];
  /** GEO focus phrase for local intent */
  geoFocus?: string;
  /** Direct answer for AEO (shown via data-speakable / FAQ lead) */
  directAnswer?: string;
  /** ISO date for sitemap lastmod and WebPage dateModified */
  lastModified: string;
};

const anthemFaqs =
  FAQ_DOMAIN_OVERRIDES["anthemhenderson.com"] ?? FAQ_BY_PAGE_TYPE.community;
const buyerFaqs = FAQ_BY_PAGE_TYPE.search;
const sellerFaqs = FAQ_BY_PAGE_TYPE.search;
const plusFaqs = FAQ_BY_PAGE_TYPE["55plus"];
const luxuryFaqs = FAQ_BY_PAGE_TYPE.luxury;

function crumbs(...items: BreadcrumbItem[]): BreadcrumbItem[] {
  return [{ name: "Home", url: "/" }, ...items];
}

function page(
  path: string,
  title: string,
  description: string,
  breadcrumbs: BreadcrumbItem[],
  extras: Partial<PageSeoEntry> = {},
): PageSeoEntry {
  return {
    path,
    title,
    description,
    breadcrumbs,
    faqs: anthemFaqs.slice(0, 4),
    geoFocus: "Anthem Henderson, NV",
    lastModified: extras.lastModified ?? "2026-12-31",
    ...extras,
  };
}

/** Per-route lastmod from the last content commit on that page (YYYY-MM-DD). */
const PAGE_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-31",
  "/about": "2026-12-31",
  "/contact": "2026-12-31",
  "/faq": "2026-12-31",
  "/listings": "2026-12-31",
  "/luxury-homes": "2026-12-31",
  "/home-valuation": "2026-12-31",
  "/new-construction": "2026-12-31",
  "/investment-properties": "2026-12-31",
  "/relocation": "2026-12-31",
  "/services": "2026-12-31",
  "/google-business": "2026-12-31",
  "/office-map": "2026-12-31",
  "/why-berkshire-hathaway": "2026-12-31",
  "/security-policy": "2026-12-31",
  "/site-map": "2026-12-31",
  "/buyers": "2026-12-31",
  "/buyers/california-relocator": "2026-12-31",
  "/buyers/first-time-buyers": "2026-12-31",
  "/buyers/luxury-homes-las-vegas": "2026-12-31",
  "/sellers": "2026-12-31",
  "/sellers/move-up": "2026-12-31",
  "/sellers/downsizing": "2026-12-31",
  "/sellers/divorce-probate": "2026-12-31",
  "/sellers/relocation": "2026-12-31",
  "/market-report": "2026-12-31",
  "/market-update": "2026-12-31",
  "/market-insights": "2026-12-31",
  "/neighborhoods": "2026-12-31",
  "/neighborhoods/henderson": "2026-12-31",
  "/neighborhoods/summerlin": "2026-12-31",
  "/neighborhoods/green-valley": "2026-12-31",
  "/neighborhoods/the-ridges": "2026-12-31",
  "/neighborhoods/southern-highlands": "2026-12-31",
  "/neighborhoods/north-las-vegas": "2026-12-31",
  "/neighborhoods/skye-canyon": "2026-12-31",
  "/neighborhoods/centennial-hills": "2026-12-31",
  "/neighborhoods/mountains-edge": "2026-12-31",
  "/neighborhoods/inspirada": "2026-12-31",
  "/neighborhoods/anthem-highlands": "2026-12-31",
  "/neighborhoods/anthem-country-club": "2026-12-31",
  "/neighborhoods/anthem-coventry": "2026-12-31",
  "/neighborhoods/madeira-canyon": "2026-12-31",
  "/55-plus-communities": "2026-12-31",
  "/55-plus-communities/sun-city-anthem": "2026-12-31",
  "/55-plus-communities/solera-anthem": "2026-12-31",
  "/55-plus-communities/terra-bella": "2026-12-31",
  "/55-plus-communities/sun-city-summerlin": "2026-12-31",
  "/55-plus-communities/del-webb-lake-las-vegas": "2026-12-31",
  "/55-plus-communities/heritage-stonebridge": "2026-12-31",
  "/55-plus-communities/trilogy-summerlin": "2026-12-31",
  "/55-plus-communities/sun-city-aliante": "2026-12-31",
};

/** Full route registry — every public page */
export const PAGE_SEO: Record<string, PageSeoEntry> = {
  "/": page(
    "/",
    "Anthem Henderson Homes for Sale | Village Specialist",
    `Anthem Henderson realtor services — village matching, floor-plan comps, 55+ dual-path tours, and Country Club access. ${BRAND}. Call ${PHONE}.`,
    [{ name: "Home", url: "/" }],
    {
      keywords: [
        "Anthem Henderson homes for sale",
        "Sun City Anthem realtor",
        "Solera at Anthem",
        "Anthem Country Club",
        "Homes By Dr. Jan Duffy",
      ],
      faqs: anthemFaqs,
      directAnswer:
        "Anthem Henderson is a 4,775-acre master plan in Henderson, NV with 14,000+ homes across Sun City Anthem, Solera, Country Club, Highlands, and more. Dr. Jan Duffy specializes in Anthem village matching and live floor-plan comps — call 702-500-0453.",
    },
  ),
  "/about": page(
    "/about",
    "About Dr. Jan Duffy — Anthem Henderson REALTOR®",
    `Meet Dr. Jan Duffy, REALTOR® — Anthem Henderson specialist for buyers and sellers, licensed since 2008 · 35 years in Las Vegas. Call ${PHONE}.`,
    crumbs({ name: "About", url: "/about" }),
    { faqs: anthemFaqs.slice(0, 3) },
  ),
  "/contact": page(
    "/contact",
    "Contact Dr. Jan Duffy — Anthem Henderson Real Estate",
    `Call or text ${PHONE} to buy or sell in Anthem Henderson. ${officeInfo.address.full}.`,
    crumbs({ name: "Contact", url: "/contact" }),
    {
      // Must match visible FAQs on app/contact/page.tsx
      faqs: [
        {
          question: "What should I expect during my first consultation?",
          answer:
            "Your consultation is a no-pressure conversation about your real estate goals. We'll discuss your timeline, budget, preferences, and answer any questions you have about the Anthem Henderson market. Whether you're buying, selling, or exploring options, I'll provide honest guidance tailored to your situation.",
        },
        {
          question: "Do I need to be pre-approved before scheduling a showing?",
          answer:
            "For buyers, having a pre-approval letter strengthens your position, but it's not required for an initial consultation. I can connect you with trusted local lenders during our first meeting if you haven't started the financing process yet.",
        },
        {
          question: "How quickly can you respond to inquiries?",
          answer: `I typically respond to calls, texts, and emails within 2 hours during business hours (${officeInfo.hours.display}, Sunday–Saturday). Special hours: Dec 31, 2026 and Jan 1, 2027, closed. For urgent matters, calling or texting ${PHONE} is the fastest way to reach me.`,
        },
        {
          question: "Do you charge for consultations?",
          answer:
            "No. Initial consultations are always free and without obligation. Whether you're ready to move forward or just exploring your options, there's never any pressure.",
        },
        {
          question: "Where is the Anthem Henderson office?",
          answer:
            "The office is 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. Call (702) 500-0453 before you visit. The Google Business Profile service area is Las Vegas, NV 89044 and Anthem, Henderson, NV 89052.",
        },
        {
          question: "What are the office hours?",
          answer:
            "Regular hours are Sunday through Saturday, 8:00 AM-8:00 PM. Special hours: Dec 31, 2026, New Year's Eve, closed; Jan 1, 2027, New Year's Day, closed. Online appointments are available. Call (702) 500-0453.",
        },
      ],
    },
  ),
  "/faq": page(
    "/faq",
    "Anthem Henderson Real Estate FAQ",
    `Answers about buying and selling in Anthem Henderson — HOAs, Sun City Anthem vs Solera, pricing, and working with Dr. Jan Duffy.`,
    crumbs({ name: "FAQ", url: "/faq" }),
    // Page emits full FAQPage JSON-LD from visible categories — avoid duplicate schema
    { faqs: [] },
  ),
  "/neighborhoods/anthem-highlands": page(
    "/neighborhoods/anthem-highlands",
    "Anthem Highlands Homes for Sale | Henderson Foothills",
    `Anthem Highlands realtor guide — foothill single-family comps, ridge views, and village matching inside Anthem Henderson. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Anthem Highlands", url: "/neighborhoods/anthem-highlands" },
    ),
    {
      keywords: [
        "Anthem Highlands homes",
        "Anthem Henderson foothills",
        "Henderson single family homes",
      ],
      geoFocus: "Anthem Highlands, Henderson NV",
      faqs: [
        {
          question: "Where is Anthem Highlands in Henderson?",
          answer:
            "Anthem Highlands sits inside the Anthem master plan on the McCullough Range foothills in Henderson, NV — south of the Las Vegas Strip and east of the Anthem Country Club golf spine.",
        },
        {
          question: "How do Highlands homes price versus Sun City Anthem?",
          answer:
            "Highlands is non-55+ single-family inventory. Pricing turns on elevation, ridge orientation, lot size, and updates — not Del Webb floor-plan tables. Dr. Jan pulls live street-level comps before you offer.",
        },
        {
          question:
            "Should I compare Highlands with Coventry or Madeira Canyon?",
          answer:
            "Yes. Coventry sits inside Anthem; Madeira Canyon is a separate HOA next door. Each has different HOA maps, trail access, and gated options. Village matching first saves wasted tours.",
        },
      ],
    },
  ),
  "/neighborhoods/anthem-country-club": page(
    "/neighborhoods/anthem-country-club",
    "Anthem Country Club Homes | Guard-Gated Golf Estates",
    `Anthem Country Club homes — guard-gated golf estates, membership-aware offers, and private showings with ${BRAND}. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      {
        name: "Anthem Country Club",
        url: "/neighborhoods/anthem-country-club",
      },
    ),
    {
      keywords: [
        "Anthem Country Club homes",
        "Anthem golf estates",
        "guard gated Henderson luxury",
      ],
      geoFocus: "Anthem Country Club, Henderson NV",
      faqs: [
        {
          question:
            "Do I need a golf membership to buy in Anthem Country Club?",
          answer:
            "No. Homes sell to golf and non-golf buyers. Membership options and dues should still be mapped into your offer budget before you write — Dr. Jan walks that checklist on every ACC tour plan.",
        },
        {
          question:
            "How is Anthem Country Club different from The Ridges or Southern Highlands?",
          answer:
            "ACC sits inside the Anthem Henderson master plan with its own gate, golf spine, and HOA stack. Compare-set tours only help after you know whether you want Anthem village logistics versus a different Henderson or Summerlin luxury node.",
        },
        {
          question: "What drives pricing inside Anthem Country Club?",
          answer:
            "Cul-de-sac premiums, golf adjacency, lot size, renovation level, and membership status. Live comps by street beat published medians.",
        },
      ],
    },
  ),
  "/neighborhoods/anthem-coventry": page(
    "/neighborhoods/anthem-coventry",
    "Anthem Coventry Homes for Sale | Henderson Foothills",
    `Anthem Coventry realtor guide — foothill single-family comps, valley views, and village matching inside Anthem Henderson. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Anthem Coventry", url: "/neighborhoods/anthem-coventry" },
    ),
    {
      keywords: [
        "Anthem Coventry homes",
        "Coventry Anthem Henderson",
        "Henderson foothill homes",
      ],
      geoFocus: "Anthem Coventry, Henderson NV",
      faqs: [
        {
          question: "Where is Anthem Coventry in Henderson?",
          answer:
            "Anthem Coventry is a foothill single-family village inside the Anthem master plan in Henderson, NV — near Highlands and Madeira Canyon on the McCullough Range side of the valley.",
        },
        {
          question: "How does Coventry differ from Anthem Highlands?",
          answer:
            "Both are non-55+ Anthem villages. Street layout, HOA parcel maps, trail access points, and lot premiums differ block by block. Dr. Jan compares live comps by elevation and updates before you tour.",
        },
        {
          question: "Should Coventry buyers also see Madeira Canyon?",
          answer:
            "Yes when you want gated or trail-adjacent options right next to Anthem; Madeira Canyon is a separate HOA outside the master plan. Village matching first keeps weekend tours on streets that match your gate, dues, and view priorities.",
        },
      ],
    },
  ),
  "/neighborhoods/madeira-canyon": page(
    "/neighborhoods/madeira-canyon",
    "Madeira Canyon Homes for Sale | Anthem Henderson",
    `Madeira Canyon realtor guide — trail-adjacent gated options, HOA maps, and live comps next to Anthem Henderson. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Madeira Canyon", url: "/neighborhoods/madeira-canyon" },
    ),
    {
      keywords: [
        "Madeira Canyon homes",
        "Madeira Canyon Anthem",
        "gated Anthem Henderson",
      ],
      geoFocus: "Madeira Canyon, Henderson NV",
      faqs: [
        {
          question: "Is Madeira Canyon part of Anthem Henderson?",
          answer:
            "No. Madeira Canyon is a separate HOA next to Anthem's southern edge in Henderson, NV. It is not one of the six Anthem Community Council members, but buyers often compare it with Anthem Highlands and Coventry.",
        },
        {
          question: "Are Madeira Canyon homes gated?",
          answer:
            "Some sections offer gated access; others do not. Gate status, HOA stack, and trail adjacency should be confirmed on every address before you write — Dr. Jan maps that on the tour plan.",
        },
        {
          question:
            "How should I compare Madeira Canyon with Coventry or Highlands?",
          answer:
            "Start with gate preference, trail access, lot size, and view orientation. Then pull live comps by street. Village matching first saves tours on the wrong parcel.",
        },
      ],
    },
  ),
  "/listings": page(
    "/listings",
    "Anthem Henderson MLS Listings",
    `Live MLS homes for sale serving Anthem Henderson and Henderson NV. Search with ${BRAND}.`,
    crumbs({ name: "Listings", url: "/listings" }),
  ),
  "/buyers": page(
    "/buyers",
    "Buy in Anthem Henderson — Village Matching & Comps",
    `Anthem buyer representation: village matching, floor-plan comps, gate tours, and offer strategy. ${BRAND}. Call ${PHONE}.`,
    crumbs({ name: "Buyers", url: "/buyers" }),
    { faqs: buyerFaqs.slice(0, 4) },
  ),
  "/buyers/california-relocator": page(
    "/buyers/california-relocator",
    "California to Anthem Henderson Relocation",
    `Relocating from California to Anthem Henderson? Dr. Jan Duffy handles tours, comps, and closing. Call ${PHONE}.`,
    crumbs(
      { name: "Buyers", url: "/buyers" },
      { name: "California Relocator", url: "/buyers/california-relocator" },
    ),
    { faqs: FAQ_BY_PAGE_TYPE.lifestyle?.slice(0, 4) ?? buyerFaqs.slice(0, 4) },
  ),
  "/buyers/first-time-buyers": page(
    "/buyers/first-time-buyers",
    "First-Time Buyers in Anthem & Henderson",
    `First-time buyer guidance for Henderson and Anthem — financing paths, comps, and inspection support. Call ${PHONE}.`,
    crumbs(
      { name: "Buyers", url: "/buyers" },
      { name: "First-Time Buyers", url: "/buyers/first-time-buyers" },
    ),
  ),
  "/buyers/luxury-homes-las-vegas": page(
    "/buyers/luxury-homes-las-vegas",
    "Luxury Homes — Anthem Country Club & Henderson",
    `Luxury buyer representation for Anthem Country Club and Henderson estates. Discreet showings. Call ${PHONE}.`,
    crumbs(
      { name: "Buyers", url: "/buyers" },
      { name: "Luxury Homes", url: "/buyers/luxury-homes-las-vegas" },
    ),
    { faqs: luxuryFaqs.slice(0, 4) },
  ),
  "/sellers": page(
    "/sellers",
    "Sell Your Anthem Henderson Home",
    `List and sell in Anthem Henderson with floor-plan pricing and Anthem buyer targeting. ${BRAND}. Call ${PHONE}.`,
    crumbs({ name: "Sellers", url: "/sellers" }),
    { faqs: sellerFaqs.slice(0, 4) },
  ),
  "/sellers/move-up": page(
    "/sellers/move-up",
    "Move-Up Sellers in Anthem Henderson",
    `Sell and buy up within Anthem or Henderson — coordinated timing and comps. Call ${PHONE}.`,
    crumbs(
      { name: "Sellers", url: "/sellers" },
      { name: "Move-Up", url: "/sellers/move-up" },
    ),
  ),
  "/sellers/downsizing": page(
    "/sellers/downsizing",
    "Downsizing to Sun City Anthem or Solera",
    `Downsizing from a larger home into Anthem 55+ communities? Dr. Jan maps Sun City Anthem vs Solera. Call ${PHONE}.`,
    crumbs(
      { name: "Sellers", url: "/sellers" },
      { name: "Downsizing", url: "/sellers/downsizing" },
    ),
    { faqs: plusFaqs.slice(0, 4) },
  ),
  "/sellers/divorce-probate": page(
    "/sellers/divorce-probate",
    "Divorce & Probate Sales — Anthem Henderson",
    `Confidential divorce and probate real estate in Anthem Henderson and Henderson NV. Call ${PHONE}.`,
    crumbs(
      { name: "Sellers", url: "/sellers" },
      { name: "Divorce & Probate", url: "/sellers/divorce-probate" },
    ),
  ),
  "/sellers/relocation": page(
    "/sellers/relocation",
    "Sell & Relocate from Anthem Henderson",
    `Selling your Anthem home for a move out of state? Timeline, pricing, and coordination with Dr. Jan. Call ${PHONE}.`,
    crumbs(
      { name: "Sellers", url: "/sellers" },
      { name: "Relocation", url: "/sellers/relocation" },
    ),
  ),
  "/luxury-homes": page(
    "/luxury-homes",
    "Anthem Country Club & Luxury Homes",
    `Guard-gated Anthem Country Club and Henderson luxury listings. Private tours with Dr. Jan Duffy. Call ${PHONE}.`,
    crumbs({ name: "Luxury Homes", url: "/luxury-homes" }),
    {
      faqs: luxuryFaqs.slice(0, 4),
      geoFocus: "Anthem Country Club, Henderson NV",
    },
  ),
  "/new-construction": page(
    "/new-construction",
    "New Construction Near Anthem Henderson",
    `Buyer representation for new construction near Anthem and Henderson — incentives and contract review. Call ${PHONE}.`,
    crumbs({ name: "New Construction", url: "/new-construction" }),
  ),
  "/investment-properties": page(
    "/investment-properties",
    "Investment Properties — Henderson & Anthem",
    `Investment property guidance in Henderson and the Anthem corridor. ROI analysis with Dr. Jan. Call ${PHONE}.`,
    crumbs({ name: "Investment Properties", url: "/investment-properties" }),
    { faqs: FAQ_BY_PAGE_TYPE.investment?.slice(0, 4) ?? buyerFaqs.slice(0, 4) },
  ),
  "/relocation": page(
    "/relocation",
    "Relocate to Anthem Henderson, NV",
    `Relocation specialist for moves into Anthem Henderson — neighborhood tours and live MLS. Call ${PHONE}.`,
    crumbs({ name: "Relocation", url: "/relocation" }),
  ),
  "/home-valuation": page(
    "/home-valuation",
    "Anthem Henderson Home Valuation",
    `Free Anthem Henderson CMA by floor plan and lot. ${BRAND}. Call ${PHONE}.`,
    crumbs({ name: "Home Valuation", url: "/home-valuation" }),
    {
      faqs: [
        {
          question: "How do I get my Anthem home value?",
          answer: `Call ${PHONE}. Dr. Jan pulls live comps by floor plan, lot position, and upgrades — free, no obligation.`,
        },
        ...anthemFaqs.slice(0, 2),
      ],
    },
  ),
  "/market-report": page(
    "/market-report",
    "Anthem Henderson Market Report",
    `Anthem and Henderson market context — ask Dr. Jan for live sub-community comps. Call ${PHONE}.`,
    crumbs({ name: "Market Report", url: "/market-report" }),
  ),
  "/market-update": page(
    "/market-update",
    "Anthem Henderson Market Update",
    `Current Anthem Henderson market update from Dr. Jan Duffy, REALTOR®.`,
    crumbs({ name: "Market Update", url: "/market-update" }),
  ),
  "/market-insights": page(
    "/market-insights",
    "Anthem & Henderson Market Insights",
    `Local market insights for Anthem Henderson buyers and sellers. Call ${PHONE}.`,
    crumbs({ name: "Market Insights", url: "/market-insights" }),
  ),
  "/services": page(
    "/services",
    "Anthem Henderson Real Estate Services",
    `Buy, sell, 55+, luxury, and valuation services focused on Anthem Henderson. ${BRAND}.`,
    crumbs({ name: "Services", url: "/services" }),
  ),
  "/google-business": page(
    "/google-business",
    "Google Business Profile — Dr. Jan Duffy",
    `Anthem Henderson | Homes By Dr. Jan Duffy. Real estate agent. 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. Call ${PHONE}.`,
    crumbs({ name: "Google Business", url: "/google-business" }),
    { faqs: gbpFAQs },
  ),
  "/office-map": page(
    "/office-map",
    "Office Map — Anthem Henderson",
    `Office map for Anthem Henderson | Homes By Dr. Jan Duffy at 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. Call ${PHONE}.`,
    crumbs({ name: "Office Map", url: "/office-map" }),
    {
      faqs: [
        {
          question: "Where is the office on the map?",
          answer:
            "The office map pins Anthem Henderson | Homes By Dr. Jan Duffy at 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. Call (702) 500-0453. Regular hours are Sunday through Saturday, 8:00 AM-8:00 PM.",
        },
      ],
    },
  ),
  "/why-berkshire-hathaway": page(
    "/why-berkshire-hathaway",
    "Why Work With Dr. Jan Duffy — Anthem",
    `Why work with Dr. Jan Duffy, a Las Vegas REALTOR® licensed since 2008 · 35 years in Las Vegas, for Anthem Henderson. ${BRAND}.`,
    crumbs({ name: "Why Dr. Jan", url: "/why-berkshire-hathaway" }),
  ),
  "/security-policy": page(
    "/security-policy",
    "Security Policy — Anthemhenderson.com",
    `Security and responsible disclosure policy for anthemhenderson.com.`,
    crumbs({ name: "Security Policy", url: "/security-policy" }),
    { faqs: [] },
  ),
  "/neighborhoods": page(
    "/neighborhoods",
    "Anthem Henderson Neighborhoods — Six Villages",
    `Anthem Henderson villages: Sun City Anthem, Solera, Country Club, Highlands, Coventry, Terra Bella. Call ${PHONE}.`,
    crumbs({ name: "Neighborhoods", url: "/neighborhoods" }),
  ),
  "/neighborhoods/henderson": page(
    "/neighborhoods/henderson",
    "Henderson NV Homes — Including Anthem",
    `Henderson real estate guide with Anthem focus — master-planned communities and live MLS. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Henderson", url: "/neighborhoods/henderson" },
    ),
    { geoFocus: "Henderson, NV" },
  ),
  "/neighborhoods/summerlin": page(
    "/neighborhoods/summerlin",
    "Summerlin Homes — Compared with Anthem",
    `Summerlin homes for sale with guidance from Dr. Jan — compare with Anthem Henderson options. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Summerlin", url: "/neighborhoods/summerlin" },
    ),
    { geoFocus: "Summerlin, Las Vegas NV" },
  ),
  "/neighborhoods/green-valley": page(
    "/neighborhoods/green-valley",
    "Green Valley Henderson Homes",
    `Green Valley Henderson homes — nearby to Anthem. Expert guidance from Dr. Jan Duffy. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Green Valley", url: "/neighborhoods/green-valley" },
    ),
  ),
  "/neighborhoods/the-ridges": page(
    "/neighborhoods/the-ridges",
    "The Ridges Summerlin Luxury Homes",
    `The Ridges Summerlin luxury homes with Dr. Jan Duffy. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "The Ridges", url: "/neighborhoods/the-ridges" },
    ),
    { faqs: luxuryFaqs.slice(0, 3) },
  ),
  "/neighborhoods/southern-highlands": page(
    "/neighborhoods/southern-highlands",
    "Southern Highlands Homes for Sale",
    `Southern Highlands Las Vegas homes — compare with Anthem Henderson. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Southern Highlands", url: "/neighborhoods/southern-highlands" },
    ),
  ),
  "/neighborhoods/north-las-vegas": page(
    "/neighborhoods/north-las-vegas",
    "North Las Vegas Homes for Sale",
    `North Las Vegas homes for sale with Dr. Jan Duffy, REALTOR®. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "North Las Vegas", url: "/neighborhoods/north-las-vegas" },
    ),
  ),
  "/neighborhoods/skye-canyon": page(
    "/neighborhoods/skye-canyon",
    "Skye Canyon Homes for Sale",
    `Skye Canyon Las Vegas homes — new construction and resale. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Skye Canyon", url: "/neighborhoods/skye-canyon" },
    ),
  ),
  "/neighborhoods/centennial-hills": page(
    "/neighborhoods/centennial-hills",
    "Centennial Hills Homes for Sale",
    `Centennial Hills Las Vegas homes with Dr. Jan Duffy. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Centennial Hills", url: "/neighborhoods/centennial-hills" },
    ),
  ),
  "/neighborhoods/inspirada": page(
    "/neighborhoods/inspirada",
    "Inspirada Henderson Homes for Sale",
    `Inspirada Henderson homes — master-planned living near Anthem. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Inspirada", url: "/neighborhoods/inspirada" },
    ),
    { geoFocus: "Inspirada, Henderson NV" },
  ),
  "/neighborhoods/mountains-edge": page(
    "/neighborhoods/mountains-edge",
    "Mountain's Edge Homes for Sale",
    `Mountain's Edge Las Vegas homes with Dr. Jan Duffy. Call ${PHONE}.`,
    crumbs(
      { name: "Neighborhoods", url: "/neighborhoods" },
      { name: "Mountain's Edge", url: "/neighborhoods/mountains-edge" },
    ),
  ),
  "/55-plus-communities": page(
    "/55-plus-communities",
    "55+ Communities — Sun City Anthem & Solera",
    `Compare Anthem 55+ communities — Sun City Anthem and Solera at Anthem — with Dr. Jan Duffy. Call ${PHONE}.`,
    crumbs({ name: "55+ Communities", url: "/55-plus-communities" }),
    {
      faqs: plusFaqs.slice(0, 4),
      geoFocus: "Sun City Anthem & Solera, Henderson NV",
    },
  ),
  "/55-plus-communities/sun-city-anthem": page(
    "/55-plus-communities/sun-city-anthem",
    "Sun City Anthem Homes for Sale",
    `Sun City Anthem 55+ homes in Henderson — Del Webb resort amenities, live MLS, and comps. Call ${PHONE}.`,
    crumbs(
      { name: "55+ Communities", url: "/55-plus-communities" },
      { name: "Sun City Anthem", url: "/55-plus-communities/sun-city-anthem" },
    ),
    {
      faqs: anthemFaqs,
      geoFocus: "Sun City Anthem, Henderson NV",
      directAnswer:
        "Sun City Anthem is a Del Webb 55+ community in Anthem Henderson with 7,000+ homes and multiple recreation centers. Call 702-500-0453 for live listings.",
    },
  ),
  "/55-plus-communities/solera-anthem": page(
    "/55-plus-communities/solera-anthem",
    "Solera at Anthem Homes for Sale",
    `Solera at Anthem guard-gated 55+ homes — boutique scale vs Sun City Anthem. Call ${PHONE}.`,
    crumbs(
      { name: "55+ Communities", url: "/55-plus-communities" },
      { name: "Solera at Anthem", url: "/55-plus-communities/solera-anthem" },
    ),
    { faqs: anthemFaqs, geoFocus: "Solera at Anthem, Henderson NV" },
  ),
  "/55-plus-communities/terra-bella": page(
    "/55-plus-communities/terra-bella",
    "Terra Bella at Anthem — 55+ Condos | Henderson",
    `Terra Bella at Anthem 55+ condominiums — elevator-served lock-and-leave living inside Anthem Henderson. Call ${PHONE}.`,
    crumbs(
      { name: "55+ Communities", url: "/55-plus-communities" },
      {
        name: "Terra Bella",
        url: "/55-plus-communities/terra-bella",
      },
    ),
    {
      keywords: [
        "Terra Bella Anthem",
        "Terra Bella Henderson",
        "55+ condos Anthem",
      ],
      geoFocus: "Terra Bella at Anthem, Henderson NV",
      faqs: [
        {
          question: "Is Terra Bella part of Anthem Henderson?",
          answer:
            "Yes. Terra Bella is one of the six Anthem Community Council members — Sun City Anthem, Solera at Anthem, Anthem Country Club, Anthem Highlands, Coventry, and Terra Bella.",
        },
        {
          question:
            "How does Terra Bella differ from Sun City Anthem or Solera?",
          answer:
            "Terra Bella is Anthem's 55+ condominium option with elevator-served buildings and attached garages. Sun City Anthem and Solera are primarily single-family 55+ communities. Dr. Jan compares dues, floor plans, and lock-and-leave fit before you tour.",
        },
        {
          question: "Who is Terra Bella a fit for?",
          answer:
            "Buyers who want Anthem's 89052 corridor with less exterior maintenance — snowbirds, seasonal residents, and anyone downshifting from a house. Eligibility and guest rules are confirmed before you write.",
        },
      ],
      directAnswer:
        "Terra Bella at Anthem is a 55+ elevator-served condominium community and one of six Anthem Community Council members in Henderson, NV. Call 702-500-0453 for live comps.",
    },
  ),
  "/55-plus-communities/sun-city-summerlin": page(
    "/55-plus-communities/sun-city-summerlin",
    "Sun City Summerlin Homes for Sale",
    `Sun City Summerlin 55+ homes — compare with Sun City Anthem. Call ${PHONE}.`,
    crumbs(
      { name: "55+ Communities", url: "/55-plus-communities" },
      {
        name: "Sun City Summerlin",
        url: "/55-plus-communities/sun-city-summerlin",
      },
    ),
    { faqs: plusFaqs.slice(0, 4) },
  ),
  "/55-plus-communities/del-webb-lake-las-vegas": page(
    "/55-plus-communities/del-webb-lake-las-vegas",
    "Del Webb Lake Las Vegas Homes",
    `Del Webb Lake Las Vegas 55+ homes with Dr. Jan Duffy. Call ${PHONE}.`,
    crumbs(
      { name: "55+ Communities", url: "/55-plus-communities" },
      {
        name: "Del Webb Lake Las Vegas",
        url: "/55-plus-communities/del-webb-lake-las-vegas",
      },
    ),
    { faqs: plusFaqs.slice(0, 4) },
  ),
  "/55-plus-communities/heritage-stonebridge": page(
    "/55-plus-communities/heritage-stonebridge",
    "Heritage Stonebridge Homes for Sale",
    `Heritage at Stonebridge 55+ Summerlin homes. Call ${PHONE}.`,
    crumbs(
      { name: "55+ Communities", url: "/55-plus-communities" },
      {
        name: "Heritage Stonebridge",
        url: "/55-plus-communities/heritage-stonebridge",
      },
    ),
    { faqs: plusFaqs.slice(0, 4) },
  ),
  "/55-plus-communities/trilogy-summerlin": page(
    "/55-plus-communities/trilogy-summerlin",
    "Trilogy at Summerlin Homes for Sale",
    `Trilogy at Sunstone / Summerlin 55+ homes. Call ${PHONE}.`,
    crumbs(
      { name: "55+ Communities", url: "/55-plus-communities" },
      {
        name: "Trilogy Summerlin",
        url: "/55-plus-communities/trilogy-summerlin",
      },
    ),
    { faqs: plusFaqs.slice(0, 4) },
  ),
  "/55-plus-communities/sun-city-aliante": page(
    "/55-plus-communities/sun-city-aliante",
    "Sun City Aliante Homes for Sale",
    `Sun City Aliante 55+ homes in North Las Vegas. Call ${PHONE}.`,
    crumbs(
      { name: "55+ Communities", url: "/55-plus-communities" },
      {
        name: "Sun City Aliante",
        url: "/55-plus-communities/sun-city-aliante",
      },
    ),
    { faqs: plusFaqs.slice(0, 4) },
  ),
  "/site-map": page(
    "/site-map",
    "Anthem Henderson Site Map",
    `HTML site map of Anthem Henderson pages — villages, 55+ communities, buyers, sellers, and market reports. Call ${PHONE}.`,
    crumbs({ name: "Site Map", url: "/site-map" }),
    { faqs: [], lastModified: "2026-12-31" },
  ),
};

for (const [path, lastModified] of Object.entries(PAGE_LAST_MODIFIED)) {
  const entry = PAGE_SEO[path];
  if (entry) entry.lastModified = lastModified;
}

export function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  const clean = pathname.split("?")[0].split("#")[0];
  if (clean.length > 1 && clean.endsWith("/")) return clean.slice(0, -1);
  return clean || "/";
}

export function getPageSeo(pathname: string): PageSeoEntry {
  const path = normalizePath(pathname);
  if (PAGE_SEO[path]) return PAGE_SEO[path];

  // Dynamic listings
  if (path.startsWith("/listings/")) {
    return page(
      path,
      "Anthem Henderson Property Details",
      `Property details and Anthem Henderson market context from ${BRAND}. Call ${PHONE}.`,
      crumbs(
        { name: "Listings", url: "/listings" },
        { name: "Property", url: path },
      ),
    );
  }

  return page(
    path,
    BRAND,
    siteConfig.description,
    crumbs({ name: "Page", url: path }),
    { faqs: anthemFaqs.slice(0, 3) },
  );
}

export function createPageMetadata(pathname: string): Metadata {
  const seo = getPageSeo(pathname);
  const canonical = `${BASE_URL}${seo.path === "/" ? "" : seo.path}`;
  // Absolute titles keep SERP snippets under ~60 characters. Layout template must not stack a second brand suffix.
  const branded = `${seo.title} | Dr. Jan Duffy`;
  const ogTitle =
    seo.path === "/" ? seo.title : branded.length <= 60 ? branded : seo.title;
  const title = { absolute: ogTitle };

  return {
    title,
    description: seo.description,
    keywords: seo.keywords ?? [
      seo.geoFocus ?? "Anthem Henderson",
      "Homes By Dr. Jan Duffy",
      "Henderson NV real estate",
    ],
    authors: [{ name: "Dr. Jan Duffy" }],
    creator: BRAND,
    publisher: "Berkshire Hathaway HomeServices Nevada Properties",
    alternates: {
      canonical,
    },
    openGraph: {
      title: ogTitle,
      description: seo.description,
      url: canonical,
      siteName: BRAND,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: `${BASE_URL}/images/hero/anthem-henderson-hero-h1.jpg`,
          width: 1536,
          height: 1024,
          alt: "Anthem Henderson foothill homes — Homes By Dr. Jan Duffy",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: seo.description,
      images: [`${BASE_URL}/images/hero/anthem-henderson-hero-h1.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "geo.region": "US-NV",
      "geo.placename": seo.geoFocus ?? "Anthem Henderson, NV",
      "llms-txt": `${BASE_URL}/llms.txt`,
      // GBP NAP mirror for crawlers / local SEO tools
      "business:contact_data:street_address": officeInfo.address.street,
      "business:contact_data:locality": officeInfo.address.city,
      "business:contact_data:region": officeInfo.address.state,
      "business:contact_data:postal_code": officeInfo.address.postalCode,
      "business:contact_data:country_name": "United States",
      "business:contact_data:phone_number": officeInfo.phone,
      "business:contact_data:website": siteConfig.websiteUri,
      "og:locale:alternate": "en_US",
    },
  };
}

export function buildPageSchemas(pathname: string): Record<string, unknown> {
  const seo = getPageSeo(pathname);
  const schemas: Record<string, unknown>[] = [
    generateWebPageSchema({
      name: seo.title,
      description: seo.description,
      url: seo.path,
      dateModified: seo.lastModified,
      speakable: true,
    }),
    generateBreadcrumbSchema(seo.breadcrumbs),
  ];

  if (seo.faqs && seo.faqs.length > 0) {
    schemas.push(generateFAQSchema(seo.faqs));
  }

  // Visible related-link cluster → ItemList for AEO/GEO entity crawl paths
  schemas.push(generateRelatedLinksItemListSchema(seo.path, BASE_URL));

  return combineSchemas(...schemas);
}

export function getAllSeoPaths(): string[] {
  return Object.keys(PAGE_SEO);
}
