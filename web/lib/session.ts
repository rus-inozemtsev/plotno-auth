/**
 * @see https://better-auth.com/docs/concepts/session-management
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 * @see https://react.dev/reference/react/cache
 */
import { headers } from "next/headers";
import { cache } from "react";
import { authApiUrl } from "@/lib/auth-api-url";
import type { Locale } from "@/lib/locales";

/** Signed-in user, as the pages show it. */
export interface SessionUser {
  name: string;
  email: string;
  /** Address of the avatar. */
  image: string | null;
  /** Language of the products, or null if none is chosen. */
  language: Locale | null;
}

/**
 * Returns the user of the current request.
 *
 * - asks the auth API once during the request
 * - sends the cookies of the request to the auth API
 * - throws an error if the API answers with an error
 * - returns the user, or null if there is no valid session
 */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const cookie = (await headers()).get("cookie") ?? "";
  const response = await fetch(
    authApiUrl("/api/auth/get-session?disableRefresh=true"),
    {
      headers: { cookie },
      cache: "no-store",
    },
  );
  if (!response.ok) {
    throw new Error(`Auth API answered with status ${response.status}`);
  }
  const session: { user: SessionUser } | null = await response.json();
  return session?.user ?? null;
});
