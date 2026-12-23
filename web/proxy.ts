/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 * @see https://nextjs.org/docs/app/api-reference/functions/next-response#rewrite
 * @see https://better-auth.com/docs/plugins/oauth-provider#expose-the-well-known-metadata
 */
import { type NextRequest, NextResponse } from "next/server";
import { authApiUrl } from "@/lib/auth-api-url";

/**
 * Forwards authentication requests to the auth API.
 *
 * - keeps the path and the query of the request
 * - rewrites the request to the address of the API
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  return NextResponse.rewrite(authApiUrl(`${pathname}${search}`));
}

export const config = {
  matcher: [
    "/api/auth/:path*",
    "/.well-known/oauth-authorization-server/api/auth",
  ],
};
