/**
 * @see https://better-auth.com/docs/authentication/email-password#sign-up
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Form for creating an account with an email and a password. */
export function SignUpForm({
  locale,
  redirectTo,
}: {
  locale: Locale;
  redirectTo: string;
}) {
  const { fields, signUp } = messages[locale];
  return (
    <AuthForm
      locale={locale}
      submitLabel={signUp.submit}
      onSubmit={async (data) => {
        const { error } = await authClient.signUp.email({
          name: String(data.get("name")),
          email: String(data.get("email")),
          password: String(data.get("password")),
          callbackURL: redirectTo,
        });
        if (error) {
          return { error: errorText(error, locale) };
        }
        return { success: signUp.success };
      }}
    >
      <Field label={fields.name} name="name" autoComplete="name" />
      <Field
        label={fields.email}
        name="email"
        type="email"
        autoComplete="email"
      />
      <Field
        label={fields.passwordWithLimit}
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
      />
    </AuthForm>
  );
}
