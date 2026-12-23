/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
import type { Metadata } from "next";
import { AuthPage } from "@/components/AuthPage";
import { ForgotPasswordForm } from "@/components/ForgotPasswordForm";
import { TextLink } from "@/components/TextLink";
import { localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/forgot-password">): Promise<Metadata> {
  return { title: messages[await pageLocale(params)].forgotPassword.title };
}

/** Page for requesting a password reset. */
export default async function ForgotPasswordPage({
  params,
}: PageProps<"/[locale]/forgot-password">) {
  const locale = await pageLocale(params);
  const { forgotPassword } = messages[locale];
  return (
    <AuthPage
      locale={locale}
      page="/forgot-password"
      title={forgotPassword.title}
    >
      <ForgotPasswordForm locale={locale} />
      <nav>
        <TextLink href={localizePath(locale, "/sign-in")}>
          {forgotPassword.signIn}
        </TextLink>
      </nav>
    </AuthPage>
  );
}
