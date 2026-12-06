import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/** Explicit AI crawler allow signal (AEO / GEO 2026). */
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "cohere-ai",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
  "meta-externalfetcher",
  "YouBot",
  "Diffbot",
  "CCBot",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  // GSC primary host is www — sitemap + host must never emit apex URLs
  const primaryHost = siteConfig.url; // https://www.anthemhenderson.com
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/monitoring/"],
      },
      {
        userAgent: AI_CRAWLERS,
        allow: ["/", "/llms.txt"],
      },
    ],
    sitemap: `${primaryHost}/sitemap.xml`,
    host: primaryHost,
  };
}
