/**
 * @see https://better-auth.com/docs/concepts/client#error-codes
 */
import type { ErrorCode } from "@/lib/forms/error-code";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Error returned by the auth client. */
export interface AuthError {
  code?: string;
  status: number;
}

/** Status of a request that exceeded the rate limit. */
const TOO_MANY_REQUESTS = 429;

/**
 * Returns the text of an auth error for the user.
 *
 * - handles the rate limit status
 * - looks up the message by the error code
 * - falls back to a general message
 */
export function errorText(error: AuthError, locale: Locale): string {
  const { codes, rateLimit, unknown } = messages[locale].errors;
  if (error.status === TOO_MANY_REQUESTS) {
    return rateLimit;
  }
  return codes[error.code ?? ""] ?? unknown;
}

/** Codes of the texts for the reasons why a field was not accepted, by the name of the field. */
const textCodes: Record<string, Partial<Record<string, string>>> = {
  name: { required: "INVALID_NAME", tooLong: "INVALID_NAME" },
  email: { required: "EMAIL_REQUIRED", invalid: "INVALID_EMAIL" },
  password: {
    required: "PASSWORD_REQUIRED",
    tooShort: "PASSWORD_TOO_SHORT",
    tooLong: "PASSWORD_TOO_LONG",
  },
  currentPassword: { required: "CURRENT_PASSWORD_REQUIRED" },
  newPassword: {
    required: "NEW_PASSWORD_REQUIRED",
    tooShort: "PASSWORD_TOO_SHORT",
    tooLong: "PASSWORD_TOO_LONG",
  },
} satisfies Record<string, Partial<Record<ErrorCode, string>>>;

/**
 * Returns the text about a field that was not accepted.
 *
 * - finds the code of the text by the field and the reason of the form check
 * - uses the reason itself if it is a code of the auth API
 * - falls back to a general message
 */
export function fieldErrorText(
  name: string,
  reason: string,
  locale: Locale,
): string {
  const { codes, unknown } = messages[locale].errors;
  return codes[textCodes[name]?.[reason] ?? reason] ?? unknown;
}

/** Names of the fields to which the error codes of the auth API refer. */
const fieldNames: Record<string, string[]> = {
  INVALID_EMAIL: ["email"],
  INVALID_NAME: ["name"],
  INVALID_PASSWORD: ["currentPassword"],
  PASSWORD_TOO_LONG: ["password", "newPassword"],
  PASSWORD_TOO_SHORT: ["password", "newPassword"],
};

/** Finds the field of a form to which an error of the auth API refers. */
export function invalidFieldName(
  error: AuthError,
  names: string[],
): string | undefined {
  return fieldNames[error.code ?? ""]?.find((name) => names.includes(name));
}
