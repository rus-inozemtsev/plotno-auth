/**
 * @see https://better-auth.com/docs/authentication/email-password#request-password-reset
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { forgotPasswordSchema } from "@/lib/form-schemas";
import { type Locale, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Form for requesting an email with a password reset link. */
export function ForgotPasswordForm({ locale }: { locale: Locale }) {
  const { fields, forgotPassword } = messages[locale];
  return (
    <AuthForm
      locale={locale}
      schema={forgotPasswordSchema}
      submitLabel={forgotPassword.submit}
      successText={forgotPassword.success}
      onSubmit={async ({ email }) => {
        const { error } = await authClient.requestPasswordReset({
          email,
          redirectTo: localizePath(locale, "/reset-password"),
        });
        return error ?? undefined;
      }}
    >
      <Field
        autoComplete="email"
        label={fields.email}
        locale={locale}
        name="email"
        type="email"
      />
    </AuthForm>
  );
}
