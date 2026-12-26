/**
 * @see https://bun.sh/docs/runtime/env
 */

/**
 * Reads a required environment variable.
 *
 * - looks up the variable by name
 * - throws an error if the variable is missing or empty
 * - returns the value
 */
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Environment variable ${name} is not set`);
  }
  return value;
}

/** Origin of the public address that the service had before the current one. */
const previousUrl = process.env.PREVIOUS_URL
  ? new URL(process.env.PREVIOUS_URL).origin
  : undefined;

/** Settings of the service. All of them come from the environment. */
export const env = {
  /** Connection string of the Postgres database. */
  databaseUrl: required("DATABASE_URL"),
  /** Public address of the web application, used in links and cookies. */
  publicUrl: required("PUBLIC_URL"),
  /** Previous public address, at which the service also works. */
  previousUrl,
  /** Issuer of the tokens. Unset means the address of the auth API on the public address. */
  tokenIssuer: process.env.TOKEN_ISSUER || undefined,
  /** Secret that signs cookies and tokens. */
  secret: required("BETTER_AUTH_SECRET"),
  /** API key of Resend. */
  resendApiKey: required("RESEND_API_KEY"),
  /** Sender of the emails. */
  emailFrom: required("EMAIL_FROM"),
  /** Domain on which the session cookie is shared. Unset means the host of the public address only. */
  cookieDomain: process.env.COOKIE_DOMAIN || undefined,
  /** Origins that are allowed as redirect targets after sign-in. */
  trustedOrigins: `${process.env.TRUSTED_ORIGINS ?? ""},${previousUrl ?? ""}`
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  /** Port on which the service listens. */
  port: Number(process.env.PORT ?? 3000),
};
