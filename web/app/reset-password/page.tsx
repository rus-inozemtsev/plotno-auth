/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
 */
import type { Metadata } from "next";
import { AuthPage } from "@/components/AuthPage";
import { ResetPasswordForm } from "@/components/ResetPasswordForm";
import { TextLink } from "@/components/TextLink";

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
    <AuthPage title="Новый пароль">
      {typeof token === "string" ? (
        <ResetPasswordForm token={token} />
      ) : (
        <p>
          Ссылка устарела.{" "}
          <TextLink href="/forgot-password">Запросите новую</TextLink>.
        </p>
      )}
      <nav>
        <TextLink href="/sign-in">Перейти ко входу</TextLink>
      </nav>
    </AuthPage>
  );
}
