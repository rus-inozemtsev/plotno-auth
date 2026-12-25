/** Languages of the pages. */
export const locales = ["en", "be", "ru"] as const;

/** Language of a page. */
export type Locale = (typeof locales)[number];

/** Language of the pages without a prefix in the address. */
export const defaultLocale: Locale = "en";

/** Cookie of this site with an earlier choice of the visitor. The common cookie of the products replaces it. */
export const localeCookie = "locale";

/** Tells whether a value is the code of a supported language. */
export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

/**
 * Builds the address of a page in a language.
 *
 * - returns the path unchanged for the default language
 * - otherwise adds the language before the path
 */
export function localizePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) {
    return path;
  }
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
