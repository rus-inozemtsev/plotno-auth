/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/AuthCard";
import { ResetPasswordForm } from "@/components/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Новый пароль",
  referrer: "no-referrer",
};

/** Page for setting a new password, opened from the email. */
export default async function ResetPasswordPage({
  searchParams,
}: PageProps<"/reset-password">) {
  const { token } = await searchParams;
  return (
    <AuthCard title="Новый пароль">
      {typeof token === "string" ? (
        <ResetPasswordForm token={token} />
      ) : (
        <p>
          Ссылка устарела.{" "}
          <Link
            href="/forgot-password"
            className="underline underline-offset-4"
          >
            Запросите новую
          </Link>
          .
        </p>
      )}
      <nav className="text-sm underline underline-offset-4">
        <Link href="/sign-in">Перейти ко входу</Link>
      </nav>
    </AuthCard>
  );
}
