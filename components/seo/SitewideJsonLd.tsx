import SchemaScript from "@/components/SchemaScript";
import {
  combineSchemas,
  generateOrganizationSchema,
  generateRealEstateAgentSchema,
  generateWebSiteSchema,
} from "@/lib/schema";

/**
 * Sitewide LocalBusiness / WebSite / Organization JSON-LD.
 * Kept as a server component so crawlers get entity markup without JS.
 */
export default function SitewideJsonLd() {
  const sitewide = combineSchemas(
    generateRealEstateAgentSchema(),
    generateWebSiteSchema(),
    generateOrganizationSchema(),
  );

  return <SchemaScript id="sitewide-seo-schema" schema={sitewide} />;
}
