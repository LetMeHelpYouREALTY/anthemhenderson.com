/**
 * Sitewide SEO / GEO / AEO link graph.
 * Visible HTML anchors + matching schema ItemList / sameAs targets.
 */

export type SiteLink = {
  href: string;
  label: string;
};

export type LinkCluster = {
  id: string;
  title: string;
  links: SiteLink[];
};

/** Authoritative outbound entity links (dofollow) — mirror in schema sameAs where applicable. */
export const ENTITY_OUTBOUND_LINKS: SiteLink[] = [
  {
    href: "https://www.bhhs.com",
    label: "Berkshire Hathaway HomeServices",
  },
  {
    href: "https://en.wikipedia.org/wiki/Henderson,_Nevada",
    label: "Henderson, Nevada",
  },
  {
    href: "https://en.wikipedia.org/wiki/Las_Vegas",
    label: "Las Vegas",
  },
  {
    href: "https://www.cityofhenderson.com/",
    label: "City of Henderson",
  },
  {
    href: "https://red.nv.gov/",
    label: "Nevada Real Estate Division",
  },
];

export const SOCIAL_OUTBOUND_LINKS: SiteLink[] = [
  { href: "https://www.linkedin.com/in/drjanduffy", label: "LinkedIn" },
  { href: "https://x.com/DrJanDuffy", label: "X" },
  { href: "https://www.youtube.com/@DrDuffy", label: "YouTube" },
  { href: "https://www.facebook.com/DrJanDuffy", label: "Facebook" },
  { href: "https://www.instagram.com/drjanduffy", label: "Instagram" },
];

