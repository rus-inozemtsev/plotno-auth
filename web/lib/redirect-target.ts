/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/sign-in-flow#how-the-redirect-works
 */

/** Name of the query parameter with the address to open after sign-in. */
const parameter = "redirect";

/** Address at which an application starts the sign-in. */
const authorizePath = "/api/auth/oauth2/authorize";

/** Parameters of an application's request that are repeated after sign-in. */
const authorizeParameters = [
  "response_type",
  "client_id",
  "redirect_uri",
  "scope",
  "state",
  "code_challenge",
  "code_challenge_method",
  "nonce",
  "resource",
];

/** Query parameters of a page. */
type SearchParams = Record<string, string | string[] | undefined>;

/**
 * Builds the address that repeats the request of an application.
 *
 * - copies the parameters of the request from the query of the page
 * - appends them to the authorization address
 */
function authorizeTarget(searchParams: SearchParams): string {
  const query = new URLSearchParams();
  for (const name of authorizeParameters) {
    for (const value of [searchParams[name] ?? []].flat()) {
      query.append(name, value);
    }
  }
  return `${authorizePath}?${query}`;
}

/**
 * Finds the address to open after sign-in.
 *
 * - if an application opened the page — returns the address that repeats its request
 * - otherwise takes the redirect parameter from the query
 * - returns the profile page if the parameter is missing or repeated
 */
export function redirectTarget(searchParams: SearchParams): string {
  if (searchParams.client_id) {
    return authorizeTarget(searchParams);
  }
  const value = searchParams[parameter];
  return typeof value === "string" && value ? value : "/";
}

/**
 * Adds the address to open after sign-in to a link.
 *
 * - returns the path unchanged if the target is the profile page
 * - otherwise appends the target as a query parameter
 */
export function withRedirect(path: string, target: string): string {
  return target === "/"
    ? path
    : `${path}?${parameter}=${encodeURIComponent(target)}`;
}
