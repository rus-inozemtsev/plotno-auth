/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 * @see https://nextjs.org/docs/app/api-reference/functions/next-response#rewrite
 * @see https://better-auth.com/docs/plugins/oauth-provider#expose-the-well-known-metadata
 */
import { type NextRequest, NextResponse } from "next/server";
import { authApiUrl } from "@/lib/auth-api-url";
import { isLocale, localeCookie, localizePath } from "@/lib/locales";

/** Pages that the auth API opens during the sign-in of an application. */
const oauthPages = ["/sign-in", "/consent"];

/**
 * Selects the language of a page that an application opened.
 *
 * - reads the language that the visitor chose from the cookie
 * - renders the page in that language at the same address
 * - leaves other requests unchanged
 */
function localizeOAuthPage(request: NextRequest): NextResponse {
  const { pathname, search, searchParams } = request.nextUrl;
  const locale = request.cookies.get(localeCookie)?.value;
  if (!searchParams.has("client_id") || !isLocale(locale)) {
    return NextResponse.next();
  }
  const path = localizePath(locale, pathname);
  return path === pathname
    ? NextResponse.next()
    : NextResponse.rewrite(new URL(`${path}${search}`, request.url));
}

/**
 * Routes requests to the auth API and to the pages.
 *
 * - selects the language of the pages that an application opened
 * - rewrites the other requests to the address of the API with the same path and query
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (oauthPages.includes(pathname)) {
    return localizeOAuthPage(request);
  }
  return NextResponse.rewrite(authApiUrl(`${pathname}${search}`));
}

export const config = {
  matcher: [
    "/api/auth/:path*",
    "/.well-known/oauth-authorization-server/api/auth",
    "/sign-in",
    "/consent",
  ],
};
