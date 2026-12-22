import { NextResponse, type NextRequest } from "next/server";
import { isMaintenanceMode, MAINTENANCE_PATH } from "@/lib/maintenance";

/**
 * While maintenance mode is on, every page request is answered with the
 * maintenance page (the URL in the address bar stays the same) and marked
 * noindex so search engines don't store it. When it's off, the maintenance
 * page itself sends visitors home.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const onMaintenancePage = pathname === MAINTENANCE_PATH;

  if (!isMaintenanceMode()) {
    return onMaintenancePage
      ? NextResponse.redirect(new URL("/", request.url))
      : NextResponse.next();
  }

  const response = onMaintenancePage
    ? NextResponse.next()
    : NextResponse.rewrite(new URL(MAINTENANCE_PATH, request.url));
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: [
    // Pages only: skip Next.js assets, image optimisation and any file with an
    // extension (logos, photos, favicon, robots.txt, sitemap.xml).
    "/((?!_next/static|_next/image|.*\\..*).*)",
  ],
};
