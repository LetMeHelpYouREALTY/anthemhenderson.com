/**
 * Single source of truth for Google Business Profile NAP fields used in
 * JSON-LD and visible chrome. Must match the live GBP listing exactly.
 *
 * GBP pasted 2026-12-31 and confirmed by share link
 * https://share.google/Gtae6Okyce345QRbq
 * (kgmid /g/11_29bd0p_, query "Anthem Henderson | Homes By Dr. Jan Duffy"):
 * - Name: Anthem Henderson | Homes By Dr. Jan Duffy
 * - Category: Real estate agent
 * - Phone: (702) 500-0453
 * - Website: https://www.anthemhenderson.com/
 * - Location: 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134
 * - Service area: Las Vegas, NV 89044, USA and Anthem, Henderson, NV 89052, USA
 * - Hours: Sunday–Saturday 8:00 AM–8:00 PM
 * - Special hours: Dec 31, 2026 Closed; Jan 1, 2027 Closed
 * - Opening date: September 2007
 * - Service options: Offers online appointments
 * - Place ID: ChIJMYrWpg2VyIARd_POga6QLN0
 * - Review link: https://g.page/r/CXfzzoGukCzdEBI/review
 */

import { officeInfo, siteConfig } from "@/lib/site-config";

export const GBP_PHONE_DISPLAY = officeInfo.phone;
export const GBP_PHONE_TEL = "+17025000453";
export const GBP_WEBSITE = siteConfig.websiteUri;
export const GBP_HOST = siteConfig.url; // https://www.anthemhenderson.com (no trailing slash)
export const GBP_PROFILE_ID = "17522619292212217730";
export const GBP_STORE_CODE = "18061263362372783358";
/** Place ID from the live Business Profile metadata, confirmed 2026-12-31. */
export const GBP_PLACE_ID = "ChIJMYrWpg2VyIARd_POga6QLN0";
export const GBP_MAPS_CID = "15937272260533875575";
export const GBP_KGMID = "/g/11_29bd0p_";
export const GBP_PROFILE_URL = `https://business.google.com/n/${GBP_PROFILE_ID}/searchprofile`;
export const GBP_SHARE_URL = "https://share.google/Gtae6Okyce345QRbq";

/** Exact GBP location string. */
export const GBP_ADDRESS_FULL = officeInfo.address.full;
export const GBP_STREET = officeInfo.address.street;
export const GBP_POSTAL_CODE = officeInfo.address.postalCode;

export const GBP_CATEGORY = "Real estate agent";
export const GBP_FOUNDING_DATE = "2007-09";
export const GBP_OPENING_DATE_DISPLAY = "September 2007";
export const GBP_ONLINE_APPOINTMENTS = "Offers online appointments";

export const GBP_DESCRIPTION =
  "Dr. Jan Duffy is the Listing Specialist for the Anthem master plan in Henderson, covering ZIP codes 89052 and 89044. We help buyers and sellers in Sun City Anthem, Solera, Anthem Country Club, Anthem Highlands, Coventry, and Terra Bella. Because home values vary by community, lot, views, floor plan, and HOA, every valuation starts with closed Anthem sales rather than ZIP-wide averages. Sellers receive pricing and a listing plan grounded in sales from their own community. Buyers can compare homes side by side, including those in Sun City Anthem and Solera, the age-qualified 55+ communities. Equal Housing Opportunity.";

export const GBP_SERVICE_AREAS = [
  "Las Vegas, NV 89044, USA",
  "Anthem, Henderson, NV 89052, USA",
] as const;

export const GBP_SOCIAL_PROFILES = [
  "https://www.linkedin.com/in/drjanduffy",
  "https://x.com/DrJanDuffy",
  "https://www.youtube.com/@DrDuffy",
  "https://www.facebook.com/DrJanDuffy",
  "https://www.instagram.com/drjanduffy",
] as const;

