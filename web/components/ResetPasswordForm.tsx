/**
 * @see https://better-auth.com/docs/authentication/email-password#request-password-reset
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { resetPasswordSchema } from "@/lib/form-schemas";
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
      schema={resetPasswordSchema}
      submitLabel={resetPassword.submit}
      successText={resetPassword.success}
      onSubmit={async ({ newPassword }) => {
        const { error } = await authClient.resetPassword({
          newPassword,
          token,
        });
        return error ?? undefined;
      }}
    >
      <Field
        autoComplete="new-password"
        label={fields.newPassword}
        locale={locale}
        name="newPassword"
        type="password"
      />
    </AuthForm>
  );
}
