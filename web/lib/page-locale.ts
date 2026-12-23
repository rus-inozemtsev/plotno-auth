/**
 * @see https://nextjs.org/docs/app/api-reference/functions/not-found
 */
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/locales";

/**
 * Returns the language of a page from its route parameters.
 *
 * - reads the language segment
 * - shows the "not found" page if the language is not supported
 */
export async function pageLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return locale;
}
