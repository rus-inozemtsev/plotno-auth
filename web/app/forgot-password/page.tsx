/**
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */
import type { Metadata } from "next";
import { AuthPage } from "@/components/AuthPage";
import { ForgotPasswordForm } from "@/components/ForgotPasswordForm";
import { TextLink } from "@/components/TextLink";

export const metadata: Metadata = { title: "Сброс пароля" };

/** Page for requesting a password reset. */
export default function ForgotPasswordPage() {
  return (
    <AuthPage title="Сброс пароля">
      <ForgotPasswordForm />
      <nav>
        <TextLink href="/sign-in">Вернуться ко входу</TextLink>
      </nav>
    </AuthPage>
  );
}
