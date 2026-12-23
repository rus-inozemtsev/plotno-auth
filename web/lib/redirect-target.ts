/** Name of the query parameter with the address to open after sign-in. */
const parameter = "redirect";

/** Query parameters of a page. */
type SearchParams = Record<string, string | string[] | undefined>;

/**
 * Reads the address to open after sign-in.
 *
 * - takes the redirect parameter from the query
 * - returns the profile page if the parameter is missing or repeated
 */
export function redirectTarget(searchParams: SearchParams): string {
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
