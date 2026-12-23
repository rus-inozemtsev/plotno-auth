/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/AuthCard";
import { SignUpForm } from "@/components/SignUpForm";
import { redirectTarget, withRedirect } from "@/lib/redirect-target";

export const metadata: Metadata = { title: "Регистрация" };

/** Sign-up page. */
export default async function SignUpPage({
  searchParams,
}: PageProps<"/sign-up">) {
  const target = redirectTarget(await searchParams);
  return (
    <AuthCard title="Регистрация">
      <SignUpForm redirectTo={target} />
      <nav className="text-sm underline underline-offset-4">
        <Link href={withRedirect("/sign-in", target)}>
          Уже есть аккаунт? Войти
        </Link>
      </nav>
    </AuthCard>
  );
}
