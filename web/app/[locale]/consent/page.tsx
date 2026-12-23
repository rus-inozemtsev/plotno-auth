/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/sign-in-flow#consent-page
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthPage } from "@/components/AuthPage";
import { ConsentForm } from "@/components/ConsentForm";
import { localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { getOAuthAppName } from "@/lib/oauth-app";
import { pageLocale } from "@/lib/page-locale";
import { getSessionUser } from "@/lib/session";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/consent">): Promise<Metadata> {
  return { title: messages[await pageLocale(params)].consent.pageTitle };
}

/** Page on which the user allows an application to use the account. */
export default async function ConsentPage({
  params,
  searchParams,
}: PageProps<"/[locale]/consent">) {
  const locale = await pageLocale(params);
  const { consent } = messages[locale];
  const { client_id: clientId } = await searchParams;
  const user = await getSessionUser();
  if (!user) {
    redirect(localizePath(locale, "/sign-in"));
  }
  const name =
    typeof clientId === "string" ? await getOAuthAppName(clientId) : null;
  if (!name) {
    return (
      <AuthPage locale={locale} page="/consent" title={consent.unknownTitle}>
        <p>{consent.unknownText}</p>
      </AuthPage>
    );
  }
  return (
    <AuthPage locale={locale} page="/consent" title={consent.title(name)}>
      <p>{consent.text(name, user.email)}</p>
      <ConsentForm locale={locale} />
    </AuthPage>
  );
}
