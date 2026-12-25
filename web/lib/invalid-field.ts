/**
 * @see https://react.dev/reference/react/createContext
 * @see https://better-auth.com/docs/concepts/client#error-codes
 */
import { createContext } from "react";

/** Field that a form did not accept. */
export interface InvalidField {
  name: string;
  error: string;
}

/** Passes the field that was not accepted from a form to its fields. */
export const InvalidFieldContext = createContext<InvalidField | undefined>(
  undefined,
);

/** Error codes for the fields that the browser does not accept, by their names. */
const fieldCodes: Record<string, string> = {
  currentPassword: "INVALID_PASSWORD",
  email: "INVALID_EMAIL",
  name: "INVALID_NAME",
  password: "INVALID_EMAIL_OR_PASSWORD",
};

/**
 * Finds the error code for a field that the browser does not accept.
 *
 * - returns the code of a short password for a field with a length limit
 * - otherwise looks up the code by the name of the field
 */
export function invalidFieldCode({
  name,
  minLength,
}: HTMLInputElement): string | undefined {
  return minLength > 0 ? "PASSWORD_TOO_SHORT" : fieldCodes[name];
}

/** Names of the fields to which the error codes of the auth API refer. */
export const fieldNames: Record<string, string> = {
  INVALID_AVATAR: "avatar",
  INVALID_EMAIL: "email",
  INVALID_NAME: "name",
  INVALID_PASSWORD: "currentPassword",
  PASSWORD_TOO_LONG: "password",
  PASSWORD_TOO_SHORT: "password",
};
