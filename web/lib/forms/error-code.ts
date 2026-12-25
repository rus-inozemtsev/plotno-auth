/**
 * @see https://github.com/sinclairzx81/typebox
 * @see https://json-schema.org/draft/2020-12/json-schema-validation#section-6.3
 */
import type { TValidationError } from "typebox/error";

/** Reason why a value of a field was not accepted. */
export type ErrorCode = "required" | "tooShort" | "tooLong" | "invalid";

/** Codes of the schema keywords that have their own reason. */
const keywordCodes: Partial<Record<TValidationError["keyword"], ErrorCode>> = {
  required: "required",
  minLength: "tooShort",
  maxLength: "tooLong",
};

/**
 * Finds the error code for a field by the schema keyword that its value violates.
 *
 * - returns the code of a required field if there is no value
 * - returns the same code if a text of spaces violates a pattern
 * - otherwise returns the code of the keyword, or the general code
 */
export function errorCode(keyword: string, value: unknown): ErrorCode {
  const isMissing = value === undefined || value === null || value === "";
  const isBlank =
    keyword === "pattern" && typeof value === "string" && !value.trim();
  if (isMissing || isBlank) {
    return "required";
  }
  return keywordCodes[keyword as TValidationError["keyword"]] ?? "invalid";
}
