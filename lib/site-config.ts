// Site Configuration - AnthemHenderson.com
// Brand: Anthem Henderson | Homes By Dr. Jan Duffy

export const siteConfig = {
  name: "Anthem Henderson | Homes By Dr. Jan Duffy",
  fullName: "Berkshire Hathaway HomeServices Nevada Properties",
  tagline: "Anthem Henderson | Homes By Dr. Jan Duffy",
  /** Full brand line for titles and OG */
  brandLine: "Anthem Henderson | Homes By Dr. Jan Duffy",
  brandName: "Anthem Henderson | Homes By Dr. Jan Duffy",
  shortName: "Anthem Henderson",
  /** Canonical origin without trailing slash (path joins) */
  url: "https://www.anthemhenderson.com",
  /** Must match Google Business Profile websiteUri exactly */
  websiteUri: "https://www.anthemhenderson.com/",
  description:
    "Anthem Henderson | Homes By Dr. Jan Duffy — Anthem village matching, buyer and seller representation, floor-plan comps, and private showings across Sun City Anthem, Solera, Anthem Country Club, and Anthem Highlands.",
};

export const agentInfo = {
  name: "Dr. Jan Duffy",
  title: "REALTOR®",
  license: "S.0197614.LLC",
  /** Client-facing CTA line */
  phone: "(702) 500-0453",
  phoneFormatted: "(702) 500-0453",
  phoneTel: "tel:+17025000453",
  /** Professional / FUB line — not for public CTAs */
  phoneProfessional: "(702) 500-0453",
  email: "homes@heyberkshire.com",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
};

export const officeInfo = {
  name: "Berkshire Hathaway HomeServices Nevada Properties",
  // NAP must match Google Business Profile exactly (incl. "suite" casing)
  address: {
    street: "9406 W Lake Mead Blvd suite 100",
    city: "Las Vegas",
    state: "NV",
    zip: "89134",
    full: "9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134",
  },
  coordinates: {
    // 9406 W Lake Mead Blvd, Las Vegas, NV 89134 (verified GBP pin)
    lat: 36.20735,
    lng: -115.3008,
  },
  phone: "(702) 500-0453",
  phoneTel: "tel:+17025000453",
  /** Match GBP regularHours: 8:00 AM–8:00 PM, seven days */
  hours: {
    opens: "08:00",
    closes: "20:00",
    display: "8:00 AM-8:00 PM",
    displayLong: "Monday - Sunday: 8:00 AM - 8:00 PM",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ] as const,
  },
};

// Market Statistics (Updated January 2026) — metro context; call for live Anthem comps
export const marketStats = {
  lastUpdated: "January 2026",
  lasVegas: {
    medianPrice: 450000,
    medianPriceFormatted: "$450,000",
    yearOverYearChange: "+4.2%",
    daysOnMarket: 28,
    activeListings: 4850,
    closedSales: 2340,
    inventoryMonths: 2.1,
  },
  henderson: {
    medianPrice: 485000,
    medianPriceFormatted: "$485,000",
    yearOverYearChange: "+5.1%",
    daysOnMarket: 24,
    activeListings: 1280,
  },
  summerlin: {
    medianPrice: 625000,
    medianPriceFormatted: "$625,000",
    yearOverYearChange: "+6.8%",
    daysOnMarket: 22,
    luxuryMedian: 1200000,
    luxuryMedianFormatted: "$1.2M",
  },
  luxury: {
    medianPrice: 1200000,
    medianPriceFormatted: "$1.2M",
    activeListings: 890,
    daysOnMarket: 45,
    pricePerSqFt: 385,
  },
};

// Agent Stats
export const agentStats = {
  servingSince: 2008,
  transactionsClosed: 500,
  volumeClosed: "$127M+",
  averageRating: 5.0,
  reviewCount: 50,
};

// Value Propositions
export const valuePropositions = {
  main: "When you work with Dr. Jan Duffy, you get a Las Vegas REALTOR® known for trust and ethical standards.",
  trust:
    "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas, with 500+ transactions and a nationwide referral network.",
  expertise:
    "Licensed since 2008 · 35 years in Las Vegas with $127M+ in Dr. Duffy Group career sales, Dr. Jan Duffy combines deep local market knowledge with the resources of a global brand — including Anthem Henderson's 55+, golf, and foothill neighborhoods.",
};

