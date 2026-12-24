/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/not-found
 * @see https://nextjs.org/docs/app/api-reference/functions/next-root-params
 */
import { locale as localeParam } from "next/root-params";
import { AuthPage } from "@/components/AuthPage";
import { TextLink } from "@/components/TextLink";
import { defaultLocale, isLocale, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Page of an unknown address in the language of the address. */
export default async function NotFoundPage() {
  const value = await localeParam();
  const locale = isLocale(value) ? value : defaultLocale;
  const { home, title } = messages[locale].notFound;
  return (
    <AuthPage locale={locale} page="/" title={title}>
      <p>
        <TextLink href={localizePath(locale, "/")}>{home}</TextLink>
      </p>
    </AuthPage>
  );
}
