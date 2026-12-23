/**
 * @see https://better-auth.com/docs/authentication/email-password#request-password-reset
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";

/** Form for setting a new password with the token from the email. */
export function ResetPasswordForm({ token }: { token: string }) {
  return (
    <AuthForm
      submitLabel="Сохранить пароль"
      onSubmit={async (data) => {
        const { error } = await authClient.resetPassword({
          newPassword: String(data.get("password")),
          token,
        });
        if (error) {
          return { error: errorText(error) };
        }
        return { success: "Пароль изменён. Теперь можно войти." };
      }}
    >
      <Field
        label="Новый пароль, от 8 символов"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
      />
    </AuthForm>
  );
}
