/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/sign-in-flow#consent-page
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 */
import { headers } from "next/headers";
import { authApiUrl } from "@/lib/auth-api-url";

/**
 * Returns the name of the application that requests access.
 *
 * - sends the identifier of the application and the cookies of the visitor to the auth API
 * - returns the name, or null if the API does not know the application or the visitor
 */
export async function getOAuthAppName(
  clientId: string,
): Promise<string | null> {
  const url = authApiUrl("/api/auth/oauth2/public-client");
  url.searchParams.set("client_id", clientId);
  const cookie = (await headers()).get("cookie") ?? "";
  const response = await fetch(url, { headers: { cookie }, cache: "no-store" });
  if (!response.ok) {
    return null;
  }
  const app: { client_name?: string } = await response.json();
  return app.client_name ?? null;
}
