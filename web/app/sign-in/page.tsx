/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/AuthCard";
import { SignInForm } from "@/components/SignInForm";
import { redirectTarget, withRedirect } from "@/lib/redirect-target";

export const metadata: Metadata = { title: "Вход" };

/** Sign-in page. */
export default async function SignInPage({
  searchParams,
}: PageProps<"/sign-in">) {
  const target = redirectTarget(await searchParams);
  return (
    <AuthCard title="Вход">
      <SignInForm redirectTo={target} />
      <nav className="flex flex-wrap justify-between gap-3 text-sm underline underline-offset-4">
        <Link href={withRedirect("/sign-up", target)}>Регистрация</Link>
        <Link href="/forgot-password">Забыли пароль?</Link>
      </nav>
    </AuthCard>
  );
}
