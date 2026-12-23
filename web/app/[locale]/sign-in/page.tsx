/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import { AuthPage } from "@/components/AuthPage";
import { SignInForm } from "@/components/SignInForm";
import { TextLink } from "@/components/TextLink";
import { localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";
import { redirectTarget, withRedirect } from "@/lib/redirect-target";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/sign-in">): Promise<Metadata> {
  return { title: messages[await pageLocale(params)].signIn.title };
}

/** Sign-in page. */
export default async function SignInPage({
  params,
  searchParams,
}: PageProps<"/[locale]/sign-in">) {
  const locale = await pageLocale(params);
  const { signIn } = messages[locale];
  const target = redirectTarget(await searchParams);
  return (
    <AuthPage locale={locale} page="/sign-in" title={signIn.title}>
      <SignInForm
        locale={locale}
        redirectTo={target ?? localizePath(locale, "/")}
      />
      <nav className="flex flex-wrap justify-between gap-3">
        <TextLink href={withRedirect(localizePath(locale, "/sign-up"), target)}>
          {signIn.signUp}
        </TextLink>
        <TextLink href={localizePath(locale, "/forgot-password")}>
          {signIn.forgotPassword}
        </TextLink>
      </nav>
    </AuthPage>
  );
}
