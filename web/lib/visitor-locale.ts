/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language
 */
import { LANGUAGE_COOKIE } from "@/lib/language-cookie";
import {
  defaultLocale,
  isLocale,
  type Locale,
  localeCookie,
} from "@/lib/locales";

/**
 * Finds the first supported language in the Accept-Language header.
 *
 * - reads the languages without their regions
 * - leaves out the languages that the browser rejects
 * - sorts the rest by their weights
 */
function browserLocale(header: string): Locale | undefined {
  return header
    .split(",")
    .map((item) => {
      const [tag = "", weight] = item.split(/;\s*q=/u);
      const language = tag.trim().split("-", 1)[0]?.toLowerCase();
      return { language, weight: Number(weight ?? 1) };
    })
    .filter(({ weight }) => weight > 0)
    .sort((first, second) => second.weight - first.weight)
    .map(({ language }) => language)
    .find(isLocale);
}

/**
 * Selects the language for a visitor who opened an address without a language.
 *
 * - takes the language that the visitor chose earlier from the cookies
 * - otherwise takes the first supported language of the browser
 * - otherwise takes the default language
 */
export function visitorLocale(
  readCookie: (name: string) => string | undefined,
  acceptLanguage: string | null,
): Locale {
  return (
    [LANGUAGE_COOKIE, localeCookie].map(readCookie).find(isLocale) ??
    browserLocale(acceptLanguage ?? "") ??
    defaultLocale
  );
}
