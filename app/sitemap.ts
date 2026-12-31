import { MetadataRoute } from "next";
import { getAllSeoPaths, getPageSeo } from "@/lib/page-seo";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only www URLs — matches GSC primary host and GBP websiteUri host
  const baseUrl = siteConfig.url;
  /** Distant valley compare pages — live routes, low crawl priority vs Anthem villages. */
  const lowCrawlValley = new Set([
    "/neighborhoods/mountains-edge",
    "/neighborhoods/centennial-hills",
    "/neighborhoods/skye-canyon",
    "/neighborhoods/north-las-vegas",
  ]);

  const priorityFor = (path: string): number => {
    if (path === "/") return 1;
    if (
      path.startsWith("/55-plus-communities/sun-city-anthem") ||
      path.startsWith("/55-plus-communities/solera-anthem") ||
      path.startsWith("/55-plus-communities/terra-bella") ||
      path.startsWith("/neighborhoods/anthem-") ||
      path === "/neighborhoods/madeira-canyon" ||
      path === "/listings" ||
      path === "/contact" ||
      path === "/office-map" ||
      path === "/buyers" ||
      path === "/sellers"
    ) {
      return 0.9;
    }
    if (
      path.startsWith("/55-plus") ||
      path.startsWith("/neighborhoods/henderson")
    ) {
      return 0.85;
    }
    if (
      path.startsWith("/buyers") ||
      path.startsWith("/sellers") ||
      path === "/luxury-homes"
    ) {
      return 0.8;
    }
    if (path === "/site-map") return 0.4;
    if (lowCrawlValley.has(path)) return 0.35;
    if (
      path.startsWith("/neighborhoods/") &&
      !path.startsWith("/neighborhoods/anthem") &&
      path !== "/neighborhoods/madeira-canyon" &&
      path !== "/neighborhoods/henderson"
    ) {
      return 0.45;
    }
    return 0.7;
  };

  const changeFor = (
    path: string,
  ): MetadataRoute.Sitemap[0]["changeFrequency"] => {
    if (path === "/" || path === "/listings" || path.startsWith("/market"))
      return "weekly";
    return "monthly";
  };

  return (
    getAllSeoPaths()
      .filter((path) => path !== "/security-policy")
      // Keep distant valley pages live for human compare links; omit from sitemap crawl budget
      .filter((path) => !lowCrawlValley.has(path))
      .map((path) => {
        const seo = getPageSeo(path);
        return {
          url: path === "/" ? baseUrl : `${baseUrl}${path}`,
          lastModified: new Date(`${seo.lastModified}T12:00:00-08:00`),
          changeFrequency: changeFor(path),
          priority: priorityFor(path),
        };
      })
  );
}
