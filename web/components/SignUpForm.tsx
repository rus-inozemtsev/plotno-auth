/**
 * @see https://better-auth.com/docs/authentication/email-password#sign-up
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { signUpSchema } from "@/lib/form-schemas";
import { rememberLanguage } from "@/lib/language-cookie";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Form for creating an account with an email and a password. The account gets the language of the form. */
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
      schema={signUpSchema}
      submitLabel={signUp.submit}
      successText={signUp.success}
      onSubmit={async (values) => {
        const account = {
          ...values,
          language: locale,
          callbackURL: redirectTo,
        };
        const { error } = await authClient.signUp.email(account);
        if (error) {
          return error;
        }
        rememberLanguage(locale);
      }}
    >
      <Field
        autoComplete="name"
        label={fields.name}
        locale={locale}
        name="name"
      />
      <Field
        autoComplete="email"
        label={fields.email}
        locale={locale}
        name="email"
        type="email"
      />
      <Field
        autoComplete="new-password"
        label={fields.passwordWithLimit}
        locale={locale}
        name="password"
        type="password"
      />
    </AuthForm>
  );
}
