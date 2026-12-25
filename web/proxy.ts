/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 * @see https://nextjs.org/docs/app/api-reference/functions/next-response#rewrite
 * @see https://better-auth.com/docs/plugins/oauth-provider#expose-the-well-known-metadata
 */
import { type NextRequest, NextResponse } from "next/server";
import { authApiUrl } from "@/lib/auth-api-url";
import { localizePath } from "@/lib/locales";
import { visitorLocale } from "@/lib/visitor-locale";

/** Pages for visitors that have an address without a language. */
const visitorPages = [
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/reset-password",
  "/consent",
];

/**
 * Selects the language of a page whose address has none.
 *
 * - finds the language of the visitor
 * - renders the page in that language at the same address
 */
function localizeVisitorPage(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;
  const locale = visitorLocale(
    (name) => request.cookies.get(name)?.value,
    request.headers.get("accept-language"),
  );
  const path = localizePath(locale, pathname);
  return path === pathname
    ? NextResponse.next()
    : NextResponse.rewrite(new URL(`${path}${search}`, request.url));
}

/**
 * Routes requests to the auth API and to the pages.
 *
 * - selects the language of the pages whose address has none
 * - rewrites the other requests to the address of the API with the same path and query
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (visitorPages.includes(pathname)) {
    return localizeVisitorPage(request);
  }
  return NextResponse.rewrite(authApiUrl(`${pathname}${search}`));
}

export const config = {
  matcher: [
    "/api/auth/:path*",
    "/.well-known/oauth-authorization-server/api/auth",
    "/sign-in",
    "/sign-up",
    "/forgot-password",
    "/reset-password",
    "/consent",
  ],
};
