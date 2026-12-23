/**
 * @see https://better-auth.com/docs/authentication/email-password#sign-in
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";

/** Form for signing in with an email and a password. */
export function SignInForm({ redirectTo }: { redirectTo: string }) {
  return (
    <AuthForm
      submitLabel="Войти"
      onSubmit={async (data) => {
        const { error } = await authClient.signIn.email({
          email: String(data.get("email")),
          password: String(data.get("password")),
          callbackURL: redirectTo,
        });
        return error ? { error: errorText(error) } : {};
      }}
    >
      <Field label="Почта" name="email" type="email" autoComplete="email" />
      <Field
        label="Пароль"
        name="password"
        type="password"
        autoComplete="current-password"
      />
    </AuthForm>
  );
}
