// Google Business Profile Schema Data
// Supports GBP ranking factors: Relevance, Distance, Prominence

import { officeInfo, siteConfig } from "@/lib/site-config";
import {
  GBP_CATEGORY,
  GBP_DESCRIPTION,
  GBP_FOUNDING_DATE,
  GBP_MAPS_URL,
  GBP_ONLINE_APPOINTMENTS,
  GBP_SERVICE_AREAS,
  GBP_SOCIAL_PROFILES,
  GBP_WEBSITE,
  gbpAreaServed,
  gbpOpeningHoursSpecification,
  gbpPostalAddress,
  gbpSpecialOpeningHoursSpecification,
} from "@/lib/gbp-nap";

export const businessInfo = {
  // NAP - Must match GBP exactly
  name: "Anthem Henderson | Homes By Dr. Jan Duffy",
  address: {
    streetAddress: officeInfo.address.street,
    addressLocality: officeInfo.address.city,
    addressRegion: officeInfo.address.state,
    postalCode: officeInfo.address.postalCode,
    addressCountry: "US",
  },
  phone: {
    display: officeInfo.phone,
    tel: "+17025000453",
  },
  email: "homes@heyberkshire.com",
  url: GBP_WEBSITE,

  // Business Details
  license: "S.0197614.LLC",
  priceRange: "$$",

  // Hours - Match GBP exactly (8:00 AM–8:00 PM, 7 days)
  hours: {
    monday: `${officeInfo.hours.opens}-${officeInfo.hours.closes}`,
    tuesday: `${officeInfo.hours.opens}-${officeInfo.hours.closes}`,
    wednesday: `${officeInfo.hours.opens}-${officeInfo.hours.closes}`,
    thursday: `${officeInfo.hours.opens}-${officeInfo.hours.closes}`,
    friday: `${officeInfo.hours.opens}-${officeInfo.hours.closes}`,
    saturday: `${officeInfo.hours.opens}-${officeInfo.hours.closes}`,
    sunday: `${officeInfo.hours.opens}-${officeInfo.hours.closes}`,
  },

  // Service areas — exact GBP service area
  serviceAreas: [...GBP_SERVICE_AREAS],

  // Categories - Primary GBP category only (secondary categories were not on the pasted profile)
  categories: {
    primary: GBP_CATEGORY,
    secondary: [] as string[],
  },

  // Services - Each creates searchable fields in GBP
  services: [
    // Core Services
    {
      name: "Buyer Representation",
      description: "Full-service home buying assistance",
    },
    {
      name: "Seller Representation",
      description: "List and sell your home for top dollar",
    },
    { name: "Luxury Home Sales", description: "High-end properties $1M+" },
    // Niche Services (trigger intent phrases)
    {
      name: "California Relocation Services",
      description: "Helping CA buyers transition to Las Vegas",
    },
    {
      name: "55+ Community Specialist",
      description: "Sun City, Anthem, Del Webb communities",
    },
    {
      name: "First-Time Home Buyer Guidance",
      description: "FHA, VA, down payment assistance",
    },
    {
      name: "Probate Real Estate Sales",
      description: "Estate and probate property transactions",
    },
    {
      name: "Divorce Real Estate Sales",
      description: "Neutral representation for marital asset division",
    },
    {
      name: "Relocation Services",
      description: "Corporate and individual relocation assistance",
    },
    {
      name: "Investment Property Consulting",
      description: "Rental properties and investment analysis",
    },
    {
      name: "New Construction Representation",
      description: "Builder negotiations and buyer protection",
    },
    {
      name: "Military/VA Home Buying",
      description: "Specialized service for veterans",
    },
    {
      name: "Downsizing Consultation",
      description: "Transition to smaller, maintenance-free living",
    },
    {
      name: "Luxury Condo Sales",
      description: "High-rise and resort-style condominiums",
    },
  ],

  // Attributes confirmed on the pasted GBP only
  attributes: {
    accessibility: [] as string[],
    serviceOptions: [GBP_ONLINE_APPOINTMENTS],
    highlights: [] as string[],
    offerings: [] as string[],
    amenities: [] as string[],
    planning: [] as string[],
    payments: [] as string[],
  },

  // Social profiles for sameAs schema — exact GBP URLs
  socialProfiles: [...GBP_SOCIAL_PROFILES],

  foundingDate: GBP_FOUNDING_DATE,
};

/** Official GBP description, pasted 2026-12-31 */
export const gbpOfficialDescription = GBP_DESCRIPTION;

