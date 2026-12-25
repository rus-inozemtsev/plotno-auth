/**
 * @see https://better-auth.com/docs/concepts/client#error-codes
 */
import {
  fieldNames,
  type InvalidField,
  invalidFieldCode,
} from "@/lib/invalid-field";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Error returned by the auth client. */
export interface AuthError {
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

/** Outcome of a form that was not accepted. */
export interface FormError {
  error?: string;
  invalidField?: InvalidField;
}

/**
 * Describes an auth error for a form.
 *
 * - returns the text with the name of the field if the error refers to a field
 * - otherwise returns the text for the whole form
 */
export function formError(error: AuthError, locale: Locale): FormError {
  const text = errorText(error, locale);
  const name = fieldNames[error.code ?? ""];
  return name ? { invalidField: { name, error: text } } : { error: text };
}

/**
 * Checks the fields of a form by the rules of the browser.
 *
 * - finds the first field that is not valid
 * - returns its name and the text of the error, or null if all fields are valid
 */
export function checkFields(
  form: HTMLFormElement,
  locale: Locale,
): FormError | null {
  const invalid = form.querySelector<HTMLInputElement>("input:invalid");
  return invalid
    ? formError({ code: invalidFieldCode(invalid), status: 400 }, locale)
    : null;
}
