/**
 * @see https://react.dev/reference/react/useState
 */
"use client";

import { type ReactNode, useState } from "react";
import type { Static, TObject } from "typebox";
import { BusyButton } from "@/components/BusyButton";
import { FieldError } from "@/components/FieldError";
import { Form } from "@/components/Form";
import { type AuthError, errorText } from "@/lib/error-text";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { useAuthForm } from "@/lib/use-auth-form";

/** Properties of the form. */
interface AuthFormProps<Schema extends TObject> {
  locale: Locale;
  schema: Schema;
  submitLabel: string;
  /** Text that replaces the form after a successful submission. */
  successText?: string;
  onSubmit: (values: Static<Schema>) => Promise<AuthError | undefined>;
  children?: ReactNode;
}

/** Form of a page without a session. It shows its error above the button. */
export function AuthForm<Schema extends TObject>({
  locale,
  schema,
  submitLabel,
  successText,
  onSubmit,
  children,
}: AuthFormProps<Schema>) {
  const [error, setError] = useState<AuthError>();
  const [isDone, setDone] = useState(false);
  const { form, submit } = useAuthForm({
    schema,
    onSubmit: async (values) => {
      const result = await onSubmit(values);
      setDone(!result);
      return result;
    },
    onError: setError,
  });
  const state = {
    form,
    submit: () => {
      setError(undefined);
      submit();
    },
  };

  if (isDone && successText) {
    return (
      <p
        ref={(message) => message?.focus()}
        className="outline-none"
        role="status"
        tabIndex={-1}
      >
        {successText}
      </p>
    );
  }

  return (
    <Form className="gap-5" state={state}>
      {children}
      {error && <FieldError text={errorText(error, locale)} />}
      <div className="pt-2">
        <BusyButton
          busyLabel={messages[locale].wait}
          isBusy={form.formState.isSubmitting}
          label={submitLabel}
          type="submit"
        />
      </div>
    </Form>
  );
}
