/**
 * @see https://nextjs.org/docs/app/api-reference/functions/use-search-params
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie
 */
"use client";

import { useSearchParams } from "next/navigation";
import {
  type Locale,
  localeCookie,
  locales,
  localizePath,
} from "@/lib/locales";
import { messages } from "@/lib/messages";
import { TOUCH_AREA } from "@/lib/styles";

/** Properties of the language links. */
interface LanguageSwitcherProps {
  current: Locale;
  /** Path of the page without the language. */
  page: string;
}

/** Period for which the choice of the visitor is stored, in seconds. */
const cookieMaxAge = 60 * 60 * 24 * 365;

/** Stores the language that the visitor chose. */
function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=${cookieMaxAge}; samesite=lax`;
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
              onClick={() => rememberLocale(locale)}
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
