/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import { AuthPage } from "@/components/AuthPage";
import { SignUpForm } from "@/components/SignUpForm";
import { TextLink } from "@/components/TextLink";
import { redirectTarget, withRedirect } from "@/lib/redirect-target";

export const metadata: Metadata = { title: "Регистрация" };

/** Sign-up page. */
export default async function SignUpPage({
  searchParams,
}: PageProps<"/sign-up">) {
  const target = redirectTarget(await searchParams);
  return (
    <AuthPage title="Регистрация">
      <SignUpForm redirectTo={target} />
      <nav>
        <TextLink href={withRedirect("/sign-in", target)}>
          Уже есть аккаунт? Войти
        </TextLink>
      </nav>
    </AuthPage>
  );
}
