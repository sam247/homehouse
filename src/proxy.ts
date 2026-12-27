import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { OFFLINE_HTML } from "@/lib/offlinePage";

/**
 * Takes the whole site offline when SITE_OFFLINE=1 (redeploy to apply either
 * way). 503 + Retry-After tells search engines the outage is temporary;
 * robots.txt stays up because a 503 there would halt crawling altogether.
 */
function offlineResponse(isApi: boolean) {
  const headers = { "Retry-After": "86400", "Cache-Control": "no-store" };
  if (isApi) return NextResponse.json({ error: "offline" }, { status: 503, headers });
  return new NextResponse(OFFLINE_HTML, {
    status: 503,
    headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}

function getCanonicalUrl() {
  const siteUrl = process.env.SITE_URL;
  if (!siteUrl || process.env.NODE_ENV !== "production") return null;

  try {
    return new URL(siteUrl);
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApi = pathname === "/api" || pathname.startsWith("/api/");
  if (process.env.SITE_OFFLINE === "1") return offlineResponse(isApi);
  if (isApi || pathname === "/sitemap.xml") return NextResponse.next();

  const canonicalUrl = getCanonicalUrl();
  if (!canonicalUrl) return NextResponse.next();

  const forwardedHost = request.headers.get("x-forwarded-host");
  const hostHeader = request.headers.get("host");
  const requestHost = (forwardedHost ?? hostHeader ?? "").split(":")[0];
  const requestProtocol =
    request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");
  const canonicalProtocol = canonicalUrl.protocol.replace(":", "");

  if (!requestHost) return NextResponse.next();

  const shouldRedirect =
    requestHost !== canonicalUrl.hostname || requestProtocol !== canonicalProtocol;

  if (!shouldRedirect) return NextResponse.next();

  const target = request.nextUrl.clone();
  target.protocol = canonicalUrl.protocol;
  target.host = canonicalUrl.host;

  return NextResponse.redirect(target, 308);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4)$).*)",
  ],
};
