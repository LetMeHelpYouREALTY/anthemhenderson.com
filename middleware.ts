import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Google sometimes crawls SearchAction urlTemplate literals
 * (`/listings?q={search_term_string}`). Collapse those to the clean listings URL
 * so GSC stops reporting them as "Page with redirect" / soft-404 crawl waste.
 */
function isSearchActionTemplateQuery(value: string | null): boolean {
  if (!value) return false;
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    // Literal "%" in query already-decoded params must not crash middleware
    decoded = value;
  }
  const trimmed = decoded.trim();
  return (
    trimmed === "{search_term_string}" ||
    trimmed === "search_term_string" ||
    /\{search_term_string\}/i.test(trimmed)
  );
}

export function middleware(request: NextRequest) {
  const hostname = (request.headers.get("host") || "")
    .toLowerCase()
    .split(":")[0];
  const pathname = request.nextUrl.pathname || "/";
  const searchParams = request.nextUrl.searchParams;

  // GSC / GBP primary host: force apex → www (belt + suspenders with next.config)
  if (hostname === "anthemhenderson.com") {
    const www = request.nextUrl.clone();
    www.hostname = "www.anthemhenderson.com";
    www.protocol = "https:";
    www.port = "";
    return NextResponse.redirect(www, 308);
  }

  if (
    pathname === "/listings" &&
    isSearchActionTemplateQuery(searchParams.get("q"))
  ) {
    const clean = request.nextUrl.clone();
    clean.search = "";
    clean.pathname = "/listings";
    return NextResponse.redirect(clean, 308);
  }

  const response = NextResponse.next();
  response.headers.set("x-domain", hostname);
  response.headers.set("x-pathname", pathname);
  response.headers.set("x-url", request.nextUrl.href);
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon|images|videos|realty|robots|sitemap).*)",
  ],
};
