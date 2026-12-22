/**
 * Single source of truth for Google Business Profile NAP fields used in
 * JSON-LD and visible chrome. Must match the live GBP listing exactly.
 *
 * GBP (locations/17522619292212217730) — Verified 2026-12-07:
 * - Name: Anthem Henderson | Homes By Dr. Jan Duffy
 * - Hours: 8:00 AM–8:00 PM, seven days
 * - Phone: (702) 500-0453
 * - Website: https://www.anthemhenderson.com/
 * - Store code: 18061263362372783358
 */

import { officeInfo, siteConfig } from "@/lib/site-config";

export const GBP_PHONE_DISPLAY = officeInfo.phone;
export const GBP_PHONE_TEL = "+17025000453";
export const GBP_WEBSITE = siteConfig.websiteUri;
export const GBP_HOST = siteConfig.url; // https://www.anthemhenderson.com (no trailing slash)
export const GBP_PROFILE_ID = "17522619292212217730";
export const GBP_STORE_CODE = "18061263362372783358";
export const GBP_PLACE_ID = "ChIJ7XLw8ta5yIARjTZPjgHJWVQ";
export const GBP_PROFILE_URL = `https://business.google.com/n/${GBP_PROFILE_ID}/searchprofile`;
/** Brokerage + license line (shown where an office address used to be) */
export const GBP_ADDRESS_FULL = officeInfo.brokerLicenseLine;

/** Book a 15-minute call */
export const BOOK_CALL_URL =
  "https://calendly.com/drjanduffy/15min?utm_source=anthemhenderson-com&utm_medium=website&utm_campaign=book-a-call";
/** Google reviews for this place ID */
export const GBP_REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${GBP_PLACE_ID}`;

export function gbpPostalAddress() {
  return {
    "@type": "PostalAddress" as const,
    addressLocality: officeInfo.address.city,
    addressRegion: officeInfo.address.state,
    addressCountry: "US" as const,
  };
}

export function gbpOpeningHoursSpecification() {
  return [
    {
      "@type": "OpeningHoursSpecification" as const,
      dayOfWeek: [...officeInfo.hours.days],
      opens: officeInfo.hours.opens,
      closes: officeInfo.hours.closes,
    },
  ];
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
    address: gbpPostalAddress(),
    openingHoursSpecification: gbpOpeningHoursSpecification(),
    ...extras,
  };
}
