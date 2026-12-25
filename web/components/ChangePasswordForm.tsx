/**
 * @see https://better-auth.com/docs/concepts/users-accounts#change-password
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { formError } from "@/lib/error-text";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Form for changing the password of the signed-in user. */
export function ChangePasswordForm({ locale }: { locale: Locale }) {
  const { changePassword, fields, resetPassword } = messages[locale];
  return (
    <AuthForm
      locale={locale}
      submitLabel={resetPassword.submit}
      onSubmit={async (data) => {
        const { error } = await authClient.changePassword({
          currentPassword: String(data.get("currentPassword")),
          newPassword: String(data.get("password")),
          revokeOtherSessions: true,
        });
        if (error) {
          return formError(error, locale);
        }
        return { success: changePassword.success };
      }}
    >
      <Field
        label={changePassword.currentPassword}
        name="currentPassword"
        type="password"
        autoComplete="current-password"
      />
      <Field
        label={fields.newPassword}
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
      />
      <p className="text-base text-muted">{changePassword.note}</p>
    </AuthForm>
  );
}
