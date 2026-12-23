/**
 * @see https://better-auth.com/docs/authentication/email-password#request-password-reset
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";

/** Form for requesting an email with a password reset link. */
export function ForgotPasswordForm() {
  return (
    <AuthForm
      submitLabel="Отправить ссылку"
      onSubmit={async (data) => {
        const { error } = await authClient.requestPasswordReset({
          email: String(data.get("email")),
          redirectTo: "/reset-password",
        });
        if (error) {
          return { error: errorText(error) };
        }
        return {
          success:
            "Если такой аккаунт есть, мы отправили на почту ссылку для сброса пароля.",
        };
      }}
    >
      <Field label="Почта" name="email" type="email" autoComplete="email" />
    </AuthForm>
  );
}