/** Special hours from the live GBP. Closed days use 00:00–00:00. */
export const GBP_SPECIAL_HOURS = [
  {
    date: "2026-12-31",
    label: "New Year's Eve",
    displayDate: "Dec 31, 2026",
    closed: true,
  },
  {
    date: "2027-01-01",
    label: "New Year's Day",
    displayDate: "Jan 1, 2027",
    closed: true,
  },
] as const;

/** Book a 15-minute call */
export const BOOK_CALL_URL =
  "https://calendly.com/drjanduffy/15min?utm_source=anthemhenderson-com&utm_medium=website&utm_campaign=book-a-call";
/** Google reviews for this place ID */
export const GBP_REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${GBP_PLACE_ID}`;
/** Official Ask for reviews link from the Business Profile. */
export const GBP_WRITE_REVIEW_URL = "https://g.page/r/CXfzzoGukCzdEBI/review";

const ADDRESS_QUERY = encodeURIComponent(GBP_ADDRESS_FULL);
/** Business name plus street address so the embed pins the GBP listing. */
const MAP_QUERY = encodeURIComponent(`${siteConfig.name}, ${GBP_ADDRESS_FULL}`);

export const GBP_MAPS_URL = `https://maps.google.com/maps?cid=${GBP_MAPS_CID}`;
export const GBP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${ADDRESS_QUERY}&destination_place_id=${GBP_PLACE_ID}`;
export const GBP_MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`;
export const GBP_OFFICE_MAP_PATH = "/office-map";

export function gbpPostalAddress() {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: GBP_STREET,
    addressLocality: officeInfo.address.city,
    addressRegion: officeInfo.address.state,
    postalCode: GBP_POSTAL_CODE,
    addressCountry: "US" as const,
  };
}

export function gbpOpeningHoursSpecification() {
  const regular = {
    "@type": "OpeningHoursSpecification" as const,
    dayOfWeek: [...officeInfo.hours.days],
    opens: officeInfo.hours.opens,
    closes: officeInfo.hours.closes,
  };

  const special = GBP_SPECIAL_HOURS.map((entry) => ({
    "@type": "OpeningHoursSpecification" as const,
    opens: "00:00",
    closes: "00:00",
    validFrom: entry.date,
    validThrough: entry.date,
  }));

  return [regular, ...special];
}

export function gbpSpecialOpeningHoursSpecification() {
  return GBP_SPECIAL_HOURS.map((entry) => ({
    "@type": "OpeningHoursSpecification" as const,
    opens: "00:00",
    closes: "00:00",
    validFrom: entry.date,
    validThrough: entry.date,
    description: `${entry.label}: Closed`,
  }));
}

export function gbpAreaServed() {
  return GBP_SERVICE_AREAS.map((name) => ({
    "@type": "Place" as const,
    name,
  }));
}

/** Absolute www URL for path (GSC / canonical host). */
export function wwwUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  if (!path || path === "/") return GBP_HOST;
  return `${GBP_HOST}${path.startsWith("/") ? path : `/${path}`}`;
}

type AgentExtras = Record<string, unknown>;

/**
 * RealEstateAgent node aligned to GBP. Spread into page schemas so every
 * route that emits agent markup shares the same NAP + hours + www website.
 */
export function gbpRealEstateAgentNode(extras: AgentExtras = {}) {
  return {
    "@type": "RealEstateAgent" as const,
    name: siteConfig.name,
    url: GBP_WEBSITE,
    telephone: GBP_PHONE_TEL,
    email: "homes@heyberkshire.com",
    description: GBP_DESCRIPTION,
    address: gbpPostalAddress(),
    openingHoursSpecification: gbpOpeningHoursSpecification(),
    specialOpeningHoursSpecification: gbpSpecialOpeningHoursSpecification(),
    areaServed: gbpAreaServed(),
    foundingDate: GBP_FOUNDING_DATE,
    hasMap: GBP_MAPS_URL,
    sameAs: [...GBP_SOCIAL_PROFILES],
    ...extras,
  };
}
