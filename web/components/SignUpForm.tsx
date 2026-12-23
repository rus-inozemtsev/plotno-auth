/**
 * @see https://better-auth.com/docs/authentication/email-password#sign-up
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { Field } from "@/components/Field";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";

/** Form for creating an account with an email and a password. */
export function SignUpForm({ redirectTo }: { redirectTo: string }) {
  return (
    <AuthForm
      submitLabel="Зарегистрироваться"
      onSubmit={async (data) => {
        const { error } = await authClient.signUp.email({
          name: String(data.get("name")),
          email: String(data.get("email")),
          password: String(data.get("password")),
          callbackURL: redirectTo,
        });
        if (error) {
          return { error: errorText(error) };
        }
        return {
          success:
            "Мы отправили письмо. Откройте ссылку из него, чтобы подтвердить почту.",
        };
      }}
    >
      <Field label="Имя" name="name" autoComplete="name" />
      <Field label="Почта" name="email" type="email" autoComplete="email" />
      <Field
        label="Пароль, от 8 символов"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
      />
    </AuthForm>
  );
}
