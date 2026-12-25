/**
 * @see https://nextjs.org/docs/app/api-reference/functions/cookies
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 * @see https://nextjs.org/docs/app/api-reference/functions/redirect
 */
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale, type Locale, localizePath } from "@/lib/locales";
import { getSessionUser, type SessionUser } from "@/lib/session";
import { visitorLocale } from "@/lib/visitor-locale";

/**
 * Returns the language of a page for a user whose account has none.
 *
 * - takes the language of the address
 * - selects the language of the visitor if the address has none
 */
async function addressLocale(locale: Locale): Promise<Locale> {
  if (locale !== defaultLocale) {
    return locale;
  }
  const store = await cookies();
  return visitorLocale(
    (name) => store.get(name)?.value,
    (await headers()).get("accept-language"),
  );
}

/** Returns the signed-in user. Sends a visitor without a session to the sign-in page. */
export async function requireUser(locale: Locale): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) {
    redirect(localizePath(locale, "/sign-in"));
  }
  return user;
}

/**
 * Returns the user of an account page that is open in the right language.
 *
 * - sends a visitor without a session to the sign-in page
 * - sends the user to the same page in the language of the account
 * - uses the language of the address or of the visitor if the account has none
 */
export async function requireUserInLocale(
  locale: Locale,
  path: string,
): Promise<SessionUser> {
  const user = await requireUser(locale);
  const target = user.language ?? (await addressLocale(locale));
  if (target !== locale) {
    redirect(localizePath(target, path));
  }
  return user;
}
