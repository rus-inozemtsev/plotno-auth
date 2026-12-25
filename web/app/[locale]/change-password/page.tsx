/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 * @see https://nextjs.org/docs/app/api-reference/functions/redirect
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthPage } from "@/components/AuthPage";
import { ChangePasswordForm } from "@/components/ChangePasswordForm";
import { TextLink } from "@/components/TextLink";
import { localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";
import { getSessionUser } from "@/lib/session";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/change-password">): Promise<Metadata> {
  return { title: messages[await pageLocale(params)].changePassword.title };
}

/** Page for changing the password. Visitors without a session are sent to the sign-in page. */
export default async function ChangePasswordPage({
  params,
}: PageProps<"/[locale]/change-password">) {
  const locale = await pageLocale(params);
  if (!(await getSessionUser())) {
    redirect(localizePath(locale, "/sign-in"));
  }
  const { changePassword } = messages[locale];
  return (
    <AuthPage
      locale={locale}
      page="/change-password"
      title={changePassword.title}
    >
      <ChangePasswordForm locale={locale} />
      <nav>
        <TextLink href={localizePath(locale, "/")}>
          {changePassword.account}
        </TextLink>
      </nav>
    </AuthPage>
  );
}
