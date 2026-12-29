import { NextResponse, type NextRequest } from "next/server";
import { isMaintenanceMode, MAINTENANCE_PATH } from "@/lib/maintenance";
import {
  getStagingPassword,
  STAGING_COOKIE,
  STAGING_LOGIN_PATH,
  STAGING_LOGIN_SUBMIT_PATH,
  stagingToken,
} from "@/lib/staging-login";

/**
 * While maintenance mode is on, every page request is answered with the
 * maintenance page (the URL in the address bar stays the same) and marked
 * noindex so search engines don't store it. When it's off, the maintenance
 * page itself sends visitors home.
 *
 * Where STAGING_PASSWORD is set, visitors log in first (see lib/staging-login).
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const stagingPassword = getStagingPassword();

  if (stagingPassword) {
    if (pathname === STAGING_LOGIN_PATH || pathname === STAGING_LOGIN_SUBMIT_PATH) {
      return NextResponse.next({ headers: PRIVATE_HEADERS });
    }
    if (request.cookies.get(STAGING_COOKIE)?.value !== (await stagingToken(stagingPassword))) {
      const login = new URL(STAGING_LOGIN_PATH, request.url);
      login.searchParams.set("next", `${pathname}${search}`);
      return NextResponse.redirect(login, { status: 303, headers: PRIVATE_HEADERS });
    }
  } else if (pathname === STAGING_LOGIN_PATH) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const response = maintenanceResponse(request);
  if (stagingPassword) {
    for (const [name, value] of Object.entries(PRIVATE_HEADERS)) response.headers.set(name, value);
  }
  return response;
}

/** Staging and maintenance responses: never stored by search engines or caches. */
const PRIVATE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "no-store",
};

function maintenanceResponse(request: NextRequest): NextResponse {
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
  for (const [name, value] of Object.entries(PRIVATE_HEADERS)) response.headers.set(name, value);
  return response;
}

export const config = {
  matcher: [
    // Pages only: skip Next.js assets, image optimisation and any file with an
    // extension (logos, photos, favicon, robots.txt, sitemap.xml).
    "/((?!_next/static|_next/image|.*\\..*).*)",
  ],
};
