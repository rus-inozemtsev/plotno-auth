/**
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */
import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/AuthCard";
import { ForgotPasswordForm } from "@/components/ForgotPasswordForm";

export const metadata: Metadata = { title: "Сброс пароля" };

/** Page for requesting a password reset. */
export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Сброс пароля">
      <ForgotPasswordForm />
      <nav className="text-sm underline underline-offset-4">
        <Link href="/sign-in">Вернуться ко входу</Link>
      </nav>
    </AuthCard>
  );
}
