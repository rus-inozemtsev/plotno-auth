/**
 * @see https://better-auth.com/docs/authentication/email-password#request-password-reset
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";
import { type Locale, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Form for requesting an email with a password reset link. */
export function ForgotPasswordForm({ locale }: { locale: Locale }) {
  const { fields, forgotPassword } = messages[locale];
  return (
    <AuthForm
      locale={locale}
      submitLabel={forgotPassword.submit}
      onSubmit={async (data) => {
        const { error } = await authClient.requestPasswordReset({
          email: String(data.get("email")),
          redirectTo: localizePath(locale, "/reset-password"),
        });
        if (error) {
          return { error: errorText(error, locale) };
        }
        return { success: forgotPassword.success };
      }}
    >
      <Field
        label={fields.email}
        name="email"
        type="email"
        autoComplete="email"
      />
    </AuthForm>
  );
}