// Anthem Henderson sub-communities (primary focus for this site)
export const anthemCommunities = [
  {
    name: "Sun City Anthem",
    slug: "sun-city-anthem",
    description:
      "Del Webb 55+ active adult community with recreation centers, golf, and resort amenities",
    highlights: [
      "55+ active adult",
      "7,000+ homes",
      "Multiple rec centers",
      "Golf & pickleball",
    ],
  },
  {
    name: "Solera at Anthem",
    slug: "solera-at-anthem",
    description:
      "Boutique guard-gated 55+ community with clubhouse, pools, and fitness",
    highlights: [
      "55+ guard-gated",
      "~1,000–1,800 homes",
      "Clubhouse & pools",
      "Lower scale than SCA",
    ],
  },
  {
    name: "Anthem Country Club",
    slug: "anthem-country-club",
    description:
      "Guard-gated luxury golf community with custom and semi-custom estates",
    highlights: [
      "24/7 guard-gated",
      "Golf course living",
      "Custom estates",
      "Luxury inventory",
    ],
  },
  {
    name: "Anthem Highlands",
    slug: "anthem-highlands",
    description:
      "Established single-family neighborhoods with foothill and valley views",
    highlights: [
      "Single-family homes",
      "Foothill setting",
      "Trail access",
      "Henderson location",
    ],
  },
  {
    name: "Anthem Coventry",
    slug: "anthem-coventry",
    description:
      "Move-up foothill single-family streets with valley and ridge view premiums",
    highlights: [
      "Non-55+ Anthem SFR",
      "Foothill views",
      "Lot-position comps",
      "Village matching",
    ],
  },
  {
    name: "Terra Bella",
    slug: "terra-bella",
    description:
      "55+ elevator-served condominiums inside the Anthem master plan — lock-and-leave compare with Sun City Anthem and Solera",
    highlights: [
      "55+ condominiums",
      "Elevator-served buildings",
      "Anthem Community Council member",
      "Compare with SCA & Solera",
    ],
  },
];

// Neighborhoods served
export const neighborhoods = [
  {
    name: "Anthem",
    slug: "anthem",
    description:
      "Henderson's largest master-planned community on the McCullough Range foothills",
    medianPrice: "Call for comps",
    highlights: [
      "4,775 acres",
      "14,000+ homes",
      "55+ & luxury options",
      "Sloan Canyon access",
    ],
  },
  {
    name: "Henderson",
    slug: "henderson",
    description:
      "Nevada's second-largest city with master-planned communities and Lake Las Vegas",
    medianPrice: "$485,000",
    highlights: [
      "Master-planned communities",
      "Lake Las Vegas",
      "Green Valley",
      "Anthem",
    ],
  },
  {
    name: "Summerlin",
    slug: "summerlin",
    description: "Master-planned community with parks, trails, and golf",
    medianPrice: "$625,000",
    highlights: [
      "Red Rock views",
      "150+ parks",
      "Golf courses",
      "Village living",
    ],
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    description: "Established Henderson community with mature landscaping",
    medianPrice: "$520,000",
    highlights: ["Golf courses", "Walking trails", "Shopping", "Parks"],
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    description: "Ultra-luxury guard-gated community in Summerlin",
    medianPrice: "$2.5M",
    highlights: [
      "Celebrity homes",
      "Custom estates",
      "Bear's Best Golf",
      "Strip views",
    ],
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    description: "Master-planned luxury community with championship golf",
    medianPrice: "$750,000",
    highlights: [
      "Golf community",
      "Guard-gated",
      "Mountain views",
      "Luxury amenities",
    ],
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    description: "Henderson master-planned community with resort-style living",
    medianPrice: "$525,000",
    highlights: [
      "Resort pools",
      "Walking trails",
      "New construction",
      "Village amenities",
    ],
  },
  {
    name: "MacDonald Highlands",
    slug: "macdonald-highlands",
    description: "Henderson guard-gated luxury community",
    medianPrice: "Call for comps",
    highlights: [
      "Guard-gated",
      "Luxury estates",
      "Golf",
      "Henderson foothills",
    ],
  },
];

// Services offered
export const services = [
  {
    name: "Home Buying",
    slug: "buyers",
    description:
      "Expert guidance through every step of the home buying process",
    icon: "Home",
  },
  {
    name: "Home Selling",
    slug: "sellers",
    description:
      "Maximize your home's value with professional marketing and negotiation",
    icon: "TrendingUp",
  },
  {
    name: "Luxury Homes",
    slug: "luxury-homes",
    description: "Specialized expertise in Las Vegas luxury real estate",
    icon: "Star",
  },
  {
    name: "New Construction",
    slug: "new-construction",
    description: "Free buyer representation for new home purchases",
    icon: "Building",
  },
  {
    name: "Investment Properties",
    slug: "investment-properties",
    description: "Strategic consulting for rental and investment opportunities",
    icon: "DollarSign",
  },
  {
    name: "Relocation",
    slug: "relocation",
    description: "Comprehensive relocation assistance for moves to Las Vegas",
    icon: "Truck",
  },
  {
    name: "Home Valuation",
    slug: "home-valuation",
    description: "Free property valuations using current market data",
    icon: "Calculator",
  },
  {
    name: "Market Analysis",
    slug: "market-report",
    description: "In-depth Las Vegas real estate market insights",
    icon: "BarChart",
  },
];

