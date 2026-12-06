/**
 * Single source of truth for Google Business Profile NAP fields used in
 * JSON-LD and visible chrome. Must match the live GBP listing exactly.
 *
 * GBP (locations/17522619292212217730):
 * - Name: Anthem Henderson | Homes By Dr. Jan Duffy
 * - Address: 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134
 * - Hours: 8:00 AM–8:00 PM, seven days
 * - Phone: (702) 500-0453
 * - Website: https://www.anthemhenderson.com/
 */

import { officeInfo, siteConfig } from "@/lib/site-config";

export const GBP_PHONE_DISPLAY = officeInfo.phone;
export const GBP_PHONE_TEL = "+17025000453";
export const GBP_WEBSITE = siteConfig.websiteUri;
export const GBP_HOST = siteConfig.url; // https://www.anthemhenderson.com (no trailing slash)

export function gbpPostalAddress() {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: officeInfo.address.street,
    addressLocality: officeInfo.address.city,
    addressRegion: officeInfo.address.state,
    postalCode: officeInfo.address.zip,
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
