/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import { AuthPage } from "@/components/AuthPage";
import { SignUpForm } from "@/components/SignUpForm";
import { TextLink } from "@/components/TextLink";
import { localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";
import { redirectTarget, withRedirect } from "@/lib/redirect-target";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/sign-up">): Promise<Metadata> {
  return { title: messages[await pageLocale(params)].signUp.title };
}

/** Sign-up page. */
export default async function SignUpPage({
  params,
  searchParams,
}: PageProps<"/[locale]/sign-up">) {
  const locale = await pageLocale(params);
  const { signUp } = messages[locale];
  const target = redirectTarget(await searchParams);
  return (
    <AuthPage locale={locale} page="/sign-up" title={signUp.title}>
      <SignUpForm
        locale={locale}
        redirectTo={target ?? localizePath(locale, "/")}
      />
      <nav>
        <TextLink href={withRedirect(localizePath(locale, "/sign-in"), target)}>
          {signUp.signIn}
        </TextLink>
      </nav>
    </AuthPage>
  );
}