// Expert quotes from Dr. Jan Duffy
export const expertQuotes = {
  market: `"Anthem buyers need sub-community clarity first — Sun City Anthem, Solera, Country Club, and Highlands price and live very differently. I pull live comps by floor plan and lot before anyone tours."`,
  buyers: `"My job isn't just to show you houses—it's to make sure you don't overpay, that you understand what you're buying, and that you're protected through every step of the transaction."`,
  sellers: `"Pricing your home correctly from day one is the single most important factor in getting top dollar. Overpriced homes sit, and every day on market costs you money."`,
  luxury: `"Luxury buyers expect discretion, market expertise, and flawless execution. In this price range, one wrong move can cost hundreds of thousands of dollars."`,
  investment: `"Las Vegas rental yields are among the best in the country right now. But you need to know which neighborhoods are appreciating and which have peaked."`,
  relocation: `"Moving to a new city is stressful enough. I handle everything from neighborhood tours to contractor referrals so you can focus on your new beginning."`,
  newConstruction: `"Builders have sales agents who work for them, not you. Having your own representation costs you nothing but can save you tens of thousands in upgrades and negotiations."`,
  valueProposition: `"When clients ask why they should choose me, I tell them: you get a REALTOR® licensed since 2008 · 35 years in Las Vegas, world-class marketing, and someone who puts your interests first."`,
};

// Common FAQs
export const commonFAQs = {
  general: [
    {
      question: "Why should I choose Dr. Jan Duffy?",
      answer:
        "Dr. Jan Duffy is a Las Vegas REALTOR® licensed since 2008 · 35 years in Las Vegas, with 500+ transactions. When you're making the biggest purchase of your life, that trust matters.",
    },
    {
      question: "What areas does Dr. Jan Duffy cover?",
      answer:
        "Dr. Jan Duffy serves all of Las Vegas, Henderson, North Las Vegas, and surrounding areas, with specialized expertise in Anthem Henderson, Summerlin, The Ridges, Skye Canyon, Southern Highlands, Green Valley, and Henderson's master-planned communities.",
    },
    {
      question: "How do REALTORS® get paid?",
      answer:
        "Commission structures are negotiable. Dr. Jan Duffy offers transparent pricing and will walk you through all costs before you sign anything. For buyers, our services are typically free as commissions are paid by the seller.",
    },
    {
      question: "What is Dr. Jan Duffy's experience in Las Vegas real estate?",
      answer:
        "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas, backed by $127M+ in Dr. Duffy Group career sales and 500+ satisfied clients. Her expertise spans residential, luxury, investment, and new construction properties throughout Southern Nevada.",
    },
  ],
  buying: [
    {
      question: "How long does the home buying process take in Las Vegas?",
      answer:
        "Typically 30-45 days from offer acceptance to closing. Cash purchases can close in as little as 7-14 days. The timeline depends on financing, inspections, and other contingencies.",
    },
    {
      question: "Do I need a pre-approval before looking at homes?",
      answer:
        "Yes, a pre-approval letter is essential. It shows sellers you're serious and gives you a clear budget. Dr. Jan can connect you with trusted local lenders who offer competitive rates.",
    },
    {
      question: "How much do I need for a down payment?",
      answer:
        "Down payment requirements vary: FHA loans require 3.5%, conventional loans typically 3-20%, and VA/USDA loans may require 0% down. Dr. Jan can connect you with lenders who specialize in various loan programs.",
    },
  ],
  selling: [
    {
      question: "What is my home worth in today's Las Vegas market?",
      answer:
        "Home values depend on location, condition, size, and recent comparable sales. Dr. Jan provides free, comprehensive home valuations using current MLS data and her expertise as a REALTOR® licensed since 2008 · 35 years in Las Vegas.",
    },
    {
      question: "How long will it take to sell my home?",
      answer:
        "Currently, well-priced homes in Las Vegas are selling in an average of 28 days. Luxury homes may take longer (45+ days). Pricing strategy is crucial—overpriced homes can sit for months.",
    },
    {
      question: "What do I need to do to prepare my home for sale?",
      answer:
        "Dr. Jan provides a personalized preparation checklist for every listing. Generally, decluttering, minor repairs, fresh paint, and professional photography are the highest-ROI improvements.",
    },
  ],
};
