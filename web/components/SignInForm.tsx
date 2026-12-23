/**
 * @see https://better-auth.com/docs/authentication/email-password#sign-in
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Form for signing in with an email and a password. */
export function SignInForm({
  locale,
  redirectTo,
}: {
  locale: Locale;
  redirectTo: string;
}) {
  const { fields, signIn } = messages[locale];
  return (
    <AuthForm
      locale={locale}
      submitLabel={signIn.submit}
      onSubmit={async (data) => {
        const { error } = await authClient.signIn.email({
          email: String(data.get("email")),
          password: String(data.get("password")),
          callbackURL: redirectTo,
        });
        return error ? { error: errorText(error, locale) } : {};
      }}
    >
      <Field
        label={fields.email}
        name="email"
        type="email"
        autoComplete="email"
      />
      <Field
        label={fields.password}
        name="password"
        type="password"
        autoComplete="current-password"
      />
    </AuthForm>
  );
}
