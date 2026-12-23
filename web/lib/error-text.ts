/**
 * @see https://better-auth.com/docs/concepts/client#error-codes
 */
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Error returned by the auth client. */
interface AuthError {
  code?: string;
  status: number;
}

/**
 * Returns the text of an auth error for the user.
 *
 * - handles the rate limit status
 * - looks up the message by the error code
 * - falls back to a general message
 */
export function errorText(error: AuthError, locale: Locale): string {
  const { codes, rateLimit, unknown } = messages[locale].errors;
  if (error.status === 429) {
    return rateLimit;
  }
  return codes[error.code ?? ""] ?? unknown;
}
