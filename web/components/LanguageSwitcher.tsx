/**
 * @see https://nextjs.org/docs/app/api-reference/functions/use-search-params
 */
"use client";

import { useSearchParams } from "next/navigation";
import { rememberLanguage } from "@/lib/language-cookie";
import { type Locale, locales, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { TOUCH_AREA } from "@/lib/styles";

/** Properties of the language links. */
interface LanguageSwitcherProps {
  current: Locale;
  /** Path of the page without the language. */
  page: string;
}

/**
 * Links to the page in each language.
 *
 * - keeps the query of the page
 * - stores the chosen language
 */
export function LanguageSwitcher({ current, page }: LanguageSwitcherProps) {
  const query = useSearchParams().toString();
  const suffix = query ? `?${query}` : "";
  return (
    <nav aria-label={messages[current].language} className="ml-auto">
      <ul className="flex gap-3 text-base">
        {locales.map((locale) => (
          <li key={locale}>
            <a
              href={`${localizePath(locale, page)}${suffix}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "page" : undefined}
              onClick={() => rememberLanguage(locale)}
              className={`border-b border-transparent text-muted hover:text-foreground aria-[current=page]:border-foreground aria-[current=page]:text-foreground ${TOUCH_AREA}`}
            >
              {locale}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
