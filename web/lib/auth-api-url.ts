/**
 * @see https://nextjs.org/docs/app/guides/environment-variables
 */

/**
 * Builds the address of an auth API endpoint.
 *
 * - reads the base address of the API from the environment on every call
 * - throws an error if the address is not set
 * - joins the base address with the path
 */
export function authApiUrl(path: string): URL {
  const base = process.env.AUTH_API_URL;
  if (!base) {
    throw new Error("Environment variable AUTH_API_URL is not set");
  }
  return new URL(path, base);
}
