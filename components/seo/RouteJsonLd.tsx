"use client";

import { usePathname } from "next/navigation";
import SchemaScript from "@/components/SchemaScript";
import { buildPageSchemas, normalizePath } from "@/lib/page-seo";

/**
 * Per-route WebPage + Breadcrumb + FAQ JSON-LD.
 * Uses the App Router pathname so the root layout can stay static.
 */
export default function RouteJsonLd() {
  const pathname = normalizePath(usePathname() || "/");
  const pageSchemas = buildPageSchemas(pathname);

  return <SchemaScript id="route-seo-schema" schema={pageSchemas} />;
}
