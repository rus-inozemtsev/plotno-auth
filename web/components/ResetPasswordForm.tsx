/**
 * @see https://better-auth.com/docs/authentication/email-password#request-password-reset
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Form for setting a new password with the token from the email. */
export function ResetPasswordForm({
  locale,
  token,
}: {
  locale: Locale;
  token: string;
}) {
  const { fields, resetPassword } = messages[locale];
  return (
    <AuthForm
      locale={locale}
      submitLabel={resetPassword.submit}
      onSubmit={async (data) => {
        const { error } = await authClient.resetPassword({
          newPassword: String(data.get("password")),
          token,
        });
        if (error) {
          return { error: errorText(error, locale) };
        }
        return { success: resetPassword.success };
      }}
    >
      <Field
        label={fields.newPassword}
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
      />
    </AuthForm>
  );
}
