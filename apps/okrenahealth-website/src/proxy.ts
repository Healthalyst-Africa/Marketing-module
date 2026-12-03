import { NextResponse, type NextRequest } from "next/server";
import {
  isSiteUnderMaintenance,
  SITE_MAINTENANCE_CONTENT,
  SITE_MAINTENANCE_RETRY_AFTER_SECONDS,
  SITE_MAINTENANCE_ROUTE,
} from "~/features/site-maintenance/config/site-maintenance";

/**
 * Hides the whole site behind the holding page while `MAINTENANCE_MODE` is
 * on. Pages show the holding page at their own address and API routes refuse
 * the request, both with 503 Service Unavailable so search engines treat the
 * outage as temporary and do not index the holding page.
 */
export function proxy(request: NextRequest) {
  if (!isSiteUnderMaintenance()) {
    return NextResponse.next();
  }

  const unavailableHeaders = {
    "Retry-After": String(SITE_MAINTENANCE_RETRY_AFTER_SECONDS),
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
  };

  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      {
        status: "unavailable",
        message: SITE_MAINTENANCE_CONTENT.unavailableRequestMessage,
      },
      { status: 503, headers: unavailableHeaders }
    );
  }

  return NextResponse.rewrite(new URL(SITE_MAINTENANCE_ROUTE, request.url), {
    status: 503,
    headers: unavailableHeaders,
  });
}

export const config = {
  // Everything except the files the holding page itself needs: built
  // scripts and styles, optimised images, and images and fonts from `public/`.
  matcher: [
    "/((?!_next/static|_next/image|.*\\.(?:jpg|jpeg|png|webp|avif|gif|svg|ico|woff2?)$).*)",
  ],
};
