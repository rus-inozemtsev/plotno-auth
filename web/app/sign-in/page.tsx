/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import { AuthPage } from "@/components/AuthPage";
import { SignInForm } from "@/components/SignInForm";
import { TextLink } from "@/components/TextLink";
import { redirectTarget, withRedirect } from "@/lib/redirect-target";

export const metadata: Metadata = { title: "Вход" };

/** Sign-in page. */
export default async function SignInPage({
  searchParams,
}: PageProps<"/sign-in">) {
  const target = redirectTarget(await searchParams);
  return (
    <AuthPage title="Вход">
      <SignInForm redirectTo={target} />
      <nav className="flex flex-wrap justify-between gap-3">
        <TextLink href={withRedirect("/sign-up", target)}>Регистрация</TextLink>
        <TextLink href="/forgot-password">Забыли пароль?</TextLink>
      </nav>
    </AuthPage>
  );
}