// Additional site copy used below the official GBP description
export const gbpDescription = {
  // Section 1: Who you are/mission (~250 words)
  whoWeAre: `Dr. Jan Duffy is a trusted REALTOR®, licensed since 2008 · 35 years in Las Vegas and a Las Vegas REALTOR®. Dr. Jan combines local expertise with world-class resources to deliver exceptional results for buyers and sellers alike.

With $127M+ in Dr. Duffy Group career sales and hundreds of satisfied clients, Dr. Jan has earned a reputation for integrity, market knowledge, and personalized service. Whether you're a first-time buyer navigating the process, a luxury home seeker exploring The Ridges or MacDonald Highlands, or a California family relocating for Nevada's tax advantages, Dr. Jan provides the guidance you need to make confident real estate decisions.`,

  // Section 2: What/why - Value proposition (~250 words)
  whatWeDo: `What sets Dr. Jan apart is a commitment to education and advocacy. Clients receive comprehensive market analysis, expert negotiation, and honest advice—not sales pressure. As a REALTOR®, Dr. Jan offers a nationwide referral network, world-class marketing for sellers, and off-market opportunities for buyers.

Specialized services include: buyer and seller representation, luxury home sales, 55+ active adult community expertise (Sun City Summerlin, Sun City Anthem, Del Webb Lake Las Vegas), California relocation assistance, probate and divorce real estate, investment property consulting, new construction representation, and first-time buyer programs including FHA, VA, and down payment assistance guidance.

Dr. Jan's approach is simple: treat every client like family, know the market inside and out, and never stop working until the deal closes successfully.`,

  // Section 3: Where - Areas served (~250 words)
  whereWeServe: `This site focuses on Anthem Henderson real estate across the six Anthem communities — Sun City Anthem, Solera at Anthem, Anthem Country Club, Anthem Highlands, Coventry, and Terra Bella — with village matching, floor-plan comps, and lot-position pricing.

55+ dual-path expertise compares resort-scale Sun City Anthem with smaller guard-gated Solera. Luxury work centers on Anthem Country Club estates, membership paths, and private showings. Greater Henderson context is used only to position Anthem comps — not to dilute Anthem focus.

Berkshire Hathaway HomeServices Nevada Properties · License S.0197614.LLC. Open 7 days, 8:00 AM-8:00 PM. Call (702) 500-0453 for Anthem Henderson homes today.`,
};

/** GBP Q&A answers. Visible on /google-business and mirrored in FAQ schema. */
export const gbpFAQs = [
  {
    question: "What is Anthem Henderson | Homes By Dr. Jan Duffy?",
    answer:
      "Anthem Henderson | Homes By Dr. Jan Duffy is a real estate agent for the Anthem master plan in Henderson. The office is 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. Call (702) 500-0453 or visit https://www.anthemhenderson.com/. Regular hours are Sunday through Saturday, 8:00 AM-8:00 PM.",
  },
  {
    question: "Where is the office?",
    answer:
      "The office is 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. The Google Business Profile service area is Las Vegas, NV 89044, USA and Anthem, Henderson, NV 89052, USA. Call (702) 500-0453 before you visit, or use Directions on this site for the map pin.",
  },
  {
    question: "What are the business hours?",
    answer:
      "Regular hours are Sunday through Saturday, 8:00 AM-8:00 PM. Special hours: Dec 31, 2026, New Year's Eve, closed; Jan 1, 2027, New Year's Day, closed. The profile opened in September 2007 and offers online appointments. Call (702) 500-0453.",
  },
  {
    question: "What areas does this Anthem Henderson real estate agent serve?",
    answer:
      "The Google Business Profile service area is Las Vegas, NV 89044, USA and Anthem, Henderson, NV 89052, USA. Dr. Jan Duffy helps buyers and sellers in Sun City Anthem, Solera, Anthem Country Club, Anthem Highlands, Coventry, and Terra Bella. Call (702) 500-0453.",
  },
  {
    question: "How do I book an online appointment?",
    answer:
      "The Google Business Profile offers online appointments. Book a call from this site, or call or text (702) 500-0453. Regular hours are Sunday through Saturday, 8:00 AM-8:00 PM. Email homes@heyberkshire.com if you prefer to write first.",
  },
  {
    question: "How are Anthem home values estimated?",
    answer:
      "Every valuation starts with closed Anthem sales rather than ZIP-wide averages, because home values vary by community, lot, views, floor plan, and HOA. Sellers receive pricing and a listing plan grounded in sales from their own community. Call (702) 500-0453.",
  },
  {
    question: "How do I read or leave a Google review?",
    answer:
      "Use View Google Reviews on this site to read reviews for Anthem Henderson | Homes By Dr. Jan Duffy, or leave a review after closing. The office address on the profile is 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. Call (702) 500-0453 with questions.",
  },
];

// Generate LocalBusiness Schema
export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteConfig.url}#organization`,
    name: businessInfo.name,
    image: `${siteConfig.url}/realty/dr-jan-duffy.jpg`,
    url: businessInfo.url,
    telephone: businessInfo.phone.tel,
    email: businessInfo.email,
    description: GBP_DESCRIPTION,
    priceRange: businessInfo.priceRange,
    foundingDate: GBP_FOUNDING_DATE,
    address: gbpPostalAddress(),
    hasMap: GBP_MAPS_URL,
    openingHoursSpecification: gbpOpeningHoursSpecification(),
    specialOpeningHoursSpecification: gbpSpecialOpeningHoursSpecification(),
    areaServed: gbpAreaServed(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Real Estate Services",
      itemListElement: businessInfo.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
    sameAs: [
      ...GBP_SOCIAL_PROFILES,
      "https://en.wikipedia.org/wiki/Henderson,_Nevada",
      "https://en.wikipedia.org/wiki/Las_Vegas",
      "https://www.cityofhenderson.com/",
      "https://red.nv.gov/",
      "https://www.bhhs.com",
    ],
  };
}

// Generate FAQPage Schema
export function generateFAQSchema(faqs = gbpFAQs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
