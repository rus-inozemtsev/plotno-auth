/**
 * @see https://better-auth.com/docs/authentication/email-password#sign-in
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { signInSchema } from "@/lib/form-schemas";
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
      schema={signInSchema}
      submitLabel={signIn.submit}
      onSubmit={async (values) => {
        const { error } = await authClient.signIn.email({
          ...values,
          callbackURL: redirectTo,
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
      <Field
        autoComplete="current-password"
        label={fields.password}
        locale={locale}
        name="password"
        type="password"
      />
    </AuthForm>
  );
}
