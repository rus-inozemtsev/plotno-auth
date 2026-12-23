/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import { AuthPage } from "@/components/AuthPage";
import { ResetPasswordForm } from "@/components/ResetPasswordForm";
import { TextLink } from "@/components/TextLink";
import { localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/reset-password">): Promise<Metadata> {
  return {
    title: messages[await pageLocale(params)].resetPassword.title,
    referrer: "no-referrer",
  };
}

/** Page for setting a new password, opened from the email. */
export default async function ResetPasswordPage({
  params,
  searchParams,
}: PageProps<"/[locale]/reset-password">) {
  const locale = await pageLocale(params);
  const { resetPassword } = messages[locale];
  const { token } = await searchParams;
  return (
    <AuthPage
      locale={locale}
      page="/reset-password"
      title={resetPassword.title}
    >
      {typeof token === "string" ? (
        <ResetPasswordForm locale={locale} token={token} />
      ) : (
        <p>
          {resetPassword.expired}{" "}
          <TextLink href={localizePath(locale, "/forgot-password")}>
            {resetPassword.requestLink}
          </TextLink>
          .
        </p>
      )}
      <nav>
        <TextLink href={localizePath(locale, "/sign-in")}>
          {resetPassword.signIn}
        </TextLink>
      </nav>
    </AuthPage>
  );
}
