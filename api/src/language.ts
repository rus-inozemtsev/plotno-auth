/**
 * @see https://standardschema.dev/schema
 */

/** Languages that a user can choose for the applications. */
export const LANGUAGES = ["en", "be", "ru"] as const;

/** Schema of the language of a user in the form that Better Auth accepts. */
export const languageSchema = {
  "~standard": {
    version: 1 as const,
    vendor: "plotno",
    /**
     * Checks a language that a client sent.
     *
     * - accepts a supported code and null
     * - rejects any other value
     */
    validate(value: unknown) {
      return value === null || LANGUAGES.some((language) => language === value)
        ? { value }
        : { issues: [{ message: "Unsupported language" }] };
    },
  },
};