/** Footer columns — every page that uses Footer gains these crawlable links. */
export const FOOTER_LINK_COLUMNS: LinkCluster[] = [
  {
    id: "anthem",
    title: "Anthem Henderson",
    links: [
      { href: "/listings", label: "Anthem homes for sale" },
      { href: "/neighborhoods", label: "Anthem neighborhoods" },
      { href: "/neighborhoods/henderson", label: "Henderson real estate" },
      {
        href: "/neighborhoods/anthem-country-club",
        label: "Anthem Country Club homes",
      },
      {
        href: "/neighborhoods/anthem-highlands",
        label: "Anthem Highlands homes",
      },
      {
        href: "/neighborhoods/anthem-coventry",
        label: "Anthem Coventry homes",
      },
      {
        href: "/55-plus-communities/terra-bella",
        label: "Terra Bella at Anthem",
      },
      {
        href: "/neighborhoods/madeira-canyon",
        label: "Madeira Canyon homes",
      },
      {
        href: "/55-plus-communities/sun-city-anthem",
        label: "Sun City Anthem",
      },
      { href: "/55-plus-communities/solera-anthem", label: "Solera at Anthem" },
    ],
  },
  {
    id: "buy-sell",
    title: "Buy & Sell",
    links: [
      { href: "/buyers", label: "Buyer representation" },
      { href: "/buyers/first-time-buyers", label: "First-time buyers" },
      { href: "/sellers", label: "Seller representation" },
      { href: "/sellers/move-up", label: "Move-up sellers" },
      { href: "/home-valuation", label: "Home valuation" },
      { href: "/services", label: "All realtor services" },
      { href: "/relocation", label: "Las Vegas relocation" },
      { href: "/new-construction", label: "New construction" },
      { href: "/investment-properties", label: "Investment properties" },
    ],
  },
  {
    id: "55plus",
    title: "55+ Communities",
    links: [
      { href: "/55-plus-communities", label: "55+ communities hub" },
      {
        href: "/55-plus-communities/sun-city-anthem",
        label: "Sun City Anthem homes",
      },
      {
        href: "/55-plus-communities/solera-anthem",
        label: "Solera Anthem homes",
      },
      {
        href: "/55-plus-communities/terra-bella",
        label: "Terra Bella at Anthem",
      },
      {
        href: "/55-plus-communities/sun-city-summerlin",
        label: "Sun City Summerlin",
      },
      {
        href: "/55-plus-communities/del-webb-lake-las-vegas",
        label: "Del Webb Lake Las Vegas",
      },
      { href: "/sellers/downsizing", label: "Downsizing sellers" },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    links: [
      { href: "/market-report", label: "Anthem market report" },
      { href: "/market-update", label: "Anthem market update" },
      { href: "/market-insights", label: "Market insights" },
      { href: "/faq", label: "Anthem FAQ" },
      { href: "/about", label: "About Dr. Jan Duffy" },
      { href: "/google-business", label: "Google Business Profile" },
      { href: "/office-map", label: "Office map" },
      { href: "/contact", label: "Contact" },
      { href: "/site-map", label: "Site map" },
      {
        href: "/why-berkshire-hathaway",
        label: "Why Berkshire Hathaway",
      },
    ],
  },
];

/** Anthem-first neighborhood graph — distant valley pages kept live but off primary crawl paths. */
const NEIGHBORHOOD_LINKS: SiteLink[] = [
  {
    href: "/neighborhoods/anthem-highlands",
    label: "Anthem Highlands homes",
  },
  {
    href: "/neighborhoods/anthem-coventry",
    label: "Anthem Coventry homes",
  },
  {
    href: "/neighborhoods/madeira-canyon",
    label: "Madeira Canyon homes",
  },
  {
    href: "/neighborhoods/anthem-country-club",
    label: "Anthem Country Club homes",
  },
  { href: "/neighborhoods/henderson", label: "Henderson neighborhoods" },
  { href: "/neighborhoods/summerlin", label: "Summerlin homes" },
  { href: "/neighborhoods/green-valley", label: "Green Valley homes" },
  { href: "/neighborhoods/the-ridges", label: "The Ridges luxury homes" },
  {
    href: "/neighborhoods/southern-highlands",
    label: "Southern Highlands homes",
  },
  { href: "/neighborhoods/inspirada", label: "Inspirada homes" },
];

const PLUS_55_LINKS: SiteLink[] = [
  {
    href: "/55-plus-communities/sun-city-anthem",
    label: "Sun City Anthem",
  },
  {
    href: "/55-plus-communities/solera-anthem",
    label: "Solera at Anthem",
  },
  {
    href: "/55-plus-communities/sun-city-summerlin",
    label: "Sun City Summerlin",
  },
  {
    href: "/55-plus-communities/del-webb-lake-las-vegas",
    label: "Del Webb Lake Las Vegas",
  },
  {
    href: "/55-plus-communities/heritage-stonebridge",
    label: "Heritage at Stonebridge",
  },
  {
    href: "/55-plus-communities/trilogy-summerlin",
    label: "Trilogy at Summerlin",
  },
  {
    href: "/55-plus-communities/sun-city-aliante",
    label: "Sun City Aliante",
  },
];

const BUYER_LINKS: SiteLink[] = [
  { href: "/buyers", label: "Buyers hub" },
  {
    href: "/buyers/california-relocator",
    label: "California relocators",
  },
  { href: "/buyers/first-time-buyers", label: "First-time buyers" },
  {
    href: "/buyers/luxury-homes-las-vegas",
    label: "Luxury home buyers",
  },
  { href: "/listings", label: "Current listings" },
  { href: "/neighborhoods", label: "Neighborhood guide" },
];

const SELLER_LINKS: SiteLink[] = [
  { href: "/sellers", label: "Sellers hub" },
  { href: "/sellers/move-up", label: "Move-up sellers" },
  { href: "/sellers/downsizing", label: "Downsizing" },
  { href: "/sellers/relocation", label: "Relocation sellers" },
  { href: "/sellers/divorce-probate", label: "Divorce & probate" },
  { href: "/home-valuation", label: "Free home valuation" },
];

const MARKET_LINKS: SiteLink[] = [
  { href: "/market-report", label: "Market report" },
  { href: "/market-update", label: "Market update" },
  { href: "/market-insights", label: "Market insights" },
  { href: "/listings", label: "Live MLS listings" },
];

const ANTHEM_CORE: SiteLink[] = [
  { href: "/listings", label: "Anthem homes for sale" },
  {
    href: "/55-plus-communities/sun-city-anthem",
    label: "Sun City Anthem homes",
  },
  {
    href: "/55-plus-communities/solera-anthem",
    label: "Solera at Anthem homes",
  },
  {
    href: "/neighborhoods/anthem-country-club",
    label: "Anthem Country Club",
  },
  {
    href: "/neighborhoods/anthem-highlands",
    label: "Anthem Highlands",
  },
  {
    href: "/neighborhoods/anthem-coventry",
    label: "Anthem Coventry",
  },
  {
    href: "/neighborhoods/madeira-canyon",
    label: "Madeira Canyon",
  },
  { href: "/home-valuation", label: "Anthem home valuation" },
  { href: "/faq", label: "Anthem FAQs" },
  { href: "/contact", label: "Contact Dr. Jan" },
];

function withoutCurrent(links: SiteLink[], pathname: string): SiteLink[] {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  return links.filter((link) => link.href !== normalized);
}

function pickCluster(pathname: string): LinkCluster {
  if (pathname.startsWith("/55-plus-communities")) {
    return {
      id: "related-55plus",
      title: "Compare nearby 55+ communities",
      links: withoutCurrent(PLUS_55_LINKS, pathname).concat([
        { href: "/sellers/downsizing", label: "Downsizing in Anthem" },
        { href: "/buyers", label: "55+ buyer representation" },
      ]),
    };
  }

  if (pathname.startsWith("/neighborhoods")) {
    return {
      id: "related-neighborhoods",
      title: "Explore nearby neighborhoods",
      links: withoutCurrent(NEIGHBORHOOD_LINKS, pathname).concat([
        { href: "/listings", label: "Homes for sale near Anthem" },
        { href: "/55-plus-communities", label: "55+ communities" },
      ]),
    };
  }

  if (pathname.startsWith("/buyers")) {
    return {
      id: "related-buyers",
      title: "Buyer resources",
      links: withoutCurrent(BUYER_LINKS, pathname).concat([
        { href: "/luxury-homes", label: "Luxury Anthem homes" },
        {
          href: "/55-plus-communities/sun-city-anthem",
          label: "Sun City Anthem for buyers",
        },
      ]),
    };
  }

  if (pathname.startsWith("/sellers") || pathname === "/home-valuation") {
    return {
      id: "related-sellers",
      title: "Seller resources",
      links: withoutCurrent(SELLER_LINKS, pathname).concat([
        { href: "/market-report", label: "Anthem market report" },
        { href: "/services", label: "Full seller services" },
      ]),
    };
  }

  if (pathname.startsWith("/market-")) {
    return {
      id: "related-market",
      title: "Market intelligence",
      links: withoutCurrent(MARKET_LINKS, pathname).concat([
        { href: "/home-valuation", label: "Get a home valuation" },
        { href: "/sellers", label: "Sell in Anthem Henderson" },
      ]),
    };
  }

  if (
    pathname === "/luxury-homes" ||
    pathname === "/new-construction" ||
    pathname === "/investment-properties" ||
    pathname === "/relocation" ||
    pathname === "/services"
  ) {
    return {
      id: "related-services",
      title: "Related Anthem services",
      links: withoutCurrent(
        [
          { href: "/luxury-homes", label: "Luxury & Country Club" },
          { href: "/new-construction", label: "New construction" },
          { href: "/investment-properties", label: "Investment properties" },
          { href: "/relocation", label: "Relocation to Henderson" },
          { href: "/services", label: "All services" },
          { href: "/listings", label: "Browse listings" },
          ...ANTHEM_CORE.slice(1, 4),
        ],
        pathname,
      ),
    };
  }

  return {
    id: "related-anthem",
    title: "Explore Anthem Henderson",
    links: withoutCurrent(ANTHEM_CORE, pathname),
  };
}

/** Contextual related links for the current route (max 8). */
export function getRelatedLinks(pathname: string): LinkCluster {
  const cluster = pickCluster(pathname || "/");
  return {
    ...cluster,
    links: cluster.links.slice(0, 8),
  };
}

/** ItemList schema for related internal links (AEO entity graph). */
export function generateRelatedLinksItemListSchema(
  pathname: string,
  baseUrl: string,
) {
  const cluster = getRelatedLinks(pathname);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${baseUrl}${pathname === "/" ? "" : pathname}#related-links`,
    name: cluster.title,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: cluster.links.length,
    itemListElement: cluster.links.map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.label,
      url: `${baseUrl}${link.href}`,
    })),
  };
}
