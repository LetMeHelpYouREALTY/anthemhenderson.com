import type { Metadata } from "next";
import Script from "next/script";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/react";
import RouteJsonLd from "@/components/seo/RouteJsonLd";
import RealScoutScript from "@/components/realscout/RealScoutScript";
import AIChatWidgetLazy from "@/components/chat/AIChatWidgetLazy";
import { createPageMetadata, normalizePath } from "@/lib/page-seo";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  const pathname = normalizePath((await headers()).get("x-pathname") || "/");
  const pageMeta = createPageMetadata(pathname);
  const pageTitle =
    typeof pageMeta.title === "string"
      ? pageMeta.title
      : "Homes for Sale in Anthem Henderson, NV";

  // Preserve absolute titles (e.g. homepage) — do not wrap them in the template.
  const titleIsAbsolute =
    typeof pageMeta.title === "object" &&
    pageMeta.title !== null &&
    "absolute" in pageMeta.title;

  return {
    ...pageMeta,
    metadataBase: new URL(siteConfig.url),
    title: titleIsAbsolute
      ? pageMeta.title
      : {
          default: `${pageTitle} | Anthem Henderson | Homes By Dr. Jan Duffy`,
          template: "%s | Anthem Henderson | Homes By Dr. Jan Duffy",
        },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.className} dark`}>
      <head>
        <link rel="preconnect" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://d1buiexcd5gara.cloudfront.net" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <RouteJsonLd />
        <RealScoutScript />
        {children}
        <AIChatWidgetLazy />
        <Analytics />
        {/* Follow Up Boss visitor tracker (WT-XQHVYQWW). Keep on every page; widgetbe.com is allowed in next.config.js. */}
        <Script
          id="fub-widget-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`,
          }}
        />
      </body>
    </html>
  );
}
